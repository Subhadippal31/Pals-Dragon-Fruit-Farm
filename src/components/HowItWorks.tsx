import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const steps = [
  {
    icon: "🌵",
    title: "Choose Your Box",
    desc: "Pick your variety, size, and frequency. Weekly, bi-weekly, or one-time."
  },
  {
    icon: "✂️",
    title: "We Harvest Fresh",
    desc: "We cut your fruit within 24–48 hours of your order. Peak ripeness guaranteed."
  },
  {
    icon: "📦",
    title: "Delivered to Your Door",
    desc: "Insulated packaging. Ships nationwide. Arrives ready to eat."
  }
];

const faqs = [
  { q: "How long does dragon fruit last after delivery?", a: "When properly stored in the refrigerator, our organic dragon fruit stays fresh for 10-14 days. We recommend keeping it in the crisper drawer!" },
  { q: "Do you ship outside the US?", a: "Currently, we only ship within the contiguous United States to ensure our fruit arrives fresh within our 48-hour transit window." },
  { q: "Can I pause or cancel my subscription?", a: "Absolutely. You can pause, skip a week, or cancel your subscription at any time through your account dashboard. No commitments, ever." },
  { q: "What makes your farm organic-certified?", a: "We undergo strict annual USDA inspections, use zero synthetic pesticides or fertilizers, and utilize regenerative farming practices like cover cropping and natural composting to build healthy soil." }
];

export default function HowItWorks() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="py-24 bg-brand-light-pink relative overflow-hidden z-10">
      <div className="absolute top-0 right-0 w-full h-[200px] bg-gradient-to-b from-brand-white to-transparent -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-brand-dark mb-4">Farm to Your Door in 3 Simple Steps</h2>
          <p className="text-xl text-brand-dark/70 font-sans">No farmers market trips needed.</p>
        </motion.div>

        <div className="relative mb-20">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] border-t-2 border-dashed border-brand-primary/30 -z-10"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-brand-white p-8 rounded-[2rem] text-center shadow-sm relative group"
              >
                <div className="w-24 h-24 mx-auto bg-brand-bg rounded-full flex items-center justify-center text-4xl mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-brand-primary text-brand-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {idx + 1}
                </div>
                <h3 className="font-heading font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-brand-dark/70">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-brand-white rounded-3xl p-6 md:p-10 shadow-sm"
        >
          <h3 className="font-heading font-bold text-2xl mb-8 text-center">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-100 rounded-2xl overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left px-6 py-4 flex justify-between items-center bg-brand-white hover:bg-brand-bg/50 transition-colors"
                >
                  <span className="font-medium pr-4">{faq.q}</span>
                  <ChevronDown className={`transform transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 text-brand-dark/70">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
