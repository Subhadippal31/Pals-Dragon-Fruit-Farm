import { motion } from 'motion/react';
import { ArrowRight, Box } from 'lucide-react';

const products = [
  {
    id: 1,
    title: "Red Dragon Fruit",
    subtitle: "Hylocereus undatus",
    description: "Sweet, mildly earthy flavor. Vibrant magenta flesh packed with antioxidants and vitamin C. Our most popular variety.",
    image: "https://images.unsplash.com/photo-1536823459-ae50bc09e1c3?w=500",
    tags: ["Bestseller", "High Antioxidants"],
    price: "From $12 / lb",
    alert: null
  },
  {
    id: 2,
    title: "Yellow Dragon Fruit",
    subtitle: "Selenicereus megalanthus",
    description: "Sweeter and more aromatic than red varieties. Smaller size, white flesh, zero color on your hands. A farm favorite.",
    image: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=500",
    tags: ["Sweetest", "Rare Find"],
    price: "From $16 / lb",
    alert: "🔥 Low Stock"
  },
  {
    id: 3,
    title: "White Dragon Fruit",
    subtitle: "Hylocereus undatus (white)",
    description: "Mild, slightly sweet flavor. Perfect for smoothies, bowls, and first-timers. High in fiber and magnesium.",
    image: "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=500",
    tags: ["Great for Smoothies", "Beginner Friendly"],
    price: "From $10 / lb",
    alert: null
  }
];

export default function Products() {
  return (
    <section id="products" className="py-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-brand-dark mb-4">Our Dragon Fruit Varieties</h2>
          <p className="text-xl text-brand-dark/70 font-sans max-w-2xl mx-auto">Not all dragon fruit is created equal. We grow three.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="group bg-brand-white rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:-translate-y-2 hover:shadow-[0_12px_30px_rgba(232,24,93,0.15)] transition-all duration-300 border border-gray-100 flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                {product.alert && (
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {product.alert}
                  </div>
                )}
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono font-bold bg-brand-bg px-3 py-1 rounded-full text-brand-dark/80">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-heading font-bold text-2xl text-brand-dark mb-1">{product.title}</h3>
                <p className="text-sm font-mono text-brand-dark/50 mb-4">{product.subtitle}</p>
                <p className="text-brand-dark/80 mb-8 flex-grow">{product.description}</p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                  <span className="font-mono font-bold text-lg">{product.price}</span>
                  <button className="flex items-center gap-2 text-brand-primary font-bold hover:text-rose-700 transition-colors group/btn">
                    Add to Box <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-brand-bg p-6 rounded-2xl md:rounded-full px-8 border border-brand-secondary/30">
            <span className="text-lg font-medium">Want all three? 🎁</span>
            <button className="flex items-center gap-2 bg-brand-secondary text-brand-dark font-bold px-6 py-3 rounded-full hover:bg-yellow-400 active:scale-95 transition-all shadow-md">
              <Box size={20} /> Build a Custom Box
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
