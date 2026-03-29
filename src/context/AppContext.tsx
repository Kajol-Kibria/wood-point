import { createContext, useContext, useState, ReactNode } from 'react';
import toast from 'react-hot-toast';

export type Product = {
  id: number;
  name: string;
  category: string;
  price: string;
  priceValue: number;
  img: string;
  rating: number;
  description?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

type AppContextType = {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  isBannerVisible: boolean;
  setIsBannerVisible: (isVisible: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
  cartCount: number;
  cartTotal: number;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const addToCart = (product: Product) => {
    // Check if item exists before updating state to avoid Toast duplicates
    const itemExists = cart.some(item => item.product.id === product.id);
    
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    if (itemExists) {
      toast.success(`Increased ${product.name} quantity`);
    } else {
      toast.success(`Added ${product.name} to cart`);
    }
    
    // Automatically open drawer on add
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    const item = cart.find(i => i.product.id === productId);
    if (item) {
      toast.error(`Removed ${item.product.name} from cart`);
    }
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    const item = cart.find(i => i.product.id === productId);
    if (!item) return;

    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    if (quantity > item.quantity) {
      toast.success(`Increased ${item.product.name} quantity`);
    } else if (quantity < item.quantity) {
      toast.success(`Decreased ${item.product.name} quantity`);
    }

    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    ));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + (item.product.priceValue * item.quantity), 0);

  return (
    <AppContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      isCartOpen,
      setIsCartOpen,
      isBannerVisible,
      setIsBannerVisible,
      isSearchOpen,
      setIsSearchOpen,
      cartCount,
      cartTotal
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
