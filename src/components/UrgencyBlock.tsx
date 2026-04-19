import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function UrgencyBlock() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Target next Sunday at 8 AM
    const getNextSunday = () => {
      const now = new Date();
      const nextSunday = new Date();
      nextSunday.setDate(now.getDate() + ((7 - now.getDay()) % 7));
      if (now.getDay() === 0 && now.getHours() >= 8) {
        nextSunday.setDate(nextSunday.getDate() + 7);
      }
      nextSunday.setHours(8, 0, 0, 0);
      return nextSunday;
    };

    const targetDate = getNextSunday();

    const updateTimer = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatUnit = (value: number) => value.toString().padStart(2, '0');

  return (
    <section className="py-20 bg-brand-dark text-brand-white border-b-8 border-brand-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Countdown */}
        <div className="flex items-center gap-3 md:gap-6 font-mono font-bold text-3xl md:text-5xl text-brand-secondary mb-10 bg-brand-white/5 p-4 rounded-xl border border-brand-white/10">
          <div className="flex flex-col items-center">
            <span>{formatUnit(timeLeft.days)}</span>
            <span className="text-xs text-center text-white/50 tracking-widest mt-1">DAYS</span>
          </div>
          <span className="text-white/20 pb-4">:</span>
          <div className="flex flex-col items-center">
            <span>{formatUnit(timeLeft.hours)}</span>
            <span className="text-xs text-center text-white/50 tracking-widest mt-1">HRS</span>
          </div>
          <span className="text-white/20 pb-4">:</span>
          <div className="flex flex-col items-center">
            <span>{formatUnit(timeLeft.minutes)}</span>
            <span className="text-xs text-center text-white/50 tracking-widest mt-1">MINS</span>
          </div>
          <span className="text-white/20 pb-4">:</span>
          <div className="flex flex-col items-center text-brand-primary">
            <span>{formatUnit(timeLeft.seconds)}</span>
            <span className="text-xs text-center text-white/50 tracking-widest mt-1">SECS</span>
          </div>
        </div>

        <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">Next Harvest Ships Sunday.</h2>
        <p className="text-xl text-white/80 font-sans mb-12">Order by Friday to guarantee your spot in this week's batch.</p>

        {/* Progress bar */}
        <div className="w-full max-w-lg mb-10">
          <div className="flex justify-between text-sm font-mono mb-2 font-bold">
            <span className="text-brand-secondary">🔥 73% already claimed</span>
            <span className="text-white/50">Capacity</span>
          </div>
          <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '73%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-brand-secondary to-brand-primary rounded-full"
            ></motion.div>
          </div>
        </div>

        <a href="#products" className="px-10 py-5 bg-brand-secondary text-brand-dark font-bold text-xl rounded-full hover:bg-white active:scale-95 transition-all shadow-[0_0_20px_rgba(255,209,102,0.3)] flex items-center gap-3">
          Order Before Friday <ArrowRight size={24} />
        </a>

      </div>
    </section>
  );
}
