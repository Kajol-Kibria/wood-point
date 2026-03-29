import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, SlidersHorizontal, ChevronDown, Star, ShoppingBag, X } from 'lucide-react';
import { products } from '@/data/products';
import { useApp } from '@/context/AppContext';
import { Link, useSearchParams } from 'react-router-dom';

const categories = ['All', 'Living Room', 'Bedroom', 'Dining', 'Workspace', 'Outdoor', 'Decor'];

export default function CollectionPage() {
  const { addToCart } = useApp();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(200000);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Set initial category from URL
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && categories.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
      setIsFilterOpen(true);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.priceValue <= priceRange;
      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortBy === 'price-low') result.sort((a, b) => a.priceValue - b.priceValue);
    if (sortBy === 'price-high') result.sort((a, b) => b.priceValue - a.priceValue);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, selectedCategory, priceRange, sortBy]);

  return (
    <div className="pt-24 md:pt-32 pb-24 bg-brand-beige min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-brand-black mb-4">Our Collection</h1>
          <p className="text-lg text-brand-black/60 max-w-2xl font-sans">
            Explore our curated selection of premium Bangladeshi furniture, where traditional craftsmanship meets modern elegance.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 items-start lg:items-center justify-between">
          <div className="relative w-full lg:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-red transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-transparent focus:border-brand-red/20 focus:ring-4 focus:ring-brand-red/5 transition-all outline-none shadow-sm"
            />
          </div>

          <div className="flex items-center gap-4 w-full lg:w-auto">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-medium transition-all shadow-sm ${isFilterOpen ? 'bg-brand-red text-white' : 'bg-white text-brand-black hover:bg-gray-50'}`}
            >
              <SlidersHorizontal size={20} />
              <span>Filters</span>
            </button>

            <div className="relative flex-grow lg:flex-grow-0">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full lg:w-48 px-6 py-4 rounded-2xl bg-white text-brand-black font-medium border border-transparent focus:border-brand-red/20 outline-none shadow-sm appearance-none cursor-pointer"
              >
                <option value="newest">Sort: Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" size={18} />
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-brand-red/5">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {/* Categories */}
                  <div>
                    <h3 className="text-lg font-serif font-bold mb-6 flex items-center gap-2">
                       <Filter size={18} className="text-brand-red" />
                       Category
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-lg font-serif font-bold flex items-center gap-2">
                        Price Range
                      </h3>
                      <span className="text-brand-red font-bold">Up to ৳ {priceRange.toLocaleString()}</span>
                    </div>
                    <input 
                      type="range" 
                      min="5000" 
                      max="200000" 
                      step="5000"
                      value={priceRange}
                      onChange={(e) => setPriceRange(Number(e.target.value))}
                      className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-red"
                    />
                    <div className="flex justify-between mt-4 text-xs text-gray-400 font-medium">
                       <span>৳ ৫,০০০</span>
                       <span>৳ ২,০০,০০০</span>
                    </div>
                  </div>

                  {/* Quick Filters */}
                  <div className="flex flex-col justify-end">
                     <button 
                        onClick={() => {
                           setSelectedCategory('All');
                           setPriceRange(200000);
                           setSearch('');
                        }}
                        className="flex items-center justify-center gap-2 text-gray-400 hover:text-brand-red transition-colors font-medium p-2"
                     >
                        <X size={16} />
                        Reset All Filters
                     </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Info */}
        <div className="mb-8 flex items-center justify-between">
           <p className="text-sm font-medium text-gray-500">
             Showing <span className="text-brand-black">{filteredProducts.length}</span> results
           </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product, index) => {
              return (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="group bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-transparent hover:border-brand-red/40"
                >
                  <Link to={`/product/${product.id}`} className="block">
                    <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 bg-brand-beige">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      {product.tag && (
                        <div className="absolute top-4 left-4 z-20 bg-brand-red text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg border-2 border-white">
                          {product.tag}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </Link>

                  <div className="flex flex-col flex-grow px-2 pb-2 justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center text-amber-500">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="text-xs font-bold ml-1 text-brand-black">{product.rating}</span>
                        </div>
                        <span className="text-xs text-gray-400 font-medium">({product.reviews})</span>
                      </div>

                      <Link to={`/product/${product.id}`}>
                        <h3 className="text-xl font-serif font-bold text-brand-black mb-1 group-hover:text-brand-red transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>

                      <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-gray-50 text-gray-500 border border-gray-100 mb-4">
                        {product.category}
                      </span>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
                      <span className="text-xl font-bold text-brand-red font-serif">
                        {product.price}
                      </span>
                      <button
                        onClick={() => addToCart(product)}
                        className="p-3 rounded-full transition-all duration-300 transform active:scale-95 bg-brand-black text-white hover:bg-brand-red shadow-lg shadow-black/10"
                      >
                        <ShoppingBag size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-48"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
              <Search size={40} />
            </div>
            <h2 className="text-2xl font-serif font-bold text-brand-black mb-2">No products found</h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
            <button 
              onClick={() => {
                setSelectedCategory('All');
                setPriceRange(200000);
                setSearch('');
              }}
              className="text-brand-red font-bold hover:underline"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
