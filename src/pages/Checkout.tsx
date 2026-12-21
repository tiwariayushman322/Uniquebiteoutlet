import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag, Trash2, Banknote, CreditCard, ShieldCheck, Loader2,
  CheckCircle2, Minus, Plus, ArrowLeft, TicketPercent, BadgeCheck, X,
  Pizza as PizzaSliceIcon, MessageCircle,
} from 'lucide-react';
import { useCart } from '@/cart';
import { useAuth } from '@/auth';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/hooks';
import { applyCoupon, COUPONS } from '@/coupons';
import type { Coupon } from '@/coupons';

interface FormState {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

const EMPTY: FormState = { name: '', phone: '', email: '', address: '', notes: '' };

function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

function getOrderErrorMessage(error: unknown): string {
  const details = error as { code?: unknown; message?: unknown };
  const code = typeof details?.code === 'string' ? details.code : '';
  const message = typeof details?.message === 'string' ? details.message.toLowerCase() : '';

  if (code === '42501') {
    return 'We could not save the order because the ordering service rejected the request. Please try again.';
  }
  if (code === '23514') {
    return 'Some order details were not accepted. Please review the form and try again.';
  }
  if (message.includes('fetch') || message.includes('network')) {
    return 'We could not reach the ordering service. Check your internet connection and try again.';
  }
  return 'We could not save your order right now. Please try again in a moment.';
}

function createOrderId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }

  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Builds the WhatsApp order message for the given order reference. */
function waUrlFor(orderRef: string, items: { name: string; size: string; qty: number }[], name: string, phone: string, address: string, total: number): string {
  const itemLines = items
    .map((l) => `• ${l.name} (${l.size}) x${l.qty}`)
    .join('\n');
  const text =
    `Hello UNIQUE BITE! I would like to place a pizza order.\n\n` +
    `Order ${orderRef}\n${itemLines}\n\n` +
    `Total: Rs.${total}\n\n` +
    `Name: ${name}\nPhone: ${phone}\nAddress: ${address}`;
  return 'https://wa.me/919621342296?text=' + encodeURIComponent(text);
}

