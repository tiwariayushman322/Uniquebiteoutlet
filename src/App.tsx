import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from '@/cart';
import { AuthProvider } from '@/auth';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import BackToTop from '@/components/BackToTop';
import Home from '@/pages/Home';
import Menu from '@/pages/Menu';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Faq from '@/pages/Faq';
import Checkout from '@/pages/Checkout';
import Orders from '@/pages/Orders';

const TITLES: Record<string, string> = {
  '/': 'Unique Bite Restaurant | Pizza Outlet — A Little Slice of Happiness',
  '/menu': 'Our Menu | Unique Bite Restaurant — Pizza Outlet',
  '/about': 'Our Story | Unique Bite Restaurant — Pizza Outlet',
  '/contact': 'Contact Us | Unique Bite Restaurant — Pizza Outlet',
  '/faq': 'FAQ | Unique Bite Restaurant — Pizza Outlet',
  '/checkout': 'Checkout & Payment | Unique Bite Restaurant — Pizza Outlet',
  '/orders': 'Order History | Unique Bite Restaurant — Pizza Outlet',
};

function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title = TITLES[pathname] ?? TITLES['/'];
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <AuthProvider>
        <CartProvider>
        <CustomCursor />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <BackToTop />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
