import { motion } from 'motion/react';

export default function OurStory() {
  return (
    <section id="story" className="py-24 bg-brand-bg relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: -2, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden p-3 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 max-w-md mx-auto lg:max-w-full"
            >
              <img 
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700" 
                alt="Our organic farm fields" 
                className="w-full aspect-[4/5] object-cover rounded-xl"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-t from-brand-dark/40 to-transparent pointer-events-none rounded-xl"></div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-heading uppercase tracking-[0.2em] text-brand-primary font-bold text-sm mb-4"
            >
              OUR STORY
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-brand-dark mb-8 leading-tight"
            >
              Started by Friends.<br/>Grown with Purpose.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-4 text-lg text-brand-dark/80 font-sans"
            >
              <p>
                Pals Dragon Fruit Farm was founded by two childhood friends who wanted to prove that organic farming could be both profitable and sustainable.
              </p>
              <p>
                Nestled in Southern California, our 12-acre farm grows dragon fruit using regenerative practices — no synthetic pesticides, no shortcuts, no compromises.
              </p>
              <p>
                Every piece of fruit we ship is a direct reflection of what we believe: that food grown with integrity tastes better, and does better.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8 pt-8 border-t border-brand-dark/10 w-full"
            >
              <div className="font-display italic text-2xl text-brand-dark mb-2">Jake &amp; Marco</div>
              <div className="font-mono text-sm text-brand-dark/50 uppercase tracking-widest">Co-Founders</div>
            </motion.div>

            {/* Stats Row */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12 w-full grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { val: "12", label: "Acres Farmed" },
                { val: "3", label: "Organic Varieties" },
                { val: "6", label: "Years Growing" },
                { val: "2.4k+", label: "Customers" }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-display font-bold text-3xl text-brand-primary">{stat.val}</span>
                  <span className="font-mono text-xs text-brand-dark/70 font-bold">{stat.label}</span>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
