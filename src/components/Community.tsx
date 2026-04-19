import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=300",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
  "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=300",
  "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=300",
  "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=300",
  "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=300",
  "https://images.unsplash.com/photo-1593279549285-9c18c0d8b7c6?w=300"
];

export default function Community() {
  return (
    <section id="community" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="font-heading font-bold text-4xl md:text-5xl text-brand-dark mb-4">The Pals Community 🐉</h2>
        <p className="text-xl text-brand-dark/70 font-sans">Tag us @PalsDragonFruit and join the feed.</p>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 max-w-screen-2xl mx-auto">
        {/* Simple grid mimicking masonry layout */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {images.map((src, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ delay: (i % 4) * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-gray-100"
            >
              <img 
                src={src} 
                alt="Community post" 
                loading="lazy" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                <Heart className="w-8 h-8 fill-brand-primary text-brand-primary mb-3 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300" />
                <span className="font-heading font-bold translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">@PalsDragonFruit</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center mt-12">
        <button className="px-8 py-4 border-2 border-brand-dark text-brand-dark font-bold rounded-full hover:bg-brand-dark hover:text-brand-white transition-colors">
          Follow us on Instagram → 
        </button>
      </div>
    </section>
  );
}
