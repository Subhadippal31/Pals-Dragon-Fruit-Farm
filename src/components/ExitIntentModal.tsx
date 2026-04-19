import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ExitIntentModal({ isOpen, onClose }: Props) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6, x: 0.5 },
        colors: ['#E8185D', '#FFD166', '#2D6A4F'],
        zIndex: 10000
      });
      
      setTimeout(() => {
        onClose();
      }, 3000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/70 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-brand-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-secondary to-brand-primary"></div>
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors !text-brand-dark"
            >
              <X size={20} />
            </button>

            <div className="p-8 md:p-12 text-center">
              {!isSuccess ? (
                <>
                  <div className="text-6xl mb-4">🌵</div>
                  <h3 className="font-display font-black text-3xl text-brand-dark mb-4">Wait — Don't leave without your 15% off!</h3>
                  <p className="font-sans text-brand-dark/70 mb-8">Enter your email and we'll send your code instantly.</p>
                  
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-6 py-4 bg-brand-bg rounded-xl text-brand-dark font-sans border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-primary text-center"
                    />
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-4 bg-brand-primary text-brand-white font-bold rounded-xl hover:bg-rose-600 active:scale-95 transition-all shadow-lg"
                    >
                      {isSubmitting ? 'Sending...' : 'Claim My 15% Off'}
                    </button>
                  </form>
                  <p className="mt-6 text-xs text-brand-dark/40 font-mono">No spam. You can unsubscribe at any time.</p>
                </>
              ) : (
                <div className="py-8">
                  <div className="text-6xl mb-6">🎉</div>
                  <h3 className="font-heading font-bold text-2xl text-brand-dark mb-2">Code Sent!</h3>
                  <p className="text-brand-dark/70">Check your inbox for your exclusive discount.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
