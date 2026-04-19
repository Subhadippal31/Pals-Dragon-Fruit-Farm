import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

export default function StickyMobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero (~600px)
      setIsVisible(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 w-full bg-brand-white border-t border-gray-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] p-4 md:hidden z-40 pb-[calc(1rem+env(safe-area-inset-bottom))]"
        >
          <div className="flex items-center justify-between gap-4 max-w-md mx-auto">
            <div className="flex flex-col">
              <span className="font-heading font-bold text-brand-dark leading-tight">Fresh Dragon Fruit</span>
              <span className="font-mono text-xs font-bold text-brand-primary">From $10/lb</span>
            </div>
            
            <a href="#products" className="flex-shrink-0 bg-brand-primary text-brand-white font-bold py-3 px-6 rounded-full flex items-center gap-2 active:scale-95 transition-transform shadow-lg">
              <ShoppingCart size={18} /> Order Now
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
