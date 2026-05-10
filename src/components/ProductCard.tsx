import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types.ts';
import ProductModal from './ProductModal.tsx';

interface ProductCardProps {
  key?: React.Key;
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const [showModal, setShowModal] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToImage = (idx: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: idx * width,
        behavior: 'smooth'
      });
      setCurrentIdx(idx);
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = (currentIdx + 1) % product.images.length;
    scrollToImage(next);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = (currentIdx - 1 + product.images.length) % product.images.length;
    scrollToImage(prev);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
        onClick={() => setShowModal(true)}
        className="group cursor-pointer perspective-1000"
      >
        <div className="relative bg-white rounded-[2rem] overflow-hidden shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl flex flex-col h-full">
          {/* Image Container with Sliding Carousel */}
          <div className="aspect-[4/5] overflow-hidden relative shrink-0 bg-zinc-50 flex items-center justify-center">
            <div 
              ref={scrollRef}
              className="flex overflow-x-auto snap-x snap-mandatory h-full w-full no-scrollbar"
              onScroll={(e) => {
                const scrollLeft = e.currentTarget.scrollLeft;
                const width = e.currentTarget.offsetWidth;
                if (width > 0) {
                  setCurrentIdx(Math.round(scrollLeft / width));
                }
              }}
            >
              {product.images.map((img, i) => (
                <div key={i} className="min-w-full h-full snap-center flex items-center justify-center p-6">
                  <img 
                    src={img} 
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>

            {product.images.length > 1 && (
              <>
                <button 
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100 hidden sm:flex items-center justify-center border border-zinc-100"
                >
                  <ChevronLeft size={16} />
                </button>
                <button 
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-md hover:bg-white transition-all opacity-0 group-hover:opacity-100 hidden sm:flex items-center justify-center border border-zinc-100"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Dots indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                  {product.images.map((_, i) => (
                    <div 
                      key={i}
                      className={`h-1 rounded-full transition-all ${i === currentIdx ? 'bg-brand-green w-4' : 'bg-zinc-300 w-1.5'}`}
                    />
                  ))}
                </div>
              </>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
            
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full flex items-center gap-1 shadow-sm z-10">
              <Info size={12} className="text-brand-orange" />
              <span className="text-[10px] font-black uppercase tracking-tighter text-zinc-800">
                {product.images.length > 1 ? 'Slide to see back' : 'Details'}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 relative flex flex-col flex-grow">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-black text-zinc-900 group-hover:text-brand-green transition-colors leading-tight">
                {product.name}
              </h3>
              <ArrowRight className="text-zinc-300 group-hover:text-brand-green transition-all group-hover:translate-x-1 shrink-0" size={18} />
            </div>
            <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed flex-grow">
              {product.description}
            </p>
            
            <div className="mt-4 flex flex-wrap gap-1">
              {product.benefits.slice(0, 2).map(b => (
                <span key={b} className="text-[9px] font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/5 px-2 py-0.5 rounded">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {showModal && <ProductModal product={product} onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </>
  );
};

export default ProductCard;
