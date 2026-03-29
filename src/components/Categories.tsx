import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const categories = [
  { name: 'Living Room', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800', description: 'Sofas, TV Units & more' },
  { name: 'Bedroom', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800', description: 'Beds, Wardrobes & more' },
  { name: 'Dining', image: 'https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&q=80&w=800', description: 'Dining Tables & Chairs' },
  { name: 'Workspace', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800', description: 'Desks & Office Chairs' },
  { name: 'Outdoor', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800', description: 'All-weather Furniture' },
  { name: 'Decor', image: 'https://images.unsplash.com/photo-1513519107127-1bed33748e4c?auto=format&fit=crop&q=80&w=800', description: 'Rugs & Home Decor' }
];

const Categories = () => {
  const navigate = useNavigate();

  return (
    <section id="collection" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-brand-black/60 font-sans">
              Explore our curated collections of premium furniture designed for modern Bangladeshi homes.
            </p>
          </div>
          <button
            onClick={() => navigate('/collection')}
            className="inline-flex items-center text-brand-red font-medium hover:text-brand-red-dark transition-colors border-b-2 border-brand-red pb-1 w-fit"
          >
            View All Categories
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              onClick={() => navigate(`/collection?category=${category.name}`)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-brand-beige shadow-sm hover:shadow-xl transition-shadow duration-300 ${
                index === 0 ? 'col-span-2 row-span-2 lg:col-span-2 lg:row-span-2 h-[400px] lg:h-[600px]' : 'h-[200px] md:h-[280px]'
              }`}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                <div>
                  <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-2">
                    {category.name}
                  </h3>
                  <div className="flex flex-col">
                    <p className="text-sm text-white/60 mb-4 line-clamp-1">{category.description}</p>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-red opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      Explore Collection →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;