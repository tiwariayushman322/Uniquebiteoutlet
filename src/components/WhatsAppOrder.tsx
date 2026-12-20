import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919621342296?text=' +
  encodeURIComponent('Hello UNIQUE BITE! I would like to place a pizza order.');

/**
 * "Order on WhatsApp" section: official WhatsApp green (#25D366),
 * large touch-friendly button, no overflow on small screens.
 */
export default function WhatsAppOrder() {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{ background: 'linear-gradient(135deg, var(--forest-deep) 0%, var(--forest) 100%)' }}
      aria-labelledby="whatsapp-order-heading"
    >
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#25D366]/20 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <span
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] shadow-lg"
          style={{ boxShadow: '0 0 40px rgba(37, 211, 102, 0.45)' }}
        >
          <MessageCircle className="h-8 w-8 text-white" />
        </span>
        <h2 id="whatsapp-order-heading" className="font-display mt-6 text-3xl font-bold text-white sm:text-4xl">
          Order in one tap on WhatsApp
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-emerald-50/85">
          Chat with us directly — tell us your pizzas, we confirm in minutes. Fast, friendly and just like messaging a friend.
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-14 w-full max-w-md items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:w-auto"
          style={{ boxShadow: '0 14px 30px -10px rgba(37, 211, 102, 0.6)' }}
          aria-label="Order now on WhatsApp (opens in a new window)"
        >
          <MessageCircle className="h-6 w-6 shrink-0" />
          Order Now on WhatsApp
        </a>

        <p className="mt-5 text-sm text-emerald-100/70">
          96213 42296 · Opens your WhatsApp with the message pre-filled
        </p>
      </div>
    </section>
  );
}
