import { useApp } from '@/context/AppContext';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '@/data/products';

export function Products() {
  const { addToCart } = useApp();

  return (
    <section id="products" className="py-24 bg-brand-beige">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center mb-4">
            <TrendingUp className="w-5 h-5 text-brand-red" />
            <span className="text-brand-red font-medium uppercase tracking-wider text-sm">
              Most Loved
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-black mb-6">
            Trending Collections
          </h2>
          <p className="text-lg text-brand-black/60 font-sans max-w-2xl mx-auto">
            Discover our most sought-after furniture pieces, loved by thousands of happy homes across Bangladesh.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.slice(0, 6).map((product, index) => {
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-transparent hover:border-brand-red/40"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6 bg-brand-beige">
                    <img
                      src={product.img}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {product.tag && (
                      <div className="absolute top-4 left-4 z-20 bg-brand-red text-white text-xs font-extrabold uppercase tracking-wider px-4 py-2 rounded-full shadow-lg border-2 border-white drop-shadow-lg">
                        ⭐ {product.tag}
                      </div>
                    )}

                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 via-transparent" />
                  </div>
                </Link>

                <div className="flex flex-col flex-grow px-2 pb-2 justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                      </div>
                      <span className="text-sm font-medium text-brand-black">{product.rating}</span>
                      <span className="text-sm text-brand-black/50">
                        ({product.reviews})
                      </span>
                    </div>

                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-xl font-serif font-bold text-brand-black mb-0.5 group-hover:text-brand-red transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="mt-2 flex items-center">
                      <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide shadow-sm border text-gray-700/70 bg-gray-100/20 border-gray-200">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="text-xl font-bold text-brand-red">
                      {product.price}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          addToCart(product);
                        }}
                        className="p-2 rounded-full transition-all duration-200 bg-brand-beige text-brand-black hover:bg-brand-red hover:text-white"
                        title="Add to Cart"
                      >
                        <ShoppingBag size={20} />
                      </button>
                      <Link
                        to={`/product/${product.id}`}
                        className="text-sm font-medium text-brand-red hover:text-brand-red-dark transition-colors border-b border-transparent hover:border-brand-red-dark pb-0.5"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/collection"
            className="inline-flex items-center justify-center bg-brand-black hover:bg-brand-red text-white px-8 py-4 rounded-full font-medium transition-colors shadow-xl hover:shadow-2xl"
          >
            Shop All Products
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Products;