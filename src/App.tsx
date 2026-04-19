import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Products from './components/Products';
import HowItWorks from './components/HowItWorks';
import OurStory from './components/OurStory';
import Testimonials from './components/Testimonials';
import LeadMagnet from './components/LeadMagnet';
import UrgencyBlock from './components/UrgencyBlock';
import Community from './components/Community';
import Footer from './components/Footer';
import ExitIntentModal from './components/ExitIntentModal';
import StickyMobileCTA from './components/StickyMobileCTA';

export default function App() {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [hasShownExitIntent, setHasShownExitIntent] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShownExitIntent) {
        setShowExitIntent(true);
        setHasShownExitIntent(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShownExitIntent]);

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <HowItWorks />
        <OurStory />
        <Testimonials />
        <LeadMagnet />
        <UrgencyBlock />
        <Community />
      </main>
      <Footer />
      
      <StickyMobileCTA />
      <ExitIntentModal 
        isOpen={showExitIntent} 
        onClose={() => setShowExitIntent(false)} 
      />
    </div>
  );
}
