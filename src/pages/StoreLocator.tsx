import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Navigation2, ArrowRight } from 'lucide-react';

const StoreLocator = () => {
  const store = {
    name: "SG-FOODS Flagship Store",
    address: "182, Nyay Nagar, Sukhliya, Indore, Madhya Pradesh 452010",
    phone: "+91 99778 81882",
    email: "contact@sg-foods.in",
    hours: "Mon - Fri: 11:00 AM - 07:00 PM",
    googleMapsUrl: "https://www.google.com/maps/place/182,+Nyay+Nagar+Main+Rd,+Sukhliya,+Indore,+Madhya+Pradesh+452010/@22.7591101,75.8793865,17z/",
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d459.7041793744654!2d75.8788858!3d22.7591101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396302a2df076b13%3A0x4ed809f0cc649adb!2s182%2C%20Nyay%20Nagar%20Main%20Rd%2C%20Sukhliya%2C%20Indore%2C%20Madhya%20Pradesh%20452010!5e1!3m2!1sen!2sin!4v1714813000000!5m2!1sen!2sin"
  };

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="px-6 py-20 bg-zinc-50 border-b border-zinc-100">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green/10 rounded-full mb-6 text-brand-green font-black uppercase tracking-widest text-xs"
          >
            Find Us
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-zinc-950 tracking-tighter uppercase mb-6"
          >
            Visit Our <span className="text-brand-green">Store.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-zinc-500 font-medium text-lg"
          >
            Step into the world of SG-FOODS. Experience our range of authentic ready-to-eat meals and snacks at our flagship location in the heart of Indore.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Store Information */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-background p-10 md:p-16 rounded-[4rem] border-2 border-brand-green/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/5 rounded-full -mr-32 -mt-32 blur-3xl" />
              
              <h2 className="text-3xl font-black text-zinc-950 mb-12 uppercase tracking-tight flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-green rounded-2xl flex items-center justify-center text-white">
                  <MapPin size={24} />
                </div>
                The Flagship
              </h2>

              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-zinc-200/50 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest block mb-2">Location</span>
                    <p className="text-zinc-950 font-bold leading-relaxed">{store.address}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-zinc-200/50 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest block mb-2">Call Us</span>
                    <p className="text-zinc-950 font-bold leading-relaxed">{store.phone}</p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-lg shadow-zinc-200/50 shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-widest block mb-2">Store Timing</span>
                    <p className="text-zinc-950 font-bold leading-relaxed">{store.hours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 pt-10 border-t border-brand-green/10 flex flex-col sm:flex-row gap-6">
                <a 
                  href={store.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-brand-green text-white px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-brand-orange hover:-translate-y-1 transition-all active:scale-95 shadow-xl shadow-brand-green/20"
                >
                  Get Directions <Navigation2 size={16} fill="white" />
                </a>
                <a 
                  href="tel:+919977881882"
                  className="bg-white text-zinc-950 border-2 border-zinc-100 px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:border-brand-green transition-all active:scale-95"
                >
                  Inquire Now <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>

            {/* Map Preview */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square lg:aspect-auto lg:h-[700px] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white group"
            >
              <iframe 
                src={store.embedUrl}
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={store.name}
              ></iframe>
              
              {/* Map Overlay Card (Optional - keeping for design consistency) */}
              <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 bg-white/90 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/50 shadow-2xl pointer-events-none">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-black text-zinc-950 uppercase tracking-tight mb-1 text-lg">Central Indore</h4>
                    <p className="text-zinc-500 font-medium text-sm">Strategic location for quick distribution</p>
                  </div>
                  <div className="w-12 h-12 bg-brand-orange text-white rounded-xl flex items-center justify-center">
                    <MapPin size={24} />
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="px-6 py-20 bg-zinc-950 text-white rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-12 md:gap-24 opacity-60">
           {["FSSAI Certified", "Chemical Free", "Authentic Sourcing", "Premium Packaging"].map((text, i) => (
             <span key={i} className="text-xs font-black uppercase tracking-[0.3em]">{text}</span>
           ))}
        </div>
      </section>
    </div>
  );
};

export default StoreLocator;
