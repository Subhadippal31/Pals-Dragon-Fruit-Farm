import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "I had no idea dragon fruit could taste like THIS. The yellow variety blew my mind. Fresh, sweet, and delivered perfectly packed.",
    name: "Sarah M.",
    city: "Los Angeles CA"
  },
  {
    quote: "We've ordered from Pals three times now. Our kids ask for it every week. The farm box is the best subscription we have.",
    name: "The Reyes Family",
    city: "Austin TX"
  },
  {
    quote: "As a nutritionist I recommend Pals to all my clients. Certified organic, shipped fresh, and the owners are genuinely passionate people.",
    name: "Dr. Priya K.",
    city: "New York NY"
  },
  {
    quote: "Bought a gift box for my mom and she called me immediately. Said it was the best fruit gift she'd ever received. I'm a customer for life.",
    name: "Tom B.",
    city: "Portland OR"
  },
  {
    quote: "The packaging is thoughtful, the fruit is incredible, and the customer service is top-tier. Small farm, big heart.",
    name: "Aaliya S.",
    city: "Miami FL"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-brand-dark">What Our Pals Are Saying</h2>
      </div>

      <div className="w-full flex overflow-x-auto snap-x snap-mandatory pb-8 hide-scrollbar px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto gap-6">
        {testimonials.map((t, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1 }}
            className="flex-shrink-0 w-[85vw] sm:w-[350px] bg-brand-bg rounded-3xl p-8 snap-center shadow-sm relative isolate"
          >
            <Quote className="absolute top-6 left-6 text-brand-primary/10 w-16 h-16 -z-10" />
            <div className="flex gap-1 mb-4 text-brand-secondary text-lg">
              ★★★★★
            </div>
            <p className="font-sans text-brand-dark/90 leading-relaxed mb-6 font-medium">"{t.quote}"</p>
            <div className="mt-auto">
              <p className="font-mono font-bold text-brand-dark text-sm">{t.name}</p>
              <p className="font-mono text-xs text-brand-dark/50">{t.city}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-3 bg-white px-4 py-2 border border-gray-100 rounded-full shadow-sm">
          <span className="font-bold text-brand-dark">4.9/5</span>
          <span className="text-brand-dark/50 text-sm">· 312 Google Reviews</span>
        </div>
      </div>
    </section>
  );
}
