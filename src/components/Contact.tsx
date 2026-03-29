import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-brand-beige relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative rounded-3xl overflow-hidden shadow-2xl h-[500px]"
          >
            {/* Embedded Google Map Placeholder - using an image or styled div for elegance */}
            <div className="absolute inset-0 bg-brand-black/5" />
            <img 
              src="https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&q=80&w=1200" 
              alt="Showroom Location" 
              className="w-full h-full object-cover grayscale opacity-80"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
              <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm ml-auto backdrop-blur-md bg-white/90">
                <h4 className="text-xl font-serif font-bold text-brand-black mb-4">Visit Our Showroom</h4>
                <div className="flex gap-4 items-start mb-4">
                  <MapPin className="w-5 h-5 text-brand-red flex-shrink-0 mt-1" />
                  <p className="text-sm text-brand-black/70 font-sans leading-relaxed">
                    23/E, 1st colony, Block-D,<br/>
                    Mirpur Mazar road, Mirpur,<br/>
                    Bangladesh, 1216
                  </p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-brand-red hover:text-brand-red-dark transition-colors inline-flex items-center gap-1"
                >
                  Get Directions →
                </a>
              </div>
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
              <span className="text-brand-red font-medium uppercase tracking-wider text-sm">Contact Us</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-8 leading-tight">
              Let's craft something <br/>
              <span className="italic font-light text-brand-wood-light">beautiful together.</span>
            </h2>
            
            <p className="text-lg text-brand-black/60 font-sans mb-12 max-w-lg">
              Whether you're looking for a specific piece or interested in custom furniture, our design consultants are ready to help.
            </p>

            <div className="space-y-8">
              <a href="tel:01780660259" className="group flex items-start gap-6 hover:bg-white p-4 -m-4 rounded-xl transition-colors">
                <div className="w-12 h-12 bg-brand-red/10 group-hover:bg-brand-red rounded-full flex items-center justify-center text-brand-red group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-black mb-1">Call or WhatsApp</h4>
                  <p className="text-brand-black/60 font-sans group-hover:text-brand-black transition-colors">01780-660259</p>
                </div>
              </a>

              <a href="mailto:woodpoints@gmail.com" className="group flex items-start gap-6 hover:bg-white p-4 -m-4 rounded-xl transition-colors">
                <div className="w-12 h-12 bg-brand-red/10 group-hover:bg-brand-red rounded-full flex items-center justify-center text-brand-red group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-black mb-1">Email Us</h4>
                  <p className="text-brand-black/60 font-sans group-hover:text-brand-black transition-colors">woodpoints@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-6 p-4 -m-4">
                <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-black mb-1">Opening Hours</h4>
                  <p className="text-brand-black/60 font-sans">Everyday: 10:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;