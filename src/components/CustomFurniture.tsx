import { motion } from 'framer-motion';
import { Ruler, Hammer, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomFurniture = () => {
  return (
    <section id="custom" className="py-24 bg-brand-black text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="/images/craftsmanship.jpg"
                alt="Master carpenter working on custom wood furniture"
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
            
            {/* Overlay Badge */}
            <div className="absolute -bottom-8 -right-8 lg:bottom-12 lg:-right-12 bg-white text-brand-black p-8 rounded-2xl shadow-2xl max-w-xs">
              <div className="text-4xl font-serif font-bold text-brand-red mb-2">100%</div>
              <p className="text-sm font-bold uppercase tracking-wider mb-1">Bespoke Design</p>
              <p className="text-sm text-brand-black/60 font-sans">Tailored specifically to your unique space and style requirements.</p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="lg:pl-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Made to Order,<br />
              <span className="italic font-light text-brand-wood-light">Just for You</span>
            </h2>
            
            <p className="text-lg text-white/70 font-sans mb-12 max-w-xl leading-relaxed">
              Can't find exactly what you're looking for? Our master craftsmen at Wood Point specialize in bringing your unique visions to life using premium, sustainably sourced Bangladeshi timber.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-brand-red">
                  <Ruler className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-serif">Perfect Fit</h3>
                  <p className="text-white/60 font-sans">We measure your space to ensure your custom piece fits perfectly into your home layout.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-brand-red">
                  <Hammer className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-serif">Artisan Craftsmanship</h3>
                  <p className="text-white/60 font-sans">Built by experienced artisans using traditional techniques combined with modern precision.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-brand-red">
                  <Leaf className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-serif">Premium Materials</h3>
                  <p className="text-white/60 font-sans">Select from a range of high-quality woods, fabrics, and finishes to match your exact taste.</p>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-brand-red hover:bg-white hover:text-brand-black text-white px-8 py-4 rounded-full font-medium transition-colors duration-300"
            >
              <span>Consult With Our Designers</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomFurniture;