import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useReveal } from '@/hooks';

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const ref = useReveal<HTMLElement>();
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const set = (field: keyof ContactForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Partial<ContactForm> = {};
    if (form.name.trim().length < 2) er.name = 'Please tell us your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) er.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) er.message = 'Your message is a little short — tell us more!';
    setErrors(er);
    if (Object.keys(er).length > 0) return;

    setStatus('loading');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('done');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <main ref={ref} className="pt-24">
      <section className="relative overflow-hidden py-16" style={{ background: 'linear-gradient(135deg, var(--forest-deep), var(--forest))' }}>
        <div className="relative mx-auto max-w-7xl px-5 text-center">
          <span className="section-eyebrow !text-emerald-300">Say Hello</span>
          <h1 className="font-display mt-3 text-5xl font-bold text-white">Contact Us</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-50/80">
            Questions, party orders, feedback or just pizza talk — we would love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Info + map */}
          <div className="space-y-6 lg:col-span-2" data-reveal>
            {[
              { icon: MapPin, title: 'Visit Us', text: '12, Food Street, MG Road, Bengaluru 560001' },
              { icon: Phone, title: 'Call Us', text: '96213 42296' },
              { icon: Mail, title: 'Email Us', text: 'hello@uniquebite.in' },
              { icon: Clock, title: 'Opening Hours', text: 'Monday to Sunday · 11:00 AM – 11:00 PM' },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50">
                  <Icon className="h-5 w-5 text-emerald-600" />
                </span>
                <div>
                  <h2 className="font-semibold text-stone-900">{title}</h2>
                  <p className="mt-1 text-sm text-stone-600">{text}</p>
                </div>
              </div>
            ))}

            <div className="overflow-hidden rounded-2xl shadow-md">
              <iframe
                title="Unique Bite Restaurant location map"
                src="https://www.google.com/maps?q=MG%20Road%2C%20Bengaluru&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3" data-reveal>
            <div className="rounded-3xl bg-white p-8 shadow-md sm:p-10">
              {status === 'done' ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                  <h2 className="font-display mt-4 text-2xl font-bold text-stone-900">Message Sent!</h2>
                  <p className="mt-2 text-stone-600">Thank you for reaching out — we usually reply within a few hours.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-7">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5" noValidate>
                  <h2 className="font-display text-2xl font-bold text-stone-900">Send us a Message</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-name" className="mb-1.5 block text-sm font-semibold text-stone-700">Your Name</label>
                      <input id="ct-name" value={form.name} onChange={set('name')} placeholder="Rahul Gupta" autoComplete="name"
                        className={`input-field ${errors.name ? 'input-error' : ''}`} />
                      {errors.name && <p className="error-text" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="ct-email" className="mb-1.5 block text-sm font-semibold text-stone-700">Email</label>
                      <input id="ct-email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" autoComplete="email"
                        className={`input-field ${errors.email ? 'input-error' : ''}`} />
                      {errors.email && <p className="error-text" role="alert">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="ct-message" className="mb-1.5 block text-sm font-semibold text-stone-700">Message</label>
                    <textarea id="ct-message" rows={6} value={form.message} onChange={set('message')}
                      placeholder="Hi! I would like to plan a birthday party for 12 people…"
                      className={`input-field ${errors.message ? 'input-error' : ''}`} />
                    {errors.message && <p className="error-text" role="alert">{errors.message}</p>}
                  </div>
                  {status === 'error' && (
                    <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
                      Something went wrong sending your message. Please try again.
                    </p>
                  )}
                  <button type="submit" disabled={status === 'loading'} className="btn-primary disabled:opacity-70">
                    {status === 'loading' ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                    ) : (
                      <><Send className="h-4 w-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
