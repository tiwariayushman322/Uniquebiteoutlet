import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Check, Leaf } from 'lucide-react';
import { PIZZAS } from '@/data';
import type { Pizza } from '@/data';
import { useCart } from '@/cart';
import { useReveal } from '@/hooks';
import WhatsAppOrder from '@/components/WhatsAppOrder';

const SIZE_TABS = ['Regular', 'Medium', 'Large'] as const;

function PizzaCard({ pizza, index }: { pizza: Pizza; index: number }) {
  const [size, setSize] = useState<(typeof SIZE_TABS)[number]>('Regular');
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const price = pizza.sizes.find((s) => s.size === size)!.price;

  const addToCart = () => {
    add({ name: pizza.name, size, price, qty: 1 });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
      data-reveal
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={pizza.image}
          alt={pizza.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {pizza.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
            {pizza.badge}
          </span>
        )}
        <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full border-2 border-emerald-600 bg-white" title="Pure Veg" aria-label="Pure vegetarian">
          <Leaf className="h-4 w-4 text-emerald-600" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-stone-900">{pizza.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{pizza.description}</p>

        <fieldset className="mt-4">
          <legend className="sr-only">Choose a size for {pizza.name}</legend>
          <div className="flex gap-2">
            {SIZE_TABS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`flex-1 rounded-full px-2 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  size === s
                    ? 'bg-emerald-600 text-white shadow'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-2xl font-bold text-emerald-700">₹{price}</p>
          <button
            type="button"
            onClick={addToCart}
            className={`flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 ${
              added ? 'bg-emerald-800' : 'hover:-translate-y-0.5 hover:shadow-lg'
            }`}
            style={{ background: added ? undefined : 'linear-gradient(135deg, var(--emerald), var(--forest))' }}
          >
            {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {added ? 'Added!' : 'Add'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Menu() {
  const ref = useReveal<HTMLElement>();
  const { count, total } = useCart();

  const rows = useMemo(
    () =>
      PIZZAS.map((p) => ({
        name: p.name,
        regular: p.sizes[0].price,
        medium: p.sizes[1].price,
        large: p.sizes[2].price,
      })),
    []
  );

  return (
    <main ref={ref} className="pt-24">
      {/* Page header */}
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, var(--forest-deep), var(--forest))' }}>
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 text-center">
          <span className="section-eyebrow !text-emerald-300">Our Menu</span>
          <h1 className="font-display mt-3 text-5xl font-bold text-white">Pick Your Perfect Pizza</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50/80">
            Ten handcrafted favourites, three sizes, one promise — freshly made, always loved.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PIZZAS.map((pizza, i) => (
            <PizzaCard key={pizza.name} pizza={pizza} index={i} />
          ))}
        </div>
      </section>

      {/* Pricing table */}
      <section className="mx-auto max-w-5xl px-5 pb-24" data-reveal>
        <div className="text-center">
          <span className="section-eyebrow">Price List</span>
          <h2 className="font-display mt-3 text-4xl font-bold text-stone-900">Full Pricing Table</h2>
        </div>
        <div className="mt-10 overflow-x-auto rounded-3xl bg-white shadow-lg">
          <table className="w-full min-w-[560px] text-left text-sm">
            <caption className="sr-only">Pizza prices by size in rupees</caption>
            <thead>
              <tr className="text-white" style={{ background: 'linear-gradient(135deg, var(--forest), var(--emerald-dark))' }}>
                <th scope="col" className="rounded-tl-3xl px-6 py-4 font-semibold">Pizza</th>
                <th scope="col" className="px-6 py-4 text-center font-semibold">Regular</th>
                <th scope="col" className="px-6 py-4 text-center font-semibold">Medium</th>
                <th scope="col" className="rounded-tr-3xl px-6 py-4 text-center font-semibold">Large</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.name} className={`transition-colors hover:bg-emerald-50/70 ${i % 2 ? 'bg-stone-50/60' : 'bg-white'}`}>
                  <th scope="row" className="px-6 py-4 font-medium text-stone-800">{r.name}</th>
                  <td className="px-6 py-4 text-center font-semibold text-emerald-700">₹{r.regular}</td>
                  <td className="px-6 py-4 text-center font-semibold text-emerald-700">₹{r.medium}</td>
                  <td className="px-6 py-4 text-center font-semibold text-emerald-700">₹{r.large}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* WhatsApp ordering */}
      <WhatsAppOrder />

      {/* Sticky mini cart bar */}
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-emerald-100 bg-white/95 p-4 shadow-2xl backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <p className="font-semibold text-stone-800">
              {count} item{count > 1 ? 's' : ''} · <span className="text-emerald-700">₹{total}</span>
            </p>
            <Link to="/checkout" className="btn-primary !px-6 !py-2.5 text-sm">
              Go to Checkout
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
