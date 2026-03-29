import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Timer, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function TopBanner() {
  const { isBannerVisible, setIsBannerVisible } = useApp();
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          clearInterval(timer); // End sale
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <AnimatePresence>
      {isBannerVisible && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-brand-red text-white py-1.5 overflow-hidden fixed top-0 left-0 w-full z-[70] shadow-sm transform-gpu"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '16px 16px' }}
        >
          <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-[11px] sm:text-[13px] font-bold tracking-tight">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-white/80 animate-pulse" />
              <span className="uppercase">Limited Offer: 25% Off Storewide!</span>
            </div>
            
            <div className="flex items-center gap-2.5 bg-white/10 px-3 py-0.5 rounded-full border border-white/5">
              <Timer size={13} className="text-white/70" />
              <div className="flex gap-1 items-baseline font-mono uppercase tracking-tighter">
                <span className="text-[10px] opacity-60 mr-0.5">Ends in</span>
                <span>{formatTime(timeLeft.hours)}</span>:
                <span>{formatTime(timeLeft.minutes)}</span>:
                <span>{formatTime(timeLeft.seconds)}</span>
              </div>
            </div>

            <button 
              onClick={() => setIsBannerVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Dismiss banner"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
