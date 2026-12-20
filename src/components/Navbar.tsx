import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { Pizza as PizzaIcon } from 'lucide-react';
import { useCart } from '@/cart';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
  { to: '/orders', label: 'Orders' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative px-1 py-2 font-medium transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:transition-transform after:duration-300 hover:after:scale-x-100 ${
      isActive ? 'text-emerald-600 after:scale-x-100 after:bg-emerald-500' : 'text-stone-700 after:bg-emerald-500 hover:text-emerald-700'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-md backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full text-white"
            style={{ background: 'linear-gradient(135deg, var(--emerald), var(--forest))' }}
          >
            <PizzaIcon className="h-6 w-6" />
          </span>
          <span className="leading-tight">
            <span className="font-display block text-lg font-bold text-stone-900">Unique Bite</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">Pizza Outlet</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass} end={l.to === '/'}>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+919621342296"
            className="flex items-center gap-2 text-sm font-semibold text-stone-700 transition-colors hover:text-emerald-700"
          >
            <Phone className="h-4 w-4 text-emerald-600" /> 96213 42296
          </a>
          <Link to="/checkout" className="btn-primary relative !px-5 !py-2.5 text-sm" aria-label={`Cart, ${count} items`}>
            <ShoppingBag className="h-4 w-4" />
            Cart
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500 px-1 text-xs font-bold text-white">
                {count}
              </span>
            )}
          </Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full text-stone-800 transition-colors hover:bg-emerald-50 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden bg-white/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? 'max-h-96 border-t border-emerald-100 shadow-lg' : 'max-h-0'
        }`}
      >
        <ul className="space-y-1 px-5 py-4">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 font-medium ${
                    isActive ? 'bg-emerald-50 text-emerald-700' : 'text-stone-700 hover:bg-emerald-50'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link to="/checkout" className="btn-primary mt-2 w-full">
              <ShoppingBag className="h-4 w-4" /> Checkout {count > 0 && `(${count})`}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
