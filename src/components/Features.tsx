import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Clock, Gem } from 'lucide-react';

const features = [
  {
    icon: <Gem className="w-8 h-8" />,
    title: 'Unmatched Craftsmanship',
    description: 'Every piece is meticulously handcrafted by skilled artisans dedicated to perfection.'
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Durable Materials',
    description: 'We source only the finest, sustainable solid woods and premium fabrics for lasting quality.'
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Timeless Elegant Design',
    description: 'Blending contemporary aesthetics with classic comfort to create heirlooms for your home.'
  },
  {
    icon: <Truck className="w-8 h-8" />,
    title: 'Nationwide Delivery',
    description: 'Safe, reliable, and prompt delivery of your furniture anywhere across Bangladesh.'
  }
];

const Features = () => {
  return (
    <section className="py-24 bg-brand-beige">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
            Why Choose Wood Point
          </h2>
          <p className="text-lg text-brand-black/60 font-sans">
            We don't just build furniture; we craft experiences that last a lifetime. Discover the difference of premium Bangladeshi craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center text-brand-red mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-black mb-4">
                {feature.title}
              </h3>
              <p className="text-brand-black/60 font-sans leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;