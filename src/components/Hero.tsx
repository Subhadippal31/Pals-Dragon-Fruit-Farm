import { motion } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-32 pb-20 md:pt-40 md:pb-28 max-w-7xl mx-auto flex flex-col md:flex-row items-center min-h-[90vh]">
      {/* Background Decorative Blob for the image side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3/4 md:w-1/2 h-full bg-brand-light-pink blob-shape opacity-60 -z-10 animate-pulse" style={{ animationDuration: '8s' }}></div>
      <div className="absolute top-32 left-10 text-4xl opacity-20 -z-10 animate-bounce" style={{ animationDuration: '4s' }}>🐉</div>
      <div className="absolute bottom-20 left-1/3 text-4xl opacity-20 -z-10 animate-bounce" style={{ animationDuration: '6s', animationDelay: '1s' }}>🌵</div>

      {/* Left Text Content */}
      <div className="w-full md:w-[55%] flex flex-col items-start z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green font-mono font-bold text-sm mb-6"
        >
          <Leaf size={16} /> ORGANIC CERTIFIED
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="font-display font-black text-6xl md:text-7xl lg:text-8xl leading-[1.05] text-brand-dark mb-6"
        >
          Dragon Fruit,<br />
          <span className="text-brand-primary">The Way Nature</span><br />
          Intended.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg md:text-xl text-brand-dark/80 max-w-lg mb-8 leading-relaxed font-sans"
        >
          Freshly harvested organic dragon fruit — red, yellow & white — grown with zero pesticides on our family farm. Delivered straight to your door.
          <span className="block mt-2 font-medium text-brand-primary">Limited weekly harvest — order by Friday.</span>
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-6"
        >
          <a href="#products" className="w-full sm:w-auto px-8 py-4 bg-brand-primary text-brand-white font-bold text-lg rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_8px_24px_rgba(232,24,93,0.4)] flex items-center justify-center gap-2 group">
            🛒 Shop Fresh
          </a>
          <a href="#story" className="text-brand-dark font-bold flex items-center gap-2 hover:text-brand-primary transition-colors group">
            Learn how we grow 
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12 flex flex-wrap items-center gap-6 text-sm font-medium text-brand-dark/70 font-mono"
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-yellow-400 text-lg">★</span>
              <span className="text-yellow-400 text-lg">★</span>
            </div>
            <span>Loved by 2,400+</span>
          </div>
          <span className="hidden sm:inline text-gray-300">|</span>
          <div className="flex items-center gap-1.5"><ShieldCheck size={18} className="text-brand-green" /> Certified Organic</div>
          <span className="hidden sm:inline text-gray-300">|</span>
          <div className="flex items-center gap-1.5"><Truck size={18} className="text-brand-primary" /> Farm-to-Door</div>
        </motion.div>
      </div>

      {/* Right Image Content */}
      <div className="w-full md:w-[45%] mt-16 md:mt-0 relative flex justify-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1604495772376-6f8ec5d5e9d5?w=800" 
            alt="Fresh Organic Dragon Fruit cut in half" 
            className="w-full max-w-[500px] object-cover blob-shape shadow-2xl border-4 border-brand-white"
            draggable="false"
            referrerPolicy="no-referrer"
          />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -top-6 -right-6 w-32 h-32 bg-brand-secondary rounded-full flex items-center justify-center font-heading font-bold text-brand-dark text-center p-4 shadow-lg border-2 border-brand-white"
          >
            🌱<br/>Pesticide<br/>Free
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
