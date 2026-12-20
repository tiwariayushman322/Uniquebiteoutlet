import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ReceiptText, LogIn, LogOut, UserPlus, Loader2, ChevronDown, ClipboardList,
  Mail, Lock, Calendar, Clock,
} from 'lucide-react';
import { useAuth } from '@/auth';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/hooks';

interface OrderItem {
  name: string;
  size: string;
  qty: number;
  price: number;
}

interface OrderRow {
  id: string;
  created_at: string;
  items: OrderItem[];
  total: number;
  discount: number;
  coupon_code: string | null;
  payment_method: string;
  payment_status: string;
  order_status: string;
}

const STATUSES = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed'] as const;

const STATUS_STYLES: Record<string, string> = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-sky-100 text-sky-800',
  Preparing: 'bg-orange-100 text-orange-800',
  Ready: 'bg-emerald-100 text-emerald-800',
  Completed: 'bg-stone-200 text-stone-700',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

function OrderCard({ order }: { order: OrderRow }) {
  const [open, setOpen] = useState(false);
  const status = STATUSES.includes(order.order_status as (typeof STATUSES)[number])
    ? order.order_status
    : 'Pending';

  return (
    <li className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full flex-wrap items-center gap-3 px-5 py-4 text-left sm:px-6"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
          <ReceiptText className="h-5 w-5 text-emerald-600" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-stone-900">
            Order #{order.id.slice(0, 8).toUpperCase()}
          </span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {formatDate(order.created_at).split(', ')[0]}</span>
            <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {formatDate(order.created_at).split(', ')[1]}</span>
          </span>
        </span>
        <span className="text-right">
          <span className="block font-bold text-stone-900">₹{order.total}</span>
          <span className="text-xs text-stone-500">{order.items.length} item{order.items.length > 1 ? 's' : ''}</span>
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS_STYLES[status]}`}
        >
          {status}
        </span>
        <ChevronDown className={`h-5 w-5 text-stone-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="border-t border-stone-100 bg-stone-50/60 px-5 py-4 sm:px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">Placed on</p>
            <p className="text-sm text-stone-700">{formatDate(order.created_at)}</p>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">Items</p>
            <ul className="mt-1.5 space-y-1.5">
              {order.items.map((it, i) => (
                <li key={i} className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-stone-700">
                    {it.name} <span className="text-stone-400">· {it.size} × {it.qty}</span>
                  </span>
                  <span className="font-semibold text-stone-900">₹{it.price * it.qty}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-1 border-t border-stone-200 pt-3 text-sm">
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <dt>Coupon {order.coupon_code}</dt>
                  <dd>− ₹{order.discount}</dd>
                </div>
              )}
              <div className="flex justify-between font-bold text-stone-900">
                <dt>Total paid / to pay</dt>
                <dd>₹{order.total}</dd>
              </div>
              <div className="flex justify-between text-xs text-stone-500">
                <dt>Payment</dt>
                <dd>
                  {order.payment_method === 'cod' ? 'Cash on delivery' : 'Card / UPI link'} · {order.payment_status.replace(/_/g, ' ')}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </li>
  );
}

function AuthForm({ mode }: { mode: 'signin' | 'signup' }) {
  const { signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = mode === 'signin' ? await signIn(email, password) : await signUp(email, password);
    setBusy(false);
    if (res.error) setError(res.error);
  };

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="auth-email" className="mb-1.5 block text-sm font-semibold text-stone-700">Email</label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="input-field !pl-11"
          />
        </div>
      </div>
      <div>
        <label htmlFor="auth-password" className="mb-1.5 block text-sm font-semibold text-stone-700">Password</label>
        <div className="relative">
          <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            id="auth-password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={mode === 'signup' ? 'At least 6 characters' : 'Your password'}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            className="input-field !pl-11"
          />
        </div>
      </div>
      {error && <p className="error-text" role="alert">{error}</p>}
      <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-70">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : mode === 'signup' ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
        {mode === 'signup' ? 'Create Account' : 'Sign In'}
      </button>
    </form>
  );
}

export default function Orders() {
  const { user, loading: authLoading, signOut } = useAuth();
  const [orders, setOrders] = useState<OrderRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const revealRef = useReveal<HTMLElement>();

  useEffect(() => {
    document.title = 'Order History | Unique Bite Restaurant — Pizza Outlet';
  }, []);

  useEffect(() => {
    if (!user) {
      setOrders(null);
      return;
    }
    let cancelled = false;
    setOrders(null);
    setError(null);
    supabase
      .from('orders')
      .select('id, created_at, items, total, discount, coupon_code, payment_method, payment_status, order_status')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (cancelled) return;
        if (err) {
          setError('We could not load your orders right now. Please try again.');
          setOrders([]);
        } else {
          setOrders((data as OrderRow[]) ?? []);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  return (
    <main ref={revealRef} className="min-h-screen pb-24 pt-28" style={{ background: 'var(--sand)' }}>
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="section-eyebrow">Your Orders</span>
            <h1 className="font-display mt-2 text-4xl font-bold text-stone-900 sm:text-5xl">Order History</h1>
          </div>
          {user && (
            <button type="button" onClick={() => signOut()} className="btn-outline !px-5 !py-2.5 text-sm">
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          )}
        </div>

        {authLoading ? (
          <div className="mt-16 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
          </div>
        ) : !user ? (
          /* ------------------- Sign in / Sign up ------------------- */
          <div className="mx-auto mt-10 max-w-md rounded-3xl bg-white p-8 shadow-md" data-reveal>
            <div className="flex rounded-full bg-stone-100 p-1 text-sm font-semibold" role="tablist">
              {(['signin', 'signup'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={`flex-1 rounded-full px-4 py-2.5 transition-all duration-200 ${
                    mode === m ? 'bg-emerald-600 text-white shadow' : 'text-stone-600 hover:text-emerald-700'
                  }`}
                >
                  {m === 'signin' ? 'Sign In' : 'Create Account'}
                </button>
              ))}
            </div>
            <div className="mt-7">
              <AuthForm key={mode} mode={mode} />
            </div>
            <p className="mt-5 text-center text-xs leading-relaxed text-stone-500">
              Your account keeps your order history private — only you can see your orders.
            </p>
          </div>
        ) : orders === null ? (
          <div className="mt-16 flex justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
          </div>
        ) : error ? (
          <p className="mt-10 rounded-2xl bg-red-50 px-5 py-4 text-sm font-medium text-red-700" role="alert">{error}</p>
        ) : orders.length === 0 ? (
          /* ------------------- Empty state ------------------- */
          <div className="mx-auto mt-10 max-w-md rounded-3xl bg-white p-10 text-center shadow-md" data-reveal>
            <ClipboardList className="mx-auto h-14 w-14 text-emerald-300" />
            <h2 className="font-display mt-4 text-2xl font-bold text-stone-900">No orders yet</h2>
            <p className="mt-2 text-stone-600">
              When you place your first order it will appear here, with live kitchen status.
            </p>
            <Link to="/menu" className="btn-primary mt-7">Browse the Menu</Link>
          </div>
        ) : (
          <ul className="mt-10 space-y-4" data-reveal>
            {orders.map((o) => (
              <OrderCard key={o.id} order={o} />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
