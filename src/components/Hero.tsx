import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative pt-24 pb-12 lg:pt-0 lg:pb-8 flex items-center justify-center overflow-hidden bg-brand-beige">
      {/* Background with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-beige/50 to-brand-beige pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full min-h-[calc(100vh-6rem)]">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl mx-auto lg:mx-0 pt-8 lg:pt-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-red/10 text-brand-red mb-8 border border-brand-red/20">
            <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
            <span className="text-sm font-medium tracking-wide uppercase">New Arrivals 2026</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-brand-black leading-[1.1] mb-6">
            Crafted for <br />
            <span className="italic font-light text-brand-wood-light">Beautiful</span> Living
          </h1>

          <p className="text-lg md:text-xl text-brand-black/70 mb-10 max-w-lg font-sans leading-relaxed">
            Premium Bangladeshi craftsmanship meets modern luxury. Discover elegant, durable natural wood furniture designed to elevate your home.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Link
              to="/#products"
              className="group flex items-center gap-3 bg-brand-black hover:bg-brand-red text-white px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a
              href="https://wa.me/01780660259"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 text-brand-black hover:text-brand-red transition-colors px-4 py-4 font-medium"
            >
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:shadow-md transition-shadow text-brand-red">
                <Play className="w-4 h-4 ml-1" />
              </div>
              <span>Visit Showroom</span>
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="relative h-[60vh] lg:h-[85vh] w-full rounded-2xl lg:rounded-l-3xl overflow-hidden shadow-2xl mt-6"
        >
          <div className="absolute inset-0 bg-brand-black/10 z-10 pointer-events-none" />
          <img
            src="/images/hero.jpg"
            alt="Sophisticated modern living room with natural wood furniture"
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-[20s] ease-linear"
          />
          
          {/* Floating Badge */}
          <div className="absolute bottom-8 left-8 z-20 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white/20 hidden md:block">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-brand-black">Premium Quality</p>
                <p className="text-xs text-brand-black/60 font-sans">100% Solid Wood</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;