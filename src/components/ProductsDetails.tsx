import { useApp } from '@/context/AppContext';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, ShoppingBag, Heart, Shield, Truck, RotateCcw } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '@/data/products';

export function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();

  const product = products.find(p => p.id === Number(productId));

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h2 className="text-2xl font-serif font-bold mb-4">Product Not Found</h2>
        <button 
          onClick={() => navigate('/')}
          className="text-brand-red hover:underline"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-24 animate-in fade-in duration-500">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-brand-black mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="aspect-square bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-sm"
          >
            <img 
              src={product.img} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-sm font-semibold text-brand-red uppercase tracking-wider mb-2">
              {product.category}
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-black mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1 text-amber-500">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <span className="text-gray-600 font-medium ml-1">{product.rating} ({product.reviews || 0} Reviews)</span>
              </div>
            </div>

            <div className="text-3xl font-bold text-brand-black mb-8">
              {product.price}
            </div>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description || "Crafted with precision and designed to bring warmth and elegance to your home. Our premium materials ensure long-lasting durability while maintaining a sophisticated aesthetic. A perfect blend of comfort and style for your contemporary living space."}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-4 mb-10">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-brand-black text-white py-4 rounded-full font-medium shadow-xl shadow-brand-black/20 hover:bg-brand-red hover:shadow-brand-red/20 transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <ShoppingBag size={20} />
                Add to Cart
              </button>
              <button className="p-4 border border-gray-200 rounded-full text-gray-500 hover:text-brand-red hover:border-brand-red transition-colors active:scale-95">
                <Heart size={24} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-100 pt-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-full text-brand-black">
                  <Shield size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-brand-black">15 Year Warranty</h4>
                  <p className="text-xs text-gray-500">On all structural parts</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-full text-brand-black">
                  <Truck size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-brand-black">Free Delivery</h4>
                  <p className="text-xs text-gray-500">Across Bangladesh</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-50 rounded-full text-brand-black">
                  <RotateCcw size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-brand-black">Easy Returns</h4>
                  <p className="text-xs text-gray-500">30 days return policy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}