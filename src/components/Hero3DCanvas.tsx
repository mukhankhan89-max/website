import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface HeroProductShowcaseProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const Hero3DCanvas: React.FC<HeroProductShowcaseProps> = ({ products, onSelectProduct }) => {
  // Select the 6 specific hero products requested by the user
  const heroItems = [
    {
      id: 'deep-hydration-water-cream',
      name: 'Deep Hydration Water Cream',
      subtitle: 'Deep Hydration & Barrier Repair',
      image: '/public/assets/aistudio/image_0df4d810.png',
      badge: 'Award Winner'
    },
    {
      id: 'niacinamide-10-serum',
      name: 'Niacinamide 10% Serum',
      subtitle: 'Brighten • Refine • Clarify',
      image: '/public/assets/aistudio/image_f0a5caa8.png',
      badge: 'Top Rated'
    },
    {
      id: 'purifying-gel-cleanser',
      name: 'Purifying Gel Cleanser',
      subtitle: 'Deep Clean & Balance',
      image: '/public/assets/aistudio/image_f5898f73.png',
      badge: 'Bestseller'
    },
    {
      id: 'daily-sheer-sunscreen-spf-50',
      name: 'Daily Sheer Sunscreen SPF 50',
      subtitle: 'UVA/UVB Broad Spectrum',
      image: '/public/assets/aistudio/image_171645f3.png',
      badge: 'Essential'
    },
    {
      id: 'matcha-detox-clay-mask',
      name: 'Matcha Detox Clay Mask',
      subtitle: 'Detoxify • Purify • Renew',
      image: '/public/assets/aistudio/image_57077785.png',
      badge: 'Popular'
    },
    {
      id: 'glow-boost-facial-oil',
      name: 'Glow Boost Facial Oil',
      subtitle: 'Nourish • Radiate • Protect',
      image: '/public/assets/aistudio/image_58e078d1.png',
      badge: 'Luxury Pick'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentItem = heroItems[currentIndex];
  const fullProduct = products.find(p => p.id === currentItem.id) || products[0];

  // Auto slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        y: 20,
        duration: 0.4,
        onComplete: () => {
          setCurrentIndex((prev) => (prev + 1) % heroItems.length);
          gsap.fromTo(
            imageRef.current,
            { opacity: 0, scale: 1.05, y: -20 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'power2.out' }
          );
        }
      });
    } else {
      setCurrentIndex((prev) => (prev + 1) % heroItems.length);
    }
  };

  const handlePrev = () => {
    if (imageRef.current) {
      gsap.to(imageRef.current, {
        opacity: 0,
        scale: 0.95,
        y: -20,
        duration: 0.4,
        onComplete: () => {
          setCurrentIndex((prev) => (prev - 1 + heroItems.length) % heroItems.length);
          gsap.fromTo(
            imageRef.current,
            { opacity: 0, scale: 1.05, y: 20 },
            { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'power2.out' }
          );
        }
      });
    } else {
      setCurrentIndex((prev) => (prev - 1 + heroItems.length) % heroItems.length);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-[420px] sm:h-[480px] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Floating Botanical Leaf Particles / Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#A7B49A]/10 to-transparent pointer-events-none" />

      {/* Crystal Clear Photorealistic Product Image */}
      <div className="relative w-full h-[340px] sm:h-[390px] flex items-center justify-center p-4">
        <img
          ref={imageRef}
          src={currentItem.image}
          alt={currentItem.name}
          className="max-h-full max-w-full object-contain drop-shadow-2xl transition-all duration-500 hover:scale-105 cursor-pointer"
          onClick={() => onSelectProduct(fullProduct)}
        />
      </div>

      {/* Navigation Arrows */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-20">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full bg-[#FFFDF7]/90 text-[#34452D] hover:bg-[#34452D] hover:text-[#FFFDF7] flex items-center justify-center shadow-lg transition pointer-events-auto border border-[#E9E1D1]"
          aria-label="Previous Product"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full bg-[#FFFDF7]/90 text-[#34452D] hover:bg-[#34452D] hover:text-[#FFFDF7] flex items-center justify-center shadow-lg transition pointer-events-auto border border-[#E9E1D1]"
          aria-label="Next Product"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Floating Overlay Badge & Details */}
      <div className="absolute bottom-4 left-4 right-4 bg-[#FFFDF7]/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#E9E1D1] flex items-center justify-between z-20">
        <div className="min-w-0 pr-2">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 bg-[#34452D] text-[#FFFDF7] text-[9px] font-bold uppercase tracking-wider rounded-full">
              {currentItem.badge}
            </span>
            <span className="text-[11px] text-[#66764D] font-medium truncate">{currentItem.subtitle}</span>
          </div>
          <h3 className="font-serif font-bold text-[#34452D] text-sm sm:text-base truncate">{currentItem.name}</h3>
        </div>
        <button 
          onClick={() => onSelectProduct(fullProduct)}
          className="px-4 py-2 bg-[#34452D] text-[#FFFDF7] rounded-full text-xs font-medium hover:bg-[#66764D] transition shadow shrink-0"
        >
          View Product
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="absolute top-3 right-4 flex gap-1.5 z-20">
        {heroItems.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentIndex === idx ? 'bg-[#34452D] w-6' : 'bg-[#34452D]/30'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
};
