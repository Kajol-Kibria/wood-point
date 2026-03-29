import About from '../components/About';
import Features from '../components/Features';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-32">
       <div className="container mx-auto px-4 md:px-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-black mb-6"> Our Story</h1>
            <p className="text-xl text-brand-black/60 font-sans leading-relaxed">
              Learn about our journey, our heritage, and our commitment to bringing the finest craftsmanship into your home.
            </p>
          </motion.div>
       </div>
       <About />
       <Features />
    </div>
  );
}
