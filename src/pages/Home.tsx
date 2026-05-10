import { motion } from 'motion/react';
import { UtensilsCrossed, Factory, ShieldCheck, Leaf, Thermometer, Clock } from 'lucide-react';
import { PRODUCTS } from '../constants.ts';
import ProductCard from '../components/ProductCard.tsx';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green/10 rounded-full mb-6">
              <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-brand-green">Anytime Hunger Solution</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-zinc-950 mb-8 leading-[0.9]">
              FRESHNESS IN <br />
              EVERY <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green to-brand-orange">BITE.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 mb-8 max-w-lg leading-relaxed font-medium mx-auto lg:mx-0">
              SG-FOODS brings you the perfect blend of traditional recipes and modern quality. Taste the crunch of pure ingredients and authentic spices.
            </p>

            {/* Quality Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 w-full max-w-lg">
              {[
                { icon: <Leaf size={14} />, text: "No Preservatives" },
                { icon: <Thermometer size={14} />, text: "No Refrigeration Needed" },
                { icon: <Clock size={14} />, text: "1 Year Shelf Life" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-[#F1F8E9] backdrop-blur-md px-4 py-3 rounded-2xl border border-white/40 shadow-sm grow sm:grow-0">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#2E7D32] shadow-sm shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#2E7D32] whitespace-nowrap">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 w-full">
              <Link to="/products" className="bg-brand-green text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest shadow-2xl shadow-brand-green/20 hover:bg-brand-orange hover:-translate-y-1 transition-all active:scale-95 text-center min-w-[200px]">
                Explore Products
              </Link>
              <Link to="/quality" className="bg-white border-2 border-zinc-100 text-zinc-900 px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:border-brand-green transition-all active:scale-95 text-center min-w-[200px]">
                Our Quality
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-zinc-200 pt-12 w-full">
              {[
                { label: "Recipes", val: "Authentic" },
                { label: "Quality", val: "100%" },
                { label: "Taste", val: "Heritage" }
              ].map(stat => (
                <div key={stat.label} className="flex flex-col items-center lg:items-start text-center lg:text-left">
                  <div className="text-3xl font-black text-zinc-900">{stat.val}</div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative lg:mt-0 mt-12"
          >
            <div className="relative z-10 aspect-[4/5] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl transform rotate-3 border-8 border-white/50 backdrop-blur-sm">
              <img 
                src="/images/sg foods.png" 
                alt="SG-FOODS Hero - Authentic Ready-to-Eat Meals" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 z-20 bg-brand-yellow p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl rotate-[-6deg] min-w-[160px] md:min-w-[200px] border-4 border-white">
              <div className="flex gap-1.5 mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-zinc-900 text-sm">★</span>)}
              </div>
              <div className="text-lg md:text-2xl font-black text-zinc-900 leading-none mb-3">
                1 YEAR <br /> SHELF LIFE
              </div>
              <div className="h-[2px] w-12 bg-zinc-900/20 mb-3" />
              <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.15em] text-zinc-800 leading-tight">
                No Refrigeration <br /> Needed
              </div>
            </div>
            
            <div className="absolute -top-10 -right-10 z-20 bg-white p-6 rounded-full shadow-xl flex items-center justify-center animate-bounce">
              <div className="text-center">
                <div className="text-2xl font-black text-brand-green">100%</div>
                <div className="text-[8px] font-bold uppercase tracking-tighter text-zinc-400">Natural</div>
              </div>
            </div>

            <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-green/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-brand-orange/15 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Why SG-FOODS */}
      <section className="py-24 px-6 bg-zinc-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter mb-12">
              WHY <br />
              <span className="text-brand-green underline decoration-8 underline-offset-8">SG-FOODS?</span>
            </h2>
            <div className="space-y-12">
              {[
                { icon: <Factory />, title: "Modern Retort Technology", desc: "Our food processing units are equipped with the latest technology to maintain hygiene and quality." },
                { icon: <ShieldCheck />, title: "Pure Ingredients", desc: "We source only the finest pulses, oils, and spices directly from ethical source." },
                { icon: <UtensilsCrossed />, title: "Ready-to-Eat Meals", desc: "Chef-crafted meals that are ready in minutes, maintaining that fresh-cooked taste without any effort." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-16 h-16 shrink-0 bg-white/10 rounded-2xl flex items-center justify-center text-brand-green">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-zinc-400 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12">
              <Link to="/quality" className="inline-block bg-brand-green text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-brand-orange transition-all">
                Learn More About Quality
              </Link>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white/5 relative group bg-zinc-900">
              <img 
                src="/images/why choose us.png" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                alt="SG-FOODS Authentic Indian Feast" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-6 right-6 w-16 h-16 bg-brand-green/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <UtensilsCrossed className="text-brand-green" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Products Overview (OUR MENU) */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-brand-green font-black uppercase tracking-[0.3em] text-[10px]">What's Cooking?</span>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-zinc-900 tracking-tighter mt-4">
                OUR MENU
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch mb-16">
            {PRODUCTS.slice(0, 4).map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>

          <div className="flex justify-center">
            <Link to="/products" className="text-brand-green font-black uppercase tracking-widest text-sm flex items-center gap-3 hover:gap-5 transition-all bg-zinc-50 px-10 py-5 rounded-2xl border-2 border-zinc-100 hover:border-brand-green/20 hover:shadow-xl shadow-zinc-200/50">
              EXPLORE ALL PRODUCTS <UtensilsCrossed size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
