import { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

export default function LeadMagnet() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E8185D', '#FFD166', '#2D6A4F']
      });
    }, 1000);
  };

  return (
    <section className="relative bg-brand-primary text-brand-white py-24 overflow-hidden">
      {/* Decorative background blob */}
      <div 
        className="absolute bottom-0 left-0 w-full h-[150%] bg-[#b8134a] -z-10" 
        style={{ clipPath: 'polygon(0 40%, 100% 0, 100% 100%, 0 100%)' }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center gap-12">
        
        <div className="w-full md:w-3/5">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-5xl md:text-6xl lg:text-7xl mb-6"
          >
            Get 15% Off Your First Box.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 font-sans max-w-xl mb-10"
          >
            Join the Pals community — get exclusive harvest updates, seasonal recipes, farm stories, and a 15% discount code delivered to your inbox.
          </motion.p>

          {!isSuccess ? (
            <motion.form 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              onSubmit={handleSubmit} 
              className="flex flex-col sm:flex-row gap-4 max-w-xl"
            >
              <input 
                type="email" 
                placeholder="Enter your email address" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-6 py-4 rounded-full bg-brand-white text-brand-dark font-sans placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-brand-secondary/50 border-none shadow-inner"
              />
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="px-8 py-4 bg-brand-secondary text-brand-dark font-bold rounded-full hover:bg-yellow-400 active:scale-95 transition-all shadow-lg whitespace-nowrap disabled:opacity-70 flex items-center justify-center"
              >
                {isSubmitting ? 'Sending...' : '🌵 Claim My Discount'}
              </button>
            </motion.form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-brand-white/10 p-6 rounded-2xl border border-brand-white/20 backdrop-blur-sm max-w-xl"
            >
              <h3 className="font-heading font-bold text-2xl mb-2">🎉 You're a Pal now!</h3>
              <p>Check your inbox for your 15% code.</p>
            </motion.div>
          )}
          
          <p className="text-sm font-mono text-white/60 mt-6 mt-4 opacity-80 flex items-center gap-2">
            🔒 No spam. Unsubscribe anytime. We hate inbox clutter too.
          </p>
        </div>

        {/* Decorative Image */}
        <motion.div 
          animate={{ rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="hidden md:block w-2/5 flex justify-center text-[200px] leading-none select-none drop-shadow-2xl opacity-90"
        >
           🐉
        </motion.div>

      </div>
    </section>
  );
}
