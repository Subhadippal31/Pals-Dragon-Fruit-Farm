import { motion } from 'motion/react';

export default function TrustBar() {
  const items = [
    "🌿 Certified USDA Organic",
    "🚫 Zero Pesticides",
    "🏡 Family-Owned Farm",
    "📦 Weekly Harvest Boxes",
    "❤️ 2,400+ Happy Customers",
    "🚚 Ships Nationwide"
  ];

  return (
    <div className="w-full bg-brand-primary text-brand-white py-4 overflow-hidden relative">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 px-6 font-mono font-bold text-sm tracking-wide"
        >
          {/* Duplicate items to create seamless infinite scroll */}
          {[...items, ...items, ...items].map((item, index) => (
            <span key={index} className="flex-shrink-0">
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
