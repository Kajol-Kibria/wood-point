import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative"
          >
            <div className="grid grid-cols-2 gap-4 h-[600px]">
              <div className="space-y-4 pt-12">
                <div className="h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800" alt="Detail 1" className="w-full h-full object-cover" />
                </div>
                <div className="h-48 rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1599427303058-f04cb2bbf4ba?auto=format&fit=crop&q=80&w=800" alt="Detail 2" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4">
                <div className="h-48 rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" alt="Detail 3" className="w-full h-full object-cover" />
                </div>
                <div className="h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&q=80&w=800" alt="Detail 4" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
            
            {/* Overlay Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-6 rounded-full shadow-2xl w-40 h-40 flex flex-col items-center justify-center text-center border-4 border-brand-red/20">
              <span className="text-4xl font-serif font-bold text-brand-red">15+</span>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-black mt-2">Years of<br/>Heritage</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-8 h-px bg-brand-red"></span>
              <span className="text-brand-red font-medium uppercase tracking-wider text-sm">Our Heritage</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-black mb-8 leading-tight">
              Rooted in tradition, <br/>
              <span className="italic font-light text-brand-wood-light">designed for tomorrow.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-brand-black/70 font-sans leading-relaxed">
              <p>
                Founded in the heart of Dhaka, Wood Point began with a simple mission: to preserve the rich heritage of Bangladeshi woodworking while infusing it with contemporary elegance.
              </p>
              <p>
                We believe that furniture is more than just functional pieces—it is an expression of your unique style and personality. Every sofa, bed, and dining table we create is a testament to our dedication to craftsmanship, comfort, and sustainable practices.
              </p>
              <p>
                From selecting the finest solid woods to the final hand-polished finish, our artisans pour their passion into creating heirlooms that will be cherished by your family for generations. Welcome to Wood Point, where craftsmanship meets comfort.
              </p>
            </div>

            <div className="mt-12 flex items-center gap-8 border-t border-brand-black/10 pt-8">
              <div>
                <h4 className="text-3xl font-serif font-bold text-brand-red mb-1">5k+</h4>
                <p className="text-sm font-medium text-brand-black/60 uppercase tracking-wider">Happy Homes</p>
              </div>
              <div className="w-px h-12 bg-brand-black/10"></div>
              <div>
                <h4 className="text-3xl font-serif font-bold text-brand-red mb-1">200+</h4>
                <p className="text-sm font-medium text-brand-black/60 uppercase tracking-wider">Unique Designs</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;