import { Link } from 'react-router-dom';
import { Heart, Leaf, Flame, Users, ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks';

export default function About() {
  const ref = useReveal<HTMLElement>();

  return (
    <main ref={ref} className="pt-24">
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, var(--forest-deep), var(--forest))' }}>
        <div className="relative mx-auto max-w-7xl px-5 text-center">
          <span className="section-eyebrow !text-emerald-300">Our Story</span>
          <h1 className="font-display mt-3 text-5xl font-bold text-white">A Little Slice of Happiness</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50/80">
            Freshly made, always loved — welcome to our little corner of pizza heaven.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20">
        <div className="space-y-8 text-lg leading-relaxed text-stone-700" data-reveal>
          <p className="font-display text-2xl leading-snug text-stone-900">
            Every slice has a story, and every bite brings a little happiness.
          </p>
          <p>
            We believe that great pizza is not just about cheese, toppings and a crispy crust — it is about the experience,
            the flavours, and those little moments that make life special.
          </p>
          <p>
            From the first bite of our freshly baked crust to the last stretch of melted cheese, every pizza is made with
            love, care and a passion for good food. Whether you enjoy a classic cheesy favourite, love experimenting with
            delicious toppings, or simply crave something comforting after a long day, there is always something waiting
            for you here.
          </p>
          <p>
            We bring together fresh ingredients, rich flavours, perfectly balanced sauces, generous toppings and that
            irresistible cheesy goodness to make every order worth remembering.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2" data-reveal>
          {[
            { icon: Heart, title: 'Made with Love', text: 'Every pizza is hand-stretched, sauced and topped with genuine care — the way we would make it for our own family.' },
            { icon: Leaf, title: 'Fresh Ingredients', text: 'Farm-fresh vegetables, house-made sauces and cheese that actually stretches. No shortcuts, ever.' },
            { icon: Flame, title: 'Perfectly Baked', text: 'Our ovens run hot so every crust comes out crispy on the outside and pillowy within.' },
            { icon: Users, title: 'Part of Your Moments', text: 'Casual evenings, family dinners, little celebrations — we are always happy to be part of your moments.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50">
                <Icon className="h-6 w-6 text-emerald-600" />
              </span>
              <h2 className="font-display mt-4 text-xl font-bold text-stone-900">{title}</h2>
              <p className="mt-2 text-stone-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl p-10 text-center text-white" style={{ background: 'linear-gradient(135deg, var(--forest), var(--emerald-dark))' }} data-reveal>
          <p className="font-display text-2xl sm:text-3xl">Freshly prepared. Beautifully served. Made to make you smile.</p>
          <p className="mt-3 text-emerald-100/85">Because life is better with pizza.</p>
          <Link to="/menu" className="btn-primary mt-8 !bg-white !text-emerald-900">
            Taste the Difference <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
