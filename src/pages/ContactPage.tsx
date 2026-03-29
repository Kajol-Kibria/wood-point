import Contact from '../components/Contact';
import { motion } from 'framer-motion';

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-32">
       <div className="container mx-auto px-4 md:px-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-black mb-6">Contact Us</h1>
            <p className="text-xl text-brand-black/60 font-sans leading-relaxed">
              Have questions? We're here to help. Reach out to us via phone, email, or visit our showroom in Dhaka.
            </p>
          </motion.div>
       </div>
       <Contact />
    </div>
  );
}
