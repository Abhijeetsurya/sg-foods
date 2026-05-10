import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Star, Loader2, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'hostinger_service';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_dgqigf7';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'gaWQDAqM6Jw3X_6CR';

      await emailjs.send(
        serviceId,
        templateId,
        {
          full_name: formData.name,
          user_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email,
        },
        publicKey
      );

      setStatus('success');
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange/10 rounded-full mb-6 text-brand-orange font-black uppercase tracking-widest text-xs">
            Anytime Hunger Solution
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-zinc-950 tracking-tighter mb-6 leading-none">
            GET IN TOUCH <span className="text-brand-orange">WITH US.</span>
          </h1>
          <p className="text-zinc-600 font-medium leading-relaxed">
            Have a question about our SG-FOODS products? Want to become a distributor? 
            Or just want to share feedback? We're all ears.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">
          {/* Info Card */}
          <div className="flex flex-col gap-8">
            <div className="bg-brand-background p-10 md:p-12 rounded-[3rem] border border-brand-green/5 relative overflow-hidden group hover:shadow-xl transition-all duration-500 h-full">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
               
               <h3 className="text-3xl font-black text-zinc-950 mb-10">Contact Details</h3>
               
               <div className="space-y-8">
                 {[
                   { icon: <MapPin />, label: "Central Office", val: "182, Nyay Nagar, Sukhliya, Indore, Madhya Pradesh 452010" },
                   { icon: <Phone />, label: "Talk To Us", val: "99-77-881-882" },
                   { icon: <Mail />, label: "Email Us", val: "contact@sg-foods.in" },
                   { icon: <Clock />, label: "Business Hours", val: "Mon - Fri 11 AM - 7 PM" }
                 ].map((item, idx) => (
                   <div key={idx} className="flex gap-5">
                     <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-brand-green shadow-sm shrink-0">
                       {item.icon}
                     </div>
                     <div>
                       <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 mb-1">{item.label}</div>
                       <div className="text-zinc-900 font-bold leading-snug">{item.val}</div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            <div className="bg-zinc-950 p-10 md:p-12 rounded-[3rem] text-white">
               <h3 className="text-2xl font-black mb-6 flex items-center gap-4">
                 <MessageSquare className="text-brand-orange" />
                 SG-FOODS Presence
               </h3>
               <p className="text-zinc-400 leading-relaxed text-sm mb-8">
                 We are building a robust supply chain covering major cities across the country. 
                 By keeping it fresh and local, we ensure our high-quality products reach every shelf quickly. 
                 We are actively looking for Local Partners to join our retail network.
               </p>
               <button className="bg-brand-orange text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:bg-white hover:text-zinc-950 transition-all">
                 Inquire for Partnership <Send size={14} />
               </button>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-zinc-50 flex flex-col">
            <h3 className="text-3xl font-black text-zinc-950 mb-8">Send an Inquiry</h3>
            <form className="space-y-6 flex-grow flex flex-col" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="John Doe" 
                    className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all placeholder:text-zinc-300 font-bold" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="john@example.com" 
                    className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all placeholder:text-zinc-300 font-bold" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Subject</label>
                <div className="relative">
                  <select 
                    value={formData.subject}
                    onChange={e => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                    className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all font-bold text-zinc-600 appearance-none"
                  >
                    <option>General Inquiry</option>
                    <option>Distribution Request</option>
                    <option>Feedback & Support</option>
                    <option>Bulk Order</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                    <MessageSquare size={16} />
                  </div>
                </div>
              </div>
              <div className="space-y-2 flex-grow">
                <label className="text-[10px] font-black uppercase text-zinc-400 tracking-widest ml-4">Your Message</label>
                <textarea 
                  required
                  rows={5} 
                  value={formData.message}
                  onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="How can we help you today?" 
                  className="w-full bg-zinc-50 border-2 border-zinc-100 p-5 rounded-2xl focus:border-brand-green outline-none transition-all placeholder:text-zinc-300 font-bold h-[calc(100%-24px)] min-h-[150px]"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={status === 'submitting'}
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-3 ${
                  status === 'success' 
                    ? 'bg-brand-green text-white cursor-default' 
                    : status === 'error'
                    ? 'bg-red-500 text-white'
                    : 'bg-brand-green text-white hover:bg-zinc-900'
                }`}
              >
                {status === 'idle' && (
                  <>Submit Inquiry <Send size={18} /></>
                )}
                {status === 'submitting' && (
                  <><Loader2 className="animate-spin" size={18} /> Sending...</>
                )}
                {status === 'success' && (
                  <><CheckCircle2 size={18} /> Message Sent!</>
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
                    Thank you! We'll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-red-500 font-bold text-sm mt-2"
                  >
                    Something went wrong. Please try again later.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>

        {/* Customer Feedback section */}
        <section className="mt-40 overflow-hidden">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green/10 rounded-full mb-6 text-brand-green font-black uppercase tracking-widest text-xs">
              What People Say
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-zinc-950 tracking-tighter uppercase">
              Customer <span className="text-brand-green">Feedback.</span>
            </h2>
          </div>

          <div className="relative flex whitespace-nowrap overflow-hidden py-10">
            <motion.div 
              className="flex gap-8"
              animate={{
                x: ["0%", "-50%"]
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 40,
                  ease: "linear",
                },
              }}
            >
              {[
                { name: "Rahul Sharma", role: "Software Engineer", quote: "The Ready-to-Eat Dal Makhani tastes just like home. Perfect for my busy work days!", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Priya Patel", role: "Health Coach", quote: "Finally we found products without preservatives that actually taste good. My kids love it.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Amit Verma", role: "Food Blogger", quote: "Authentic Indore taste in every bite. Highly recommend the Butter Paneer Masala.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Sneha Gupta", role: "Interior Designer", quote: "Superior packaging quality. The food stays fresh and delicious even after months.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Vikram Singh", role: "Fitness Trainer", quote: "Clean, hygienic, and convenient. This is the future of healthy ready meals in India.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                // Double for infinite scroll
                { name: "Rahul Sharma", role: "Software Engineer", quote: "The Ready-to-Eat Dal Makhani tastes just like home. Perfect for my busy work days!", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Priya Patel", role: "Health Coach", quote: "Finally we found products without preservatives that actually taste good. My kids love it.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Amit Verma", role: "Food Blogger", quote: "Authentic Indore taste in every bite. Highly recommend the Butter Paneer Masala.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Sneha Gupta", role: "Interior Designer", quote: "Superior packaging quality. The food stays fresh and delicious even after months.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
                { name: "Vikram Singh", role: "Fitness Trainer", quote: "Clean, hygienic, and convenient. This is the future of healthy ready meals in India.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop", rating: 5 },
              ].map((feedback, idx) => (
                <div key={idx} className="inline-block w-[400px] shrink-0 bg-white p-10 rounded-[2.5rem] border-2 border-zinc-50 shadow-xl shadow-zinc-100/50 whitespace-normal">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <img src={feedback.img} alt={feedback.name} className="w-16 h-16 rounded-2xl object-cover shadow-lg" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-black text-zinc-950 text-lg leading-none mb-1">{feedback.name}</h4>
                        <div className="text-[10px] font-black uppercase tracking-widest text-brand-green">{feedback.role}</div>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-brand-orange text-brand-orange" />
                      ))}
                    </div>
                  </div>
                  <p className="text-zinc-600 font-medium leading-relaxed italic">
                    "{feedback.quote}"
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
