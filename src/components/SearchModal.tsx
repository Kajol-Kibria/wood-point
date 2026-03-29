import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp, ArrowRight, ShoppingBag, Star } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { products } from '@/data/products';
import { useNavigate } from 'react-router-dom';

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [setIsSearchOpen]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.category.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 6);
  }, [query]);

  const featuredProducts = products.filter(p => p.tag === 'Best Seller' || p.tag === 'Premium').slice(0, 3);
  const trendingCategories = ['Living Room', 'Bedroom', 'Dining', 'Workspace'];

  const handleResultClick = (id: number) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/product/${id}`);
  };

  const handleCategoryClick = (category: string) => {
    setIsSearchOpen(false);
    setQuery('');
    navigate(`/collection?category=${category}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex flex-col bg-white"
        >
          {/* Header */}
          <div className="border-b border-gray-100">
            <div className="container mx-auto px-4 md:px-8 py-6 flex items-center gap-4">
              <div className="relative flex-grow group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-red transition-colors" size={24} />
                <input
                  autoFocus
                  type="text"
                  placeholder="What are you looking for?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full bg-gray-50 border-none rounded-2xl py-5 pl-14 pr-6 text-xl focus:ring-2 focus:ring-brand-red/10 outline-none transition-all"
                />
              </div>
              <button 
                onClick={() => setIsSearchOpen(false)}
                className="p-4 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close search"
              >
                <X size={28} />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-grow overflow-y-auto bg-gray-50/30">
            <div className="container mx-auto px-4 md:px-8 py-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Search Results or Suggestions */}
                <div className="lg:col-span-8">
                  {results.length > 0 ? (
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-2">
                        Search Results ({results.length})
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {results.map((product) => (
                          <div 
                            key={product.id}
                            onClick={() => handleResultClick(product.id)}
                            className="flex gap-4 p-4 bg-white rounded-3xl hover:shadow-xl transition-all cursor-pointer group border border-transparent hover:border-brand-red/10"
                          >
                            <div className="w-20 h-20 bg-brand-beige rounded-2xl overflow-hidden flex-shrink-0">
                              <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            </div>
                            <div className="flex flex-col justify-center min-w-0">
                              <h4 className="font-serif font-bold text-brand-black group-hover:text-brand-red transition-colors truncate">{product.name}</h4>
                              <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                              <span className="text-brand-red font-bold font-serif">{product.price}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      <button 
                        onClick={() => {
                          setIsSearchOpen(false);
                          navigate(`/collection?search=${query}`);
                        }}
                        className="mt-8 flex items-center gap-2 text-brand-red font-bold hover:underline"
                      >
                        View all results <ArrowRight size={18} />
                      </button>
                    </div>
                  ) : query.trim() ? (
                    <div className="h-64 flex flex-col items-center justify-center text-center">
                      <div className="p-6 bg-white rounded-full mb-6 text-gray-300">
                        <Search size={48} />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-brand-black mb-2">No results for "{query}"</h3>
                      <p className="text-gray-500">Try searching for something else like "Sofa" or "Beds".</p>
                    </div>
                  ) : (
                    <div className="space-y-12">
                      {/* Trending Categories */}
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                          <TrendingUp size={16} /> Trending Categories
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {trendingCategories.map(cat => (
                            <button
                              key={cat}
                              onClick={() => handleCategoryClick(cat)}
                              className="px-6 py-3 bg-white hover:bg-brand-red hover:text-white rounded-full font-medium transition-all shadow-sm active:scale-95"
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Featured Products */}
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-8 flex items-center gap-2">
                          <ShoppingBag size={16} /> Featured Collection
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {featuredProducts.map((product) => (
                            <div 
                              key={product.id}
                              onClick={() => handleResultClick(product.id)}
                              className="bg-white p-4 rounded-3xl hover:shadow-xl transition-all cursor-pointer group text-center"
                            >
                              <div className="aspect-square bg-brand-beige rounded-2xl overflow-hidden mb-4 relative">
                                <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-amber-500 font-bold text-xs flex items-center gap-1 shadow-sm">
                                  <Star size={10} fill="currentColor" /> {product.rating}
                                </div>
                              </div>
                              <h4 className="font-serif font-bold text-brand-black line-clamp-1 group-hover:text-brand-red transition-colors">{product.name}</h4>
                              <p className="text-brand-red font-bold font-serif mt-1">{product.price}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Sidebar Info/Promos */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="bg-brand-black text-white p-8 rounded-[40px] relative overflow-hidden group">
                     <div className="relative z-10">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 mb-2 block">Premium Finds</span>
                        <h3 className="text-2xl font-serif font-bold mb-4 leading-tight">Can't find what you're looking for?</h3>
                        <p className="text-white/60 text-sm mb-6 leading-relaxed">Our designers can help you create custom furniture tailored to your specific needs.</p>
                        <button 
                          onClick={() => { setIsSearchOpen(false); navigate('/contact'); }}
                          className="bg-brand-red text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-red-dark transition-colors shadow-lg shadow-brand-red/20"
                        >
                          Request Custom Design
                        </button>
                     </div>
                     <Search className="absolute -bottom-8 -right-8 text-white/5 w-40 h-40 group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-700" />
                  </div>

                  <div className="p-8 rounded-[40px] border-2 border-dashed border-gray-200 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-brand-beige rounded-full flex items-center justify-center text-brand-red mb-4">
                      <Star size={32} />
                    </div>
                    <h4 className="font-serif font-bold text-brand-black mb-2">New Arrivals</h4>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">Be the first to see our latest collections of sustainable wood furniture.</p>
                    <button 
                      onClick={() => { setIsSearchOpen(false); navigate('/collection?sortBy=newest'); }}
                      className="text-brand-red font-bold hover:underline flex items-center gap-2"
                    >
                      Shop Newest <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
