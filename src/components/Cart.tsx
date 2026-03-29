import { useApp } from '@/context/AppContext';
import { motion } from 'framer-motion';
import { Trash2, ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 md:py-24 animate-in fade-in duration-500">
      <button 
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-gray-500 hover:text-brand-black mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Continue Shopping</span>
      </button>

      <h1 className="text-3xl md:text-5xl font-serif font-bold text-brand-black mb-8">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200"
        >
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
            <ShoppingBag size={32} />
          </div>
          <h2 className="text-2xl font-semibold text-brand-black mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
          <Link 
            to="/"
            className="inline-block px-8 py-4 bg-brand-black text-white rounded-full font-medium hover:bg-brand-red transition-colors active:scale-95"
          >
            Start Browsing
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, idx) => (
              <motion.div 
                key={item.product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start md:items-center gap-4 md:gap-6 bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 relative group"
              >
                <div className="w-24 h-24 md:w-32 md:h-32 bg-gray-50 rounded-xl overflow-hidden shrink-0">
                  <img src={item.product.img} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow">
                  <div className="text-xs font-semibold text-brand-red uppercase tracking-wider mb-1">
                    {item.product.category}
                  </div>
                  <Link to={`/product/${item.product.id}`}>
                    <h3 className="text-base md:text-xl font-medium text-brand-black mb-1 md:mb-2 line-clamp-1 hover:text-brand-red transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>
                  <div className="text-brand-black font-bold mb-4">
                    {item.product.price}
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-3 bg-gray-50 rounded-full px-4 py-2">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="text-gray-500 hover:text-brand-black transition-colors disabled:opacity-50"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-4 text-center font-medium text-brand-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="text-gray-500 hover:text-brand-black transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => removeFromCart(item.product.id)}
                  className="absolute top-4 right-4 md:top-1/2 md:-translate-y-1/2 md:right-6 text-gray-300 hover:text-red-500 transition-colors bg-white p-2 rounded-full shadow-sm md:opacity-0 md:group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-50 rounded-3xl p-6 md:p-8 sticky top-28"
            >
              <h2 className="text-xl md:text-2xl font-serif font-bold text-brand-black mb-6">Order Summary</h2>
              
              <div className="space-y-4 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-brand-black">৳ {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-base font-semibold text-brand-black">Total</span>
                  <span className="text-2xl font-bold text-brand-red">৳ {cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button className="w-full bg-brand-black text-white py-4 rounded-full font-medium hover:bg-brand-red hover:shadow-lg hover:shadow-brand-red/20 transition-all active:scale-95">
                Proceed to Checkout
              </button>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}