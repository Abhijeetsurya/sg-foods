import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Truck, Package, BadgeCheck, Phone, Mail, Building2, PhoneCall, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

const B2B = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    businessType: 'Restaurant / Hotel',
    contactPerson: '',
    phone: '',
    requirements: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'hostinger_service';
      const templateId = 'template_1hadz0j'; // Specific template for B2B
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'gaWQDAqM6Jw3X_6CR';

      await emailjs.send(
        serviceId,
        templateId,
        {
          company_name: formData.companyName,
          business_type: formData.businessType,
          contact_person: formData.contactPerson,
          phone_number: formData.phone,
          requirements: formData.requirements,
        },
        publicKey
      );

      setStatus('success');
      setFormData({ 
        companyName: '', 
        businessType: 'Restaurant / Hotel', 
        contactPerson: '', 
        phone: '', 
        requirements: '' 
      });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen">
      {/* Hero Section */}
      <section className="px-4 md:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="bg-zinc-950 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 overflow-hidden relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
            <div className="absolute top-0 right-0 w-[50%] h-full bg-gradient-to-l from-brand-green/20 to-transparent pointer-events-none" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-block px-4 py-1 bg-brand-green/20 rounded-full text-brand-green text-xs font-black uppercase tracking-[0.2em] mb-8"
                >
                  Grow With SG-FOODS
                </motion.span>
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-8 leading-none"
                >
                  B2B & BULK <br /> <span className="text-brand-orange">SOLUTIONS.</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-zinc-400 text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-12 mx-auto lg:mx-0"
                >
                  From Horeca to Retail Chains, we provide premium quality food products in bulk sizes designed for your business.
                </motion.p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-6 w-full">
                  <a href="#inquiry" className="bg-brand-green text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl shadow-brand-green/30 hover:bg-brand-orange hover:-translate-y-1 transition-all active:scale-95 text-center min-w-[200px]">
                    Request Catalog
                  </a>
                  <a href="tel:9977881882" className="bg-white/10 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white/20 transition-all text-center flex items-center justify-center gap-3 min-w-[200px]">
                    <Phone size={18} /> Talk To Sales
                  </a>
                </div>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative"
              >
                <div className="aspect-square bg-gradient-to-tr from-brand-green/20 to-brand-orange/20 rounded-[5rem] overflow-hidden border-8 border-white/5 backdrop-blur-3xl shadow-2xl">
                  {/* The image of 1kg pack should be placed here */}
                  <img 
                    src="/images/1 kg pack.jpeg" 
                    alt="SG-FOODS 1KG Bulk pack" 
                    className="w-full h-full object-cover"
                  />
                  {/* If user uploads the 1KG pack image, we can replace the above with: 
                      src="/images/b2b-pack.jpg" 
                  */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                    <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center mb-6">
                      <Package size={48} className="text-brand-green" />
                    </div>
                    <h3 className="text-white text-2xl md:text-3xl font-black uppercase tracking-tighter mb-4">1 KG BULK PACKS</h3>
                    <p className="text-zinc-400 font-bold uppercase tracking-widest text-xs">Standardized Packaging for Businesses</p>
                  </div>
                </div>
                
                {/* Floating Specs */}
                <div className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-8 bg-brand-green p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl rotate-[-3deg] z-20">
                   <div className="text-white font-black text-lg md:text-2xl tracking-tighter">100% PURE</div>
                   <div className="text-white/70 text-[8px] md:text-[10px] font-black uppercase tracking-widest">No Preservatives</div>
                </div>
                <div className="absolute -top-4 md:-top-8 -right-4 md:-right-8 bg-brand-orange p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl rotate-[3deg] z-20">
                   <div className="text-white font-black text-lg md:text-2xl tracking-tighter">Country Wide</div>
                   <div className="text-white/70 text-[8px] md:text-[10px] font-black uppercase tracking-widest">Fast Logistics</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us for B2B */}
      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-950 mb-6">
              PARTNERING FOR <span className="text-brand-green">SUCCESS.</span>
            </h2>
            <p className="text-zinc-600 font-medium max-w-2xl mx-auto">
              We understand the needs of institutional buyers and retail partners. 
              Our bulk solutions are tailored to ensure consistency and profitability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Truck size={32} />,
                title: "Reliable Supply",
                desc: "Never run out of stock with our dedicated B2B logistics and buffer management."
              },
              {
                icon: <BadgeCheck size={32} />,
                title: "Consistent Quality",
                desc: "Every bulk pack undergoes the same rigorous quality check as our retail packs."
              },
              {
                icon: <Building2 size={32} />,
                title: "Institutional Pricing",
                desc: "Get competitive volume-based pricing structures designed to support your margin requirements."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3rem] border border-zinc-100 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green mb-8 group-hover:bg-brand-green group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-zinc-950 mb-4">{feature.title}</h3>
                <p className="text-zinc-500 font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section id="inquiry" className="py-24 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-2xl border border-zinc-50 overflow-hidden grid lg:grid-cols-5">
             <div className="lg:col-span-2 bg-brand-green p-8 md:p-20 text-white relative flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent pointer-events-none" />
                <div className="relative z-10 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
                  <h3 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-tight">
                    LET'S TALK <br /> <span className="text-brand-orange">BUSINESS.</span>
                  </h3>
                  <p className="text-white/80 font-medium mb-12 leading-relaxed">
                    Interested in adding SG-FOODS to your store or using our products in your kitchen? 
                    Share your requirements and our team will get back to you within 24 hours.
                  </p>
                  
                  <div className="space-y-8 w-full flex flex-col items-center lg:items-start">
                    <div className="flex items-center gap-6 text-left">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Mail size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Email Sales</div>
                        <div className="font-bold">b2b@sg-foods.in</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-left">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                        <Phone size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Direct Call</div>
                        <div className="font-bold">99-77-881-882</div>
                      </div>
                    </div>
                  </div>
                </div>
             </div>

             <div className="lg:col-span-3 p-12 md:p-20 bg-white">
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Company Name</label>
                       <input 
                        required
                        type="text" 
                        value={formData.companyName}
                        onChange={e => setFormData(prev => ({ ...prev, companyName: e.target.value }))}
                        placeholder="Gourmet Kitchens Pvt Ltd" 
                        className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Business Type</label>
                       <select 
                        value={formData.businessType}
                        onChange={e => setFormData(prev => ({ ...prev, businessType: e.target.value }))}
                        className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all font-bold text-zinc-600 appearance-none"
                      >
                          <option>Restaurant / Hotel</option>
                          <option>Retail Chain</option>
                          <option>Distributor</option>
                          <option>Event Planner</option>
                          <option>Others</option>
                       </select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Contact Person</label>
                       <input 
                        required
                        type="text" 
                        value={formData.contactPerson}
                        onChange={e => setFormData(prev => ({ ...prev, contactPerson: e.target.value }))}
                        placeholder="Name" 
                        className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all font-bold" 
                      />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Phone Number</label>
                       <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="+91" 
                        className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all font-bold" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Requirements</label>
                     <textarea 
                      required
                      rows={4} 
                      value={formData.requirements}
                      onChange={e => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                      placeholder="Approximate volume, products interested in, etc." 
                      className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all font-bold"
                    ></textarea>
                  </div>
                  
                  <button 
                    disabled={status === 'submitting'}
                    className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3 ${
                      status === 'success' 
                        ? 'bg-brand-green text-white cursor-default' 
                        : status === 'error'
                        ? 'bg-red-500 text-white'
                        : 'bg-zinc-950 text-white hover:bg-brand-green'
                    }`}
                  >
                    {status === 'idle' && (
                      <>Send Business Inquiry <ArrowRight size={20} /></>
                    )}
                    {status === 'submitting' && (
                      <><Loader2 className="animate-spin" size={20} /> Processing...</>
                    )}
                    {status === 'success' && (
                      <><CheckCircle2 size={20} /> Inquiry Sent!</>
                    )}
                    {status === 'error' && (
                      <>Failed to Send</>
                    )}
                  </button>

                  <AnimatePresence>
                    {status === 'success' && (
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-center text-brand-green font-bold text-sm mt-2"
                      >
                        Your inquiry has been received. Our team will contact you shortly.
                      </motion.p>
                    )}
                    {status === 'error' && (
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-center text-red-500 font-bold text-sm mt-2"
                      >
                        Submission failed. Please try again or contact us directly.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </form>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default B2B;
