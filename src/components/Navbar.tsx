import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3">
          <img src="/images/SGFOODS LOGO.png" alt="SG-FOODS Logo" className="h-12 md:h-16 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            { name: 'Quality', path: '/quality' },
            { name: 'B2B', path: '/b2b' },
            { name: 'Contact', path: '/contact' }
          ].map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              className={`text-sm font-bold uppercase tracking-widest transition-colors ${
                location.pathname === item.path ? 'text-brand-green' : 'text-zinc-700 hover:text-brand-green'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link to="/store-locator" className="bg-brand-green text-white px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest hover:bg-brand-orange transition-all shadow-lg hover:shadow-xl active:scale-95">
            Store Locator
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-zinc-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-2xl p-6 flex flex-col gap-6 md:hidden"
          >
            {[
              { name: 'Home', path: '/' },
              { name: 'Products', path: '/products' },
              { name: 'Quality', path: '/quality' },
              { name: 'B2B', path: '/b2b' },
              { name: 'Contact', path: '/contact' }
            ].map((item) => (
              <Link 
                key={item.name} 
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-black uppercase tracking-widest border-b border-zinc-100 pb-2 ${
                  location.pathname === item.path ? 'text-brand-green' : 'text-zinc-900'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/store-locator" onClick={() => setIsOpen(false)} className="bg-brand-green text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-xl text-center">
              Store Locator
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
