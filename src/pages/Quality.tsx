import { motion } from 'motion/react';
import { ShieldCheck, Factory, UtensilsCrossed, Leaf, Zap, Award, Clock, Timer, Thermometer, CheckSquare, Layers } from 'lucide-react';

const Quality = () => {
  return (
    <div className="pt-32 pb-24">
      {/* Hero */}
      <section className="px-4 md:px-6 mb-24">
        <div className="max-w-7xl mx-auto">
          <div className="bg-brand-green rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-24 text-white relative overflow-hidden flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="relative z-10 max-w-2xl flex flex-col items-center lg:items-start">
              <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">Our Commitment</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-none">
                THE SG-FOODS <br /> STANDARD.
              </h1>
              <p className="text-lg md:text-xl text-white/80 font-medium leading-relaxed">
                At SG-FOODS, quality isn't just a department, it's the core of everything we do. 
                From the selection of seeds to the sealing of every pack, we maintain a 
                zero-compromise policy.
              </p>
            </div>
            <div className="absolute top-1/2 right-24 -translate-y-1/2 hidden lg:block opacity-20">
              <Award size={400} />
            </div>
          </div>
        </div>
      </section>

      {/* Our Blueprint - Vision, Mission, Values */}
      <section className="px-6 py-12 md:py-24 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-brand-green/[0.02] -z-10 blur-3xl" />
        
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange/10 rounded-full mb-6 text-brand-orange font-black uppercase tracking-widest text-xs"
          >
            The SG-FOODS Blueprint
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-zinc-950 mb-16 text-center"
          >
            Vision, Mission <span className="text-brand-green">and Values</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-2 gap-8 w-full max-w-6xl">
            {/* VISION Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-green p-10 md:p-12 rounded-[2.5rem] border-2 border-brand-green/20 flex flex-col items-center text-center group hover:scale-[1.02] transition-all duration-500 shadow-xl shadow-brand-green/10"
            >
              <div className="bg-white text-brand-green px-6 py-2 rounded-full text-sm font-black uppercase tracking-[0.3em] mb-8 shadow-lg">
                Vision
              </div>
              <p className="text-white font-black text-xl md:text-2xl leading-tight uppercase tracking-tight">
                "To change the way we <span className="text-brand-yellow">think</span> about preserving foods, prioritizing good health and harmony with society."
              </p>
            </motion.div>

            {/* MISSION Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-brand-orange p-10 md:p-12 rounded-[2.5rem] border-2 border-brand-orange/20 flex flex-col items-center text-center group hover:scale-[1.02] transition-all duration-500 shadow-xl shadow-brand-orange/10"
            >
              <div className="bg-white text-brand-orange px-6 py-2 rounded-full text-sm font-black uppercase tracking-[0.3em] mb-8 shadow-lg">
                Mission
              </div>
              <p className="text-white font-black text-xl md:text-2xl leading-tight uppercase tracking-tight">
                "We empower individuals, households, food vendors, hotels & restaurants to save time, money & effort by intersecting <span className="text-brand-green/90">creative technology</span> with food & packaging while maintaining health."
              </p>
            </motion.div>

            {/* VALUES Card - Full Width Below */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 bg-brand-yellow p-8 md:p-16 rounded-[2.5rem] md:rounded-[4rem] text-zinc-950 relative overflow-hidden border-2 border-brand-yellow/20 shadow-xl shadow-brand-yellow/10"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/30 blur-[100px] -z-10" />
              <div className="flex flex-col items-center">
                <div className="bg-white text-brand-yellow px-8 py-2 rounded-full text-sm font-black uppercase tracking-[0.3em] mb-12 shadow-lg">
                  Values
                </div>
                
                <div className="grid md:grid-cols-3 gap-12 text-center md:text-left w-full">
                  {[
                    { id: "01", text: "We stand with our commitment to purity and traditional authenticity." },
                    { id: "02", text: "We value quality first above all and maintain customer affordability." },
                    { id: "03", text: "Our intention is to provide food free from synthetic flavors, preservatives, and coloring." }
                  ].map((val, i) => (
                    <div key={i} className="flex flex-col gap-4">
                      <span className="text-3xl font-black text-brand-green">{val.id}</span>
                      <p className="text-brand-green font-bold text-xl leading-relaxed">{val.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Focus Section (From Standee) */}
      <section className="px-6 py-24 bg-zinc-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
            <div>
              <span className="inline-block px-4 py-1 bg-brand-green/20 rounded-full text-brand-green text-xs font-black uppercase tracking-[0.2em] mb-6">Cutting Edge Process</span>
              <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-10 leading-none">
                ADVANCED <span className="text-brand-orange">RETORT</span> <br /> TECHNOLOGY.
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl font-medium leading-relaxed mb-12">
                The revolutionary Retort process allows us to provide gourmet, home-style food that stays fresh without refrigeration or chemical help.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green shrink-0">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-widest text-white mb-2">Premium Quality Foods</h4>
                    <p className="text-sm text-zinc-500 font-medium">Crafted with the finest ingredients and authentic spices for a superior taste.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green shrink-0">
                    <Timer size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-widest text-white mb-2">3 Min Prep</h4>
                    <p className="text-sm text-zinc-500 font-medium">Just heat for 3 minutes and your authentic meal is ready to eat.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <Clock />, title: "1 Year Shelf Life", color: "border-brand-green/20" },
                { icon: <CheckSquare />, title: "No Added Preservatives", color: "border-brand-orange/20" },
                { icon: <Thermometer />, title: "No Refrigeration", color: "border-brand-yellow/20" },
                { icon: <ShieldCheck />, title: "Multilayer Hygiene Pack", color: "border-brand-green/20" }
              ].map((item, idx) => (
                <div key={idx} className={`p-8 bg-white/5 backdrop-blur-sm rounded-3xl border-2 ${item.color} hover:bg-white/10 transition-all group`}>
                  <div className="mb-6 text-brand-green group-hover:scale-110 transition-transform">{item.icon}</div>
                  <h4 className="text-lg font-black uppercase tracking-tight leading-tight">{item.title}</h4>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-brand-green p-6 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-brand-green/20">
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white shrink-0">
                <Zap size={32} />
              </div>
              <div className="flex flex-col items-center md:items-start">
                <h4 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">100% NATURALLY COOKED FOOD</h4>
                <p className="text-white/70 font-medium tracking-wide text-xs sm:text-base">No artificial coloring | Pure ingredients | Authentic spices</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="text-white/50 text-[10px] font-black uppercase tracking-widest mb-1">Business Helpline</div>
              <div className="text-2xl font-black text-white">99-77-881-882</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Quality */}
      <section className="px-6 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Leaf />,
                title: "Seed to Table",
                desc: "We work directly with primary producers to ensure only the highest grade pulses and spices enter our facility. Each batch is tested for purity before processing."
              },
              {
                icon: <ShieldCheck />,
                title: "Hygiene",
                desc: "Our facility follows clinical sanitization protocols. By maintaining a clean environment and reducing human touch, we ensure that every packet reaches you with the highest level of purity."
              },
              {
                icon: <Award />,
                title: "Quality",
                desc: "Standardized checks at every stage of production ensure consistent taste and nutritional value. We never settle for anything less than excellence in every bite."
              }
            ].map((pillar, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 bg-zinc-50 rounded-3xl border-2 border-zinc-50 hover:border-brand-green/20 transition-all group"
              >
                <div className="w-16 h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center mb-8 shadow-xl group-hover:scale-110 transition-transform">
                  {pillar.icon}
                </div>
                <h3 className="text-2xl font-black text-zinc-950 mb-4">{pillar.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-medium">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow */}
      <section className="px-6 py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-zinc-950 mb-6">
              THE 5-STEP PURITY RELAY
            </h2>
            <p className="max-w-xl text-zinc-500 font-medium leading-relaxed">
              Our process is designed to lock in flavor while ensuring the highest levels of safety.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-stretch">
            {[
              { step: "01", name: "Premium Sourcing", icon: <Leaf />, color: "bg-brand-green" },
              { step: "02", name: "Traditional Cooking", icon: <UtensilsCrossed />, color: "bg-brand-orange" },
              { step: "03", name: "Multilayer Hygiene Packet", icon: <ShieldCheck />, color: "bg-brand-yellow" },
              { step: "04", name: "Retort", icon: <Zap />, color: "bg-brand-green" },
              { step: "05", name: "Heat & Eat", icon: <Clock />, color: "bg-brand-orange" }
            ].map((flow, idx) => (
              <div key={idx} className="relative flex">
                <div className={`${flow.color} py-12 px-6 rounded-3xl text-white flex flex-col items-center justify-center text-center w-full h-full min-h-[220px]`}>
                  <span className="text-[10px] font-black tracking-widest opacity-60 mb-6 absolute top-8">{flow.step}</span>
                  <div className="mb-4 transform group-hover:scale-110 transition-transform">{flow.icon}</div>
                  <h4 className="font-black text-sm uppercase tracking-widest mt-2">{flow.name}</h4>
                </div>
                {idx < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-4 bg-white border-2 border-zinc-200 rotate-45 z-10 -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Certifications & Purity Commitment */}
      <section className="px-6 py-24 border-t border-zinc-100 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-zinc-950 mb-6 leading-tight">
                ROOTED IN INDORE, <br />
                <span className="text-brand-green">COMMITTED TO PURITY.</span>
              </h2>
              <p className="text-zinc-500 font-medium leading-relaxed mb-8">
                While we strengthen our presence across the regions, our foundation remains strong. We maintain high standards of preparation to bring the authentic taste in every bite.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { title: "FSSAI Licensed", desc: "Operating under strict food safety and standards authority oversight." },
                  { title: "Clinical Hygiene", desc: "Preparation units following rigorous sanitization protocols daily." },
                  { title: "Chemical Free", desc: "No artificial additives, ensuring 100% natural goodness in every bite." }
                ].map((point, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-green mt-2 shrink-0" />
                    <div>
                      <h4 className="font-black text-xs uppercase tracking-widest text-zinc-900 mb-1">{point.title}</h4>
                      <p className="text-xs text-zinc-500 leading-normal font-medium">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] shadow-xl border border-zinc-100 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-brand-green/10 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck size={40} className="text-brand-green" />
              </div>
              <span className="text-2xl font-black text-zinc-900 tracking-tighter uppercase">FSSAI CERTIFIED</span>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mt-2">License No. 21424850007649</span>

              <div className="mt-8 pt-8 border-t border-zinc-100 w-full text-zinc-400 text-[9px] font-bold uppercase tracking-widest leading-relaxed">
                Made with Pride in Indore, Madhya Pradesh
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quality;
