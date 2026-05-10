import { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../constants.ts';
import ProductCard from '../components/ProductCard.tsx';
import { Search, Filter } from 'lucide-react';

const Products = () => {
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = filter === 'ALL' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-green/10 rounded-full mb-6 text-brand-green font-black uppercase tracking-widest text-xs">
            Our Catalog
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-zinc-950 tracking-tighter mb-4">
            OUR READY MEALS
          </h1>
          <p className="text-zinc-600 max-w-xl font-medium leading-relaxed">
            From traditional mixtures to modern bites, browse through our full range of 
            products designed for every palate and occasion.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12 border-b border-zinc-100 pb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  filter === cat 
                    ? 'bg-brand-green text-white shadow-lg' 
                    : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-green transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search lite bites..."
              className="pl-12 pr-6 py-3 bg-zinc-50 border-2 border-zinc-100 rounded-xl focus:border-brand-green outline-none w-full md:w-64 transition-all"
            />
          </div>
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch"
        >
          {filteredProducts.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-24 text-center">
            <div className="text-4xl font-black text-zinc-200 mb-4">NO LITE BITES FOUND</div>
            <p className="text-zinc-500">Try choosing a different category or refining your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
