import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star, ChevronLeft, ChevronRight, Quote, Flame, Leaf, Truck, Heart,
  Award, Users, Pizza as PizzaIcon, ArrowRight, Sparkles,
} from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import Pizza3D from '@/components/Pizza3D';
import WhatsAppOrder from '@/components/WhatsAppOrder';
import { useReveal, useCountUp } from '@/hooks';
import { PIZZAS, TESTIMONIALS } from '@/data';

function Stat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const ref = useCountUp(target);
  return (
    <div className="text-center">
      <span ref={ref} className="font-display text-4xl font-bold text-white sm:text-5xl">
        0{suffix}
      </span>
      <p className="mt-2 text-sm font-medium uppercase tracking-wider text-emerald-200">{label}</p>
    </div>
  );
}

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const t = TESTIMONIALS[index];
  return (
    <div
      className="relative mx-auto max-w-3xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="rounded-3xl bg-white p-8 shadow-xl sm:p-12" data-reveal>
        <Quote className="h-10 w-10 text-emerald-200" />
        <div role="region" aria-live="polite" className="min-h-36">
          <p className="mt-4 text-lg leading-relaxed text-stone-700 sm:text-xl">{t.text}</p>
          <div className="mt-6 flex items-center gap-4">
            <span
              className="font-display flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white"
              style={{ background: 'linear-gradient(135deg, var(--emerald), var(--forest))' }}
            >
              {t.name.charAt(0)}
            </span>
            <div>
              <p className="font-semibold text-stone-900">{t.name}</p>
              <p className="text-sm text-stone-500">{t.role}</p>
            </div>
            <div className="ml-auto flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => setIndex((index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-600 transition-all hover:border-emerald-500 hover:text-emerald-600"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? 'w-8 bg-emerald-500' : 'w-2.5 bg-stone-300 hover:bg-emerald-300'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIndex((index + 1) % TESTIMONIALS.length)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-600 transition-all hover:border-emerald-500 hover:text-emerald-600"
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const heroRef = useReveal<HTMLElement>();

  return (
    <main>
      {/* ============================ HERO ============================ */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden"
        style={{ background: 'linear-gradient(160deg, var(--forest-deep) 0%, var(--forest) 55%, #0a5c46 100%)' }}
      >
        <ParticleCanvas />
        <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-32 lg:grid-cols-2 lg:pt-24">
          <div data-reveal className={heroRef.current ? '' : ''}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-200">
              <Sparkles className="h-4 w-4" /> Freshly made, always loved
            </span>
            <h1 className="font-display mt-6 text-5xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl">
              A Little Slice of{' '}
              <span className="relative inline-block text-emerald-300">
                Happiness
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                  <path d="M3 9c40-6 120-6 194-3" stroke="#d9a441" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-emerald-50/85">
              Welcome to our little corner of pizza heaven. Every slice has a story, every bite brings a little happiness —
              fresh ingredients, balanced sauces, generous toppings and that irresistible cheesy goodness.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/menu" className="btn-primary">
                Order Now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/about" className="btn-outline !border-emerald-300 !text-emerald-100 hover:!bg-emerald-50 hover:!text-emerald-900">
                Our Story
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { icon: Leaf, text: '100% Vegetarian' },
                { icon: Flame, text: 'Wood-fired Ovens' },
                { icon: Truck, text: '30-min Delivery' },
                { icon: Heart, text: 'Made with Love' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm font-medium text-emerald-100">
                  <Icon className="h-5 w-5 text-amber-400" /> {text}
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="flex justify-center lg:justify-end">
            <Pizza3D />
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-emerald-200/70" aria-hidden="true">
          <div className="flex h-9 w-6 items-start justify-center rounded-full border-2 p-1.5">
            <div className="h-2 w-1 animate-bounce rounded-full bg-current" />
          </div>
        </div>
      </section>

      {/* ========================== STATS ========================== */}
      <section className="relative py-16" style={{ background: 'var(--forest)' }}>
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 md:grid-cols-4">
          <Stat target={25000} suffix="+" label="Happy Customers" />
          <Stat target={120000} suffix="+" label="Pizzas Baked" />
          <Stat target={10} suffix="" label="Signature Pizzas" />
          <Stat target={4} suffix=".9" label="Average Rating" />
        </div>
      </section>

      {/* ======================== POPULAR ======================== */}
      <section className="mx-auto max-w-7xl px-5 py-24" data-reveal>
        <div className="text-center">
          <span className="section-eyebrow">Crowd Favourites</span>
          <h2 className="font-display mt-3 text-4xl font-bold text-stone-900 sm:text-5xl">Most Loved Slices</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-stone-600">
            The pizzas our regulars simply cannot stop ordering. Fresh from the oven, every single time.
          </p>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PIZZAS.filter((p) => p.badge).slice(0, 3).map((pizza) => (
            <article
              key={pizza.name}
              className="group overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {pizza.badge}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-stone-900">{pizza.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{pizza.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-lg font-bold text-emerald-700">
                    ₹{pizza.sizes[0].price}
                    <span className="text-sm font-medium text-stone-500"> onwards</span>
                  </p>
                  <Link
                    to="/menu"
                    className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
                  >
                    Order <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/menu" className="btn-outline">View Full Menu</Link>
        </div>
      </section>

      {/* ======================= TESTIMONIALS ======================= */}
      <section className="bg-sand py-24" style={{ background: 'var(--sand)' }} data-reveal>
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <span className="section-eyebrow">Love Letters</span>
            <h2 className="font-display mt-3 text-4xl font-bold text-stone-900 sm:text-5xl">What Our Family Says</h2>
          </div>
          <div className="mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* ====================== WHATSAPP ORDER ====================== */}
      <WhatsAppOrder />

      {/* ============================ CTA ============================ */}
      <section className="relative overflow-hidden py-24" style={{ background: 'linear-gradient(135deg, var(--forest) 0%, var(--emerald-dark) 100%)' }}>
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
        <div className="relative mx-auto max-w-4xl px-5 text-center" data-reveal>
          <Award className="mx-auto h-12 w-12 text-amber-300" />
          <h2 className="font-display mt-5 text-4xl font-bold text-white sm:text-5xl">
            Good food tastes even better when shared
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50/85">
            Gather your favourite people, pick your favourite pizza, and let the good times roll.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/menu" className="btn-primary !bg-white !text-emerald-900 hover:!shadow-xl">
              <PizzaIcon className="h-4 w-4" /> Browse the Menu
            </Link>
            <a href="tel:+919621342296" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-emerald-900">
              Call to Order
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
