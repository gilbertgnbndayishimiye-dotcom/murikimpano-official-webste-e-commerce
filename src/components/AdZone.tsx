import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface AdZoneProps {
  position: 'top' | 'hero-bottom' | 'sidebar' | 'footer' | 'product-page';
  className?: string;
}

export const AdZone: React.FC<AdZoneProps> = ({ position, className }) => {
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isVisible) return null;

  const getAdContent = () => {
    switch (position) {
      case 'top':
        return (
          <div className="bg-linear-to-r from-primary-dark to-primary-accent text-white py-2 px-4 relative">
            <div className="max-w-7xl mx-auto flex justify-center items-center gap-4 text-sm font-bold">
              <span>🚀 Special Offer: 50% OFF on all Digital Services this week!</span>
              <button className="bg-white text-primary-main px-4 py-1 rounded-full text-xs hover:bg-gray-100 transition-colors">Claim Now</button>
            </div>
            <button onClick={() => setIsVisible(false)} className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70">
              <X size={16} />
            </button>
          </div>
        );
      case 'sidebar':
        return (
          <div className="bg-zinc-100 dark:bg-zinc-800 rounded-xl p-4 border dark:border-zinc-700">
            <div className="text-[10px] text-gray-400 uppercase font-bold mb-2 tracking-widest">Advertisement</div>
            <img src="https://picsum.photos/seed/ad1/300/400" alt="Ad" className="w-full rounded-lg mb-4" referrerPolicy="no-referrer" />
            <h4 className="font-bold text-sm mb-1">Premium Web Hosting</h4>
            <p className="text-xs text-gray-500 mb-3">Starting from $2.99/mo. Fast & Secure.</p>
            <button className="w-full bg-primary-main text-white py-2 rounded-lg text-xs font-bold">Learn More</button>
          </div>
        );
      default:
        return (
          <div className={`bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border dark:border-zinc-800 shadow-sm ${className}`}>
            <div className="relative">
              <img src="https://picsum.photos/seed/ad-wide/1200/200" alt="Wide Ad" className="w-full h-32 object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-8">
                <div className="text-center">
                  <h3 className="text-white text-2xl font-bold mb-2">Grow Your Business Worldwide</h3>
                  <button className="btn-primary">Get Started</button>
                </div>
              </div>
              <div className="absolute top-2 right-2 bg-black/20 text-white text-[8px] px-1 rounded">AD</div>
            </div>
          </div>
        );
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={className}
    >
      {getAdContent()}
    </motion.div>
  );
};