export default function Checkout() {
  const { lines, total, count, remove, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const revealRef = useReveal<HTMLElement>();

  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [payment, setPayment] = useState<'cod' | 'card'>('cod');
  const [placing, setPlacing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const placingRef = useRef(false);

  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [couponMsg, setCouponMsg] = useState<{ kind: 'error' | 'ok'; text: string } | null>(null);

  const discount = coupon ? coupon.discountFor(total) : 0;
  const deliveryFee = total > 0 ? (total - discount >= 499 ? 0 : 30) : 0;
  const grandTotal = Math.max(total - discount + deliveryFee, 0);

  const tryCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const result = applyCoupon(couponInput, total);
    if (!result.ok) {
      setCoupon(null);
      setCouponMsg({
        kind: 'error',
        text:
          result.reason === 'invalid'
            ? 'That code is not one of ours. Check the valid coupons listed below.'
            : `Add ₹${result.minOrder! - total} more to use this coupon (minimum order ₹${result.minOrder}).`,
      });
      return;
    }
    setCoupon(result.coupon);
    setCouponMsg({ kind: 'ok', text: `${result.coupon.code} applied — you saved ₹${result.discount}!` });
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponInput('');
    setCouponMsg(null);
  };

  // If the cart drops below an applied coupon's minimum, release it
  if (coupon && total < coupon.minOrder && !placing) {
    setCoupon(null);
    setCouponMsg({ kind: 'error', text: `${coupon.code} was removed — your cart is below its ₹${coupon.minOrder} minimum.` });
  }

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const validate = (): boolean => {
    const er: Partial<FormState> = {};
    if (form.name.trim().length < 2) er.name = 'Please tell us your name.';
    if (!/^[6-9]\d{9}$/.test(normalizePhone(form.phone))) er.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email address.';
    if (form.address.trim().length < 10) er.address = 'Please enter your full delivery address.';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (placingRef.current) return;

    setOrderError(null);
    if (count === 0) {
      setOrderError('Your cart is empty. Add a pizza first!');
      return;
    }
    if (!validate()) return;

    placingRef.current = true;
    setPlacing(true);
    const orderIdForSubmission = createOrderId();
    const normalizedPhone = normalizePhone(form.phone);

    try {
      // The database fills user_id automatically from the signed-in session;
      // guests (not signed in) get a null owner, which our policies allow.
      const { error } = await supabase
        .from('orders')
        .insert({
          id: orderIdForSubmission,
          customer_name: form.name.trim(),
          phone: normalizedPhone,
          email: form.email.trim(),
          address: form.address.trim(),
          notes: form.notes.trim() || null,
          items: lines.map((l) => ({ name: l.name, size: l.size, qty: l.qty, price: l.price })),
          total: grandTotal,
          coupon_code: coupon?.code ?? null,
          discount,
          payment_method: payment,
          // Card payments are marked "awaiting_payment" until the Stripe
          // account is connected; COD orders are "pay_on_delivery".
          payment_status: payment === 'card' ? 'awaiting_payment' : 'pay_on_delivery',
        });

      if (error) {
        setOrderError(getOrderErrorMessage(error));
        return;
      }

      const orderRef = orderIdForSubmission.slice(0, 8).toUpperCase();

      // Send the order straight to our WhatsApp with all details pre-filled
      const url = waUrlFor(
        orderRef,
        lines.map((l) => ({ name: l.name, size: l.size, qty: l.qty })),
        form.name.trim(),
        normalizedPhone,
        form.address.trim(),
        grandTotal
      );

      // Confirmation state only after Supabase confirms the insert. Navigate
      // the current tab to WhatsApp: no blank popup tab, no pop-up blocker.
      setOrderId(orderIdForSubmission);
      clear();
      window.location.assign(url);
    } catch (error: unknown) {
      setOrderError(getOrderErrorMessage(error));
    } finally {
      placingRef.current = false;
      setPlacing(false);
    }
  };

  /* ------------------------ Order confirmation ------------------------ */
  if (orderId) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5 pt-24 pb-16" style={{ background: 'var(--sand)' }}>
        <div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-xl">
          <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
          <h1 className="font-display mt-5 text-3xl font-bold text-stone-900">Order Confirmed!</h1>
          <p className="mt-3 text-stone-600">
            Thank you, your pizza is on its way to happiness. We will call you shortly to confirm.
          </p>
          {coupon && (
            <p className="mt-2 text-sm font-medium text-emerald-700">
              Coupon {coupon.code} applied — you saved ₹{discount}!
            </p>
          )}
          <p className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            Order reference: <span className="font-bold">{orderId.slice(0, 8).toUpperCase()}</span>
            {payment === 'cod' && ' · Pay ₹' + grandTotal + ' on delivery'}
            {payment === 'card' && ' · Our team will share a secure payment link shortly'}
          </p>
          <a
            href={
              'https://wa.me/919621342296?text=' +
              encodeURIComponent(`Hello UNIQUE BITE! I just placed order ${orderId.slice(0, 8).toUpperCase()} and would like to confirm it.`)
            }
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            <MessageCircle className="h-5 w-5" /> Open WhatsApp Again
          </a>
          {!user && (
            <p className="mt-5 text-sm text-stone-500">
              Want to track this order and see past ones?{' '}
              <Link to="/orders" className="font-semibold text-emerald-700 hover:text-emerald-900">
                Create a free account
              </Link>
            </p>
          )}
          <div className="mt-8 flex justify-center gap-3">
            <button type="button" onClick={() => navigate('/menu')} className="btn-primary">
              Order More
            </button>
            <Link to="/" className="btn-outline">Back Home</Link>
          </div>
        </div>
      </main>
    );
  }

  /* --------------------------- Empty cart --------------------------- */
  if (count === 0 && !placing) {
    return (
      <main className="flex min-h-screen items-center justify-center px-5 pt-24 pb-16" style={{ background: 'var(--sand)' }}>
        <div className="w-full max-w-md rounded-3xl bg-white p-10 text-center shadow-xl">
          <ShoppingBag className="mx-auto h-16 w-16 text-emerald-300" />
          <h1 className="font-display mt-5 text-3xl font-bold text-stone-900">Your Cart is Empty</h1>
          <p className="mt-3 text-stone-600">Happiness is just a few clicks away. Go pick your favourite slice!</p>
          <Link to="/menu" className="btn-primary mt-8">Browse the Menu</Link>
        </div>
      </main>
    );
  }

  /* ----------------------------- Checkout ----------------------------- */
  const input = (field: keyof FormState, label: string, props: Record<string, unknown> = {}) => (
    <div>
      <label htmlFor={`co-${field}`} className="mb-1.5 block text-sm font-semibold text-stone-700">{label}</label>
      {field === 'address' ? (
        <textarea
          id="co-address"
          rows={3}
          value={form.address}
          onChange={set('address')}
          placeholder="House no, street, landmark…"
          className={`input-field ${errors.address ? 'input-error' : ''}`}
        />
      ) : (
        <input
          id={`co-${field}`}
          value={form[field]}
          onChange={set(field)}
          className={`input-field ${errors[field] ? 'input-error' : ''}`}
          {...props}
        />
      )}
      {errors[field] && <p className="error-text" role="alert">{errors[field]}</p>}
    </div>
  );

  return (
    <main ref={revealRef} className="min-h-screen pb-24 pt-28" style={{ background: 'var(--sand)' }}>
      <div className="mx-auto max-w-6xl px-5">
        <Link to="/menu" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-900">
          <ArrowLeft className="h-4 w-4" /> Continue ordering
        </Link>
        <h1 className="font-display mt-4 text-4xl font-bold text-stone-900 sm:text-5xl">Checkout &amp; Payment</h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          {/* Left: details + payment */}
          <form onSubmit={placeOrder} className="space-y-8 lg:col-span-3" noValidate>
            <section className="rounded-3xl bg-white p-7 shadow-md">
              <h2 className="font-display text-xl font-bold text-stone-900">1 · Delivery Details</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {input('name', 'Full Name', { placeholder: 'Rahul Gupta', autoComplete: 'name' })}
                {input('phone', 'Phone Number', { placeholder: '96213 42296', inputMode: 'tel', autoComplete: 'tel' })}
                {input('email', 'Email', { placeholder: 'you@example.com', type: 'email', autoComplete: 'email' })}
                <div className="sm:col-span-2">
                  {input('address', 'Delivery Address', {})}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="co-notes" className="mb-1.5 block text-sm font-semibold text-stone-700">
                    Notes for the chef <span className="font-normal text-stone-400">(optional)</span>
                  </label>
                  <textarea
                    id="co-notes"
                    rows={2}
                    value={form.notes}
                    onChange={set('notes')}
                    placeholder="Extra spicy, less cheese, ring the bell twice…"
                    className="input-field"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-3xl bg-white p-7 shadow-md">
              <h2 className="font-display text-xl font-bold text-stone-900">2 · Payment Method</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPayment('cod')}
                  aria-pressed={payment === 'cod'}
                  className={`flex items-start gap-4 rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                    payment === 'cod' ? 'border-emerald-500 bg-emerald-50/60 shadow' : 'border-stone-200 hover:border-emerald-300'
                  }`}
                >
                  <Banknote className={`h-7 w-7 shrink-0 ${payment === 'cod' ? 'text-emerald-600' : 'text-stone-400'}`} />
                  <span>
                    <span className="block font-bold text-stone-900">Cash on Delivery</span>
                    <span className="mt-1 block text-sm text-stone-600">Pay our delivery partner when your pizza arrives.</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPayment('card')}
                  aria-pressed={payment === 'card'}
                  className={`flex items-start gap-4 rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                    payment === 'card' ? 'border-emerald-500 bg-emerald-50/60 shadow' : 'border-stone-200 hover:border-emerald-300'
                  }`}
                >
                  <CreditCard className={`h-7 w-7 shrink-0 ${payment === 'card' ? 'text-emerald-600' : 'text-stone-400'}`} />
                  <span>
                    <span className="block font-bold text-stone-900">Card / UPI Online</span>
                    <span className="mt-1 block text-sm text-stone-600">
                      Secure online payment — we will text you a payment link.
                    </span>
                  </span>
                </button>
              </div>

              {payment === 'card' && (
                <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                    <div>
                      <p className="font-semibold text-amber-900">Online payments launching soon</p>
                      <p className="mt-1 text-sm leading-relaxed text-amber-800">
                        Your order will be saved and our team will send you a secure card/UPI payment link on WhatsApp or SMS.
                        Meanwhile, cash on delivery always works.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {orderError && (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">{orderError}</p>
            )}

            <button type="submit" disabled={placing} className="btn-primary w-full !py-4 text-lg disabled:opacity-70">
              {placing ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Placing your order…
                </>
              ) : (
                <>
                  <PizzaSliceIcon /> Place Order · ₹{grandTotal}
                </>
              )}
            </button>
            <p className="text-center text-sm text-stone-500">
              By placing this order you agree to our fresh-and-hot promise. Questions? Call 96213 42296.
            </p>
          </form>

          {/* Right: order summary */}
          <aside className="lg:col-span-2">
            <div className="sticky top-28 rounded-3xl bg-white p-7 shadow-md" data-reveal>
              <h2 className="font-display text-xl font-bold text-stone-900">Your Order</h2>
              <ul className="mt-5 space-y-4">
                {lines.map((l) => (
                  <li key={l.key} className="flex items-start justify-between gap-3 border-b border-stone-100 pb-4">
                    <div>
                      <p className="font-semibold text-stone-900">{l.name}</p>
                      <p className="text-sm text-stone-500">
                        {l.size} · ₹{l.price} × {l.qty}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700 bg-emerald-50 rounded-full px-2 py-0.5">
                          {l.size}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <p className="font-bold text-stone-900">₹{l.price * l.qty}</p>
                      <button
                        type="button"
                        onClick={() => remove(l.key)}
                        className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700"
                        aria-label={`Remove ${l.name} ${l.size} from cart`}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* ---------------- Coupon section ---------------- */}
              <div className="mt-6 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 p-5">
                <h3 className="flex items-center gap-2 font-semibold text-stone-900">
                  <TicketPercent className="h-5 w-5 text-emerald-600" /> Have a Coupon?
                </h3>

                {coupon ? (
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-sm">
                    <span className="flex items-center gap-2 text-sm font-bold text-emerald-700">
                      <BadgeCheck className="h-5 w-5" /> {coupon.code} · {coupon.label}
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700"
                      aria-label={`Remove coupon ${coupon.code}`}
                    >
                      <X className="h-4 w-4" /> Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={tryCoupon} className="mt-3 flex gap-2">
                    <label htmlFor="coupon-code" className="sr-only">Coupon code</label>
                    <input
                      id="coupon-code"
                      value={couponInput}
                      onChange={(e) => {
                        setCouponInput(e.target.value.toUpperCase());
                        setCouponMsg(null);
                      }}
                      placeholder="e.g. BITE10"
                      className="input-field flex-1 !py-2.5 uppercase"
                    />
                    <button type="submit" className="btn-outline !px-5 !py-2.5 text-sm">Apply</button>
                  </form>
                )}

                {couponMsg && (
                  <p
                    className={`mt-3 text-sm font-medium ${couponMsg.kind === 'ok' ? 'text-emerald-700' : 'text-red-600'}`}
                    role={couponMsg.kind === 'error' ? 'alert' : undefined}
                  >
                    {couponMsg.text}
                  </p>
                )}

                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-semibold uppercase tracking-wide text-emerald-700">
                    Valid coupons
                  </summary>
                  <ul className="mt-2 space-y-1.5">
                    {COUPONS.map((c) => (
                      <li key={c.code} className="flex items-center justify-between gap-2 text-xs text-stone-600">
                        <button
                          type="button"
                          onClick={() => {
                            if (!coupon) {
                              setCouponInput(c.code);
                              setCouponMsg(null);
                            }
                          }}
                          className="rounded bg-white px-2 py-0.5 font-mono font-bold text-emerald-800 shadow-sm"
                          disabled={Boolean(coupon)}
                        >
                          {c.code}
                        </button>
                        <span>{c.label}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              </div>

              <dl className="mt-6 space-y-2.5 text-sm">
                <div className="flex justify-between text-stone-600">
                  <dt>Subtotal</dt>
                  <dd className="font-semibold text-stone-900">₹{total}</dd>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <dt>Coupon ({coupon?.code})</dt>
                    <dd className="font-semibold">− ₹{discount}</dd>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <dt>Delivery {deliveryFee === 0 && total > 0 && <span className="text-emerald-600">(free!)</span>}</dt>
                  <dd className="font-semibold text-stone-900">{deliveryFee === 0 ? '₹0' : `₹${deliveryFee}`}</dd>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-3 text-lg font-bold text-stone-900">
                  <dt>Total</dt>
                  <dd className="text-emerald-700">₹{grandTotal}</dd>
                </div>
              </dl>
              {deliveryFee > 0 && (
                <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
                  Add ₹{499 - (total - discount)} more for free delivery!
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
