import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '@/data';
import { useReveal } from '@/hooks';

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`overflow-hidden rounded-2xl border transition-all duration-300 ${open ? 'border-emerald-300 bg-white shadow-lg' : 'border-stone-200 bg-white/70 hover:border-emerald-200'}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-stone-900">{q}</span>
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <div className={`grid transition-all duration-300 ease-in-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-5 leading-relaxed text-stone-600">{a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const ref = useReveal<HTMLElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main ref={ref} className="pt-24">
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, var(--forest-deep), var(--forest))' }}>
        <div className="relative mx-auto max-w-7xl px-5 text-center">
          <span className="section-eyebrow !text-emerald-300">Good to Know</span>
          <h1 className="font-display mt-3 text-5xl font-bold text-white">Frequently Asked Questions</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50/80">
            Everything you ever wanted to ask about our pizza, delivery and payments.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <div className="space-y-4" data-reveal>
          {FAQS.map((faq, i) => (
            <FaqItem
              key={faq.q}
              q={faq.q}
              a={faq.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
        <p className="mt-12 text-center text-stone-600" data-reveal>
          Still curious? Call us at <a href="tel:+919621342296" className="font-semibold text-emerald-700 hover:text-emerald-900">96213 42296</a> — a real human (with cheesy jokes) answers.
        </p>
      </section>
    </main>
  );
}
