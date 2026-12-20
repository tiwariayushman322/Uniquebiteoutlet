import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pizza as PizzaIcon, MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram, Facebook, Twitter } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: email.trim().toLowerCase() });
    setStatus(error ? 'error' : 'done');
    if (!error) setEmail('');
  };

  return (
    <footer className="text-stone-200" style={{ background: 'linear-gradient(180deg, var(--forest) 0%, var(--forest-deep) 100%)' }}>
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/20">
                <PizzaIcon className="h-6 w-6 text-emerald-400" />
              </span>
              <div className="leading-tight">
                <span className="font-display block text-lg font-bold text-white">Unique Bite</span>
                <span className="block text-xs uppercase tracking-[0.3em] text-emerald-400">Pizza Outlet</span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-stone-300/80">
              A little slice of happiness — freshly made, always loved. Crafted with fresh ingredients, rich flavours and lots of love.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Twitter, label: 'Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500"
                >
                  <Icon className="h-4.5 w-4.5 h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-lg font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Our Menu' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
                { to: '/faq', label: 'FAQ' },
                { to: '/checkout', label: 'Checkout' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-emerald-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">Visit Us</h3>
            <ul className="mt-4 space-y-3 text-sm text-stone-300/90">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                12, Food Street, MG Road, Bengaluru 560001
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href="tel:+919621342296" className="hover:text-emerald-400">96213 42296</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <a href="mailto:hello@uniquebite.in" className="hover:text-emerald-400">hello@uniquebite.in</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                Mon–Sun: 11:00 AM – 11:00 PM
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-white">Pizza Newsletter</h3>
            <p className="mt-4 text-sm text-stone-300/80">
              Get hot deals, new menu drops and a cheesy joke or two — straight to your inbox.
            </p>
            {status === 'done' ? (
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-400" role="status">
                <CheckCircle2 className="h-5 w-5" /> You are on the list. Welcome to the family!
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-4" noValidate>
                <div className="flex overflow-hidden rounded-full bg-white/10 p-1">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="you@example.com"
                    className="w-full bg-transparent px-4 text-sm text-white placeholder:text-stone-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white transition-transform hover:scale-105 disabled:opacity-60"
                    aria-label="Subscribe"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="mt-2 text-sm text-red-300">Please enter a valid email address.</p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-stone-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Unique Bite Restaurant. Made with love, served with happiness.</p>
          <p>Because life is better with pizza.</p>
        </div>
      </div>
    </footer>
  );
}
