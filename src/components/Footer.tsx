import { Facebook, Instagram, PhoneIcon, PinIcon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-bg pt-20 pb-10 border-t border-brand-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div>
            <div className="font-display font-bold text-2xl text-brand-white mb-4">
              🐉 Pals Dragon Fruit Farm
            </div>
            <p className="text-brand-bg/70 mb-6 font-sans">
              "Grown with love. Picked at peak."
            </p>
            <div className="flex gap-4 mb-8">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors">
                <Facebook size={20} />
              </a>
              {/* Using spans for TikTok/Pinterest since lucide might not have exact icons built-in in older versions */}
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors font-bold text-sm">
                TK
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-white/10 flex items-center justify-center hover:bg-brand-primary transition-colors font-bold text-sm">
                PT
              </a>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-green/50 text-brand-green rounded text-xs font-mono font-bold bg-brand-green/5">
               USDA ORGANIC
            </div>
          </div>

          {/* Shop Col */}
          <div>
            <h4 className="font-heading font-bold text-brand-white text-lg mb-6">Shop</h4>
            <ul className="space-y-4 text-brand-bg/70">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Red Dragon Fruit</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Yellow Dragon Fruit</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">White Dragon Fruit</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Build a Custom Box</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Gift Boxes</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors text-brand-secondary font-medium">Farm Subscriptions 🌱</a></li>
            </ul>
          </div>

          {/* Learn Col */}
          <div>
            <h4 className="font-heading font-bold text-brand-white text-lg mb-6">Learn</h4>
            <ul className="space-y-4 text-brand-bg/70">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">How We Grow</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Why Organic?</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Dragon Fruit Recipes</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Farm Blog</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Press & Media</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-heading font-bold text-brand-white text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-brand-bg/70">
              <li className="flex items-start gap-3">
                <PinIcon size={18} className="mt-1 flex-shrink-0" />
                <span>123 Sunny Farm Road<br/>Fallbrook, CA 92028</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono mt-1 w-[18px]">@</span>
                <a href="mailto:hello@palsdragonfruit.com" className="hover:text-brand-white transition-colors">hello@palsdragonfruit.com</a>
              </li>
              <li className="flex items-start gap-3">
                <PhoneIcon size={18} className="mt-1 flex-shrink-0" />
                <span>(555) 000-0000</span>
              </li>
              <li className="pt-4">
                <button className="text-brand-secondary font-bold hover:text-white transition-colors flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Chat with a Pal →
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Secure & Guarantee Row */}
        <div className="flex flex-col md:flex-row items-center justify-between py-8 border-t border-white/10 gap-6">
          <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-lg border border-white/10">
            <span className="text-xl">🛡️</span>
            <span className="font-mono font-bold text-sm text-brand-white">100% Freshness Guarantee or We Reship — Free</span>
          </div>
          <div className="flex gap-2 opacity-50 grayscale">
            {/* Payment icons placeholders */}
            <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[10px] text-brand-dark font-bold">VISA</div>
            <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[10px] text-brand-dark font-bold">MC</div>
            <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[10px] text-brand-dark font-bold">AMEX</div>
            <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[10px] text-brand-dark font-bold">PAYPAL</div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-brand-white/40 gap-4 text-center">
          <div>
            © 2026 Pals Dragon Fruit Farm. All rights reserved. | <a href="#" className="hover:text-white">Privacy Policy</a> | <a href="#" className="hover:text-white">Terms</a> | <a href="#" className="hover:text-white">Sitemap</a>
          </div>
          <div>
            Made with ❤️ and dragon fruit on our farm.
          </div>
        </div>
        
      </div>
    </footer>
  );
}
