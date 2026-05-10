import { Leaf, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link to="/" className="mb-6 block">
              <img src="/images/SGFOODS LOGO.png" alt="SG-FOODS Logo" className="h-16 w-auto object-contain" />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Bringing traditional Indian crunch with modern quality. We believe in 100% purity and authentic spices in every bite.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Our Products', path: '/products' },
                { name: 'B2B & Bulk', path: '/b2b' },
                { name: 'Quality Standard', path: '/quality' },
                { name: 'Contact Us', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-zinc-400 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-8">Contact Information</h4>
            <ul className="space-y-6">
                  <li className="flex gap-4">
                <MapPin size={18} className="text-brand-green shrink-0" />
                <span className="text-zinc-400 text-sm leading-snug">
                  182, Nyay Nagar, Sukhliya,<br /> Indore, Madhya Pradesh 452010
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-brand-green shrink-0" />
                <span className="text-zinc-400 text-sm font-bold">99-77-881-882</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-brand-green shrink-0" />
                <span className="text-zinc-400 text-sm font-bold">contact@sg-foods.in</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest pl-8">
                  Mon - Fri: 11 AM - 7 PM
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-8">Newsletter</h4>
            <p className="text-zinc-400 text-xs mb-6 leading-relaxed">
              Subscribe to get updates on new lite bite launches and festival offers.
            </p>
            <div className="flex bg-white/5 p-1 rounded-xl focus-within:bg-white/10 transition-colors">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-transparent border-none outline-none px-4 py-2 text-sm flex-grow placeholder:text-zinc-600"
              />
              <button className="bg-brand-green text-white px-4 py-2 rounded-lg font-black uppercase text-[10px] tracking-widest hover:bg-brand-orange transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
            © 2026 SG-FOODS | ANYTIME HUNGER SOLUTION
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-zinc-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms Conditions</a>
            <a href="#" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
