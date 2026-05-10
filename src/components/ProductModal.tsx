import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, UtensilsCrossed, ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState, useRef } from 'react';
import { Product } from '../types.ts';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

const ImageMagnifier = ({ 
  src, 
  alt,
  className
}: { 
  src: string; 
  alt: string;
  className?: string;
}) => {
  const [[x, y], setXY] = useState([0, 0]);
  const [[imgWidth, imgHeight], setSize] = useState([0, 0]);
  const [showMagnifier, setShowMagnifier] = useState(false);

  return (
    <div className="relative h-full w-full flex items-center justify-center group/magnifier">
      <img
        src={src}
        alt={alt}
        className={className}
        onMouseEnter={(e) => {
          const elem = e.currentTarget;
          const { width, height } = elem.getBoundingClientRect();
          setSize([width, height]);
          setShowMagnifier(true);
        }}
        onMouseMove={(e) => {
          const elem = e.currentTarget;
          const { top, left } = elem.getBoundingClientRect();
          const x = e.pageX - left - window.scrollX;
          const y = e.pageY - top - window.scrollY;
          setXY([x, y]);
        }}
        onMouseLeave={() => {
          setShowMagnifier(false);
        }}
        referrerPolicy="no-referrer"
        style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.12))' }}
      />

      <div
        style={{
          display: showMagnifier ? "block" : "none",
          position: "absolute",
          pointerEvents: "none",
          height: `200px`,
          width: `200px`,
          top: `${y - 100}px`,
          left: `${x - 100}px`,
          opacity: "1",
          border: "2px solid white",
          borderRadius: "50%",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          backgroundColor: "white",
          backgroundImage: `url('${src}')`,
          backgroundRepeat: "no-repeat",
          backgroundSize: `${imgWidth * 2.5}px ${imgHeight * 2.5}px`,
          backgroundPositionX: `${-x * 2.5 + 100}px`,
          backgroundPositionY: `${-y * 2.5 + 100}px`,
          zIndex: 50
        }}
      />
    </div>
  );
};

const ProductModal = ({ product, onClose }: ProductModalProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.offsetWidth;
    const index = Math.round(scrollLeft / width);
    setActiveImage(index);
  };

  const scrollToImage = (index: number) => {
    if (scrollRef.current) {
      const width = scrollRef.current.offsetWidth;
      scrollRef.current.scrollTo({
        left: index * width,
        behavior: 'smooth'
      });
      setActiveImage(index);
    }
  };

  const nextImage = () => {
    const nextIndex = (activeImage + 1) % product.images.length;
    scrollToImage(nextIndex);
  };

  const prevImage = () => {
    const prevIndex = (activeImage - 1 + product.images.length) % product.images.length;
    scrollToImage(prevIndex);
  };

  return createPortal(
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white w-[95%] max-w-5xl h-[85vh] rounded-[2rem] overflow-hidden shadow-2xl relative flex flex-col md:flex-row"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-40 bg-zinc-100/80 backdrop-blur-md p-2.5 rounded-full shadow-lg hover:bg-zinc-200 transition-all border border-white/20 active:scale-95 group/close"
        >
          <X size={18} className="text-zinc-600 group-hover/close:text-zinc-900" />
        </button>

        <div className="flex flex-col md:flex-row w-full h-full overflow-hidden">
          <div className="relative w-full md:w-1/2 h-[50%] md:h-full flex-shrink-0 bg-[#fbfbfb] border-b md:border-b-0 md:border-r border-zinc-100 flex flex-col">
            <div className="relative flex-1 overflow-hidden">
              {/* Horizontal Scroll Container */}
              <div 
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory h-full no-scrollbar relative"
              >
                {product.images.map((img, i) => (
                  <div key={i} className="min-w-full h-full snap-center flex items-center justify-center p-8 md:p-14">
                    <ImageMagnifier 
                      src={img} 
                      alt={`${product.name} - view ${i + 1}`}
                      className="max-w-full max-h-full object-contain cursor-zoom-in"
                    />
                  </div>
                ))}
              </div>
              
              {product.images.length > 1 && (
                <>
                  {/* Navigation Arrows */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); prevImage(); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center border border-zinc-100 active:scale-90"
                  >
                    <ChevronLeft size={24} className="text-zinc-800" />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); nextImage(); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex items-center justify-center border border-zinc-100 active:scale-90"
                  >
                    <ChevronRight size={24} className="text-zinc-800" />
                  </button>

                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-none md:hidden">
                    {product.images.map((_, i) => (
                      <div 
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${i === activeImage ? 'bg-brand-green w-4' : 'bg-zinc-300'}`}
                      />
                    ))}
                  </div>

                  {/* Scroll Indicator Tip */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none md:hidden animate-pulse flex flex-col items-center gap-2 text-zinc-400">
                    <div className="flex gap-4 items-center">
                      <ChevronLeft size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Swipe for back</span>
                      <ChevronRight size={16} />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Traditional Thumbnails */}
            {product.images.length > 1 && (
              <div className="pb-4 px-6 hidden md:flex justify-center gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToImage(i)}
                    className={`w-12 h-12 rounded-lg border-2 transition-all p-0.5 bg-white overflow-hidden ${
                      i === activeImage ? 'border-brand-green shadow-sm scale-105' : 'border-zinc-200 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent md:hidden pointer-events-none" />
          </div>

          <div className="p-6 md:p-10 flex flex-col overflow-y-auto w-full custom-scrollbar">
            <span className="text-brand-green font-bold uppercase tracking-widest text-[10px] mb-2 bg-brand-green/10 self-start px-2 py-0.5 rounded">
              {product.category}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-zinc-900 mb-4 leading-tight">
              {product.name}
            </h2>
            
            <p className="text-zinc-600 mb-6 leading-relaxed italic text-sm">
              "{product.description}"
            </p>

            <div className="space-y-6">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-black uppercase text-zinc-900 mb-3">
                  <ShieldCheck size={16} className="text-brand-green" />
                  Health Benefits
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.benefits.map(benefit => (
                    <span key={benefit} className="bg-brand-background text-zinc-800 text-xs font-bold px-3 py-1 rounded-full border border-brand-green/10">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-black uppercase text-zinc-900 mb-2">
                  <UtensilsCrossed size={16} className="text-brand-green" />
                  Natural Ingredients
                </h4>
                <p className="text-xs text-zinc-500 leading-normal">
                  {product.ingredients}
                </p>
              </div>
            </div>

            <div className="mt-auto pt-8 flex gap-4">
              <button className="flex-1 bg-brand-green text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all active:scale-95">
                Check Availability
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

export default ProductModal;
