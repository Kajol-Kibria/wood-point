import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Fullscreen } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, cart, cartCount, cartTotal, removeFromCart, updateQuantity } = useApp();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-brand-red w-6 h-6" />
                <div>
                  <h2 className="text-xl font-serif font-bold text-brand-black">Your Cart</h2>
                  <p className="text-sm text-gray-500 font-medium">{cartCount} items selected</p>
                </div>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-3 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-200">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-brand-beige rounded-full flex items-center justify-center mb-6 text-brand-red">
                    <ShoppingBag size={40} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-brand-black mb-2">Cart is empty</h3>
                  <p className="text-gray-500 mb-8 max-w-[200px]">Add some beautiful pieces to your home to get started.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-brand-black text-white px-8 py-3 rounded-full font-medium hover:bg-brand-red transition-all"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map((item) => (
                    <motion.div 
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-4 group"
                    >
                      <div className="flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden bg-brand-beige border border-gray-100">
                        <img 
                          src={item.product.img} 
                          alt={item.product.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-serif font-bold text-brand-black truncate hover:text-brand-red transition-colors cursor-pointer">
                            {item.product.name}
                          </h4>
                          <button 
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-gray-400 hover:text-brand-red transition-colors p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">{item.product.category}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center bg-gray-50 rounded-full p-1 border border-gray-200">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm hover:text-brand-red transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-brand-black">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full bg-white shadow-sm hover:text-brand-red transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <span className="font-bold text-brand-red">
                            ৳ {(item.product.priceValue * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 bg-gray-50 border-t border-gray-100 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span>৳ {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                    <span className="text-lg font-serif font-bold text-brand-black">Grand Total</span>
                    <span className="text-2xl font-serif font-bold text-brand-red">৳ {cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <button 
                    className="w-full bg-brand-black hover:bg-brand-red text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] shadow-xl hover:shadow-2xl shadow-black/10 group"
                    onClick={() => setIsCartOpen(false)}
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    className="w-full bg-white border border-brand-black text-brand-black py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] hover:bg-gray-50 group"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/cart');
                    }}
                  >
                    <Fullscreen size={18} />
                    <span>View Full Cart</span>
                  </button>
                </div>
                <button 
                   onClick={() => setIsCartOpen(false)}
                   className="w-full py-3 mt-2 text-sm font-bold text-gray-400 hover:text-brand-black transition-colors"
                >
                  Continue Browsing
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
