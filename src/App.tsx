import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import Products from './pages/Products.tsx';
import Quality from './pages/Quality.tsx';
import Contact from './pages/Contact.tsx';
import B2B from './pages/B2B.tsx';
import StoreLocator from './pages/StoreLocator.tsx';

// ScrollToTop component to reset scroll position on navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen text-zinc-900 selection:bg-brand-green selection:text-white flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/b2b" element={<B2B />} />
            <Route path="/store-locator" element={<StoreLocator />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
