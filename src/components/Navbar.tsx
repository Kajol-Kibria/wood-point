import { useState, useEffect } from 'react';
import { Home, Grid, Heart, User, ShoppingBag, Search, MessageCircle, Sofa } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Link, NavLink, useLocation } from 'react-router-dom';
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setIsCartOpen, isBannerVisible, setIsSearchOpen } = useApp();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Desktop Top Navbar */}
      <nav
        style={{ top: isBannerVisible ? '36px' : '0px' }}
        className={`hidden md:flex fixed left-0 w-full z-50 transition-all duration-300 ${scrolled || !isHome ? 'bg-white/95 backdrop-blur-md shadow-sm py-2 border-b border-gray-100' : 'bg-transparent py-4'}`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 cursor-pointer">
            {/* <div className="w-10 h-10 bg-brand-red flex items-center justify-center text-white font-bold text-xl rounded-br-xl rounded-tl-xl shadow-md">
               <span>W</span>
             </div>
             <span className={`text-2xl font-serif font-bold text-brand-black`}>Wood Point</span> */}
            <img src="/images/logo.jpg" alt="Logo" className="w-16 h-16 min-w-16 min-h-16" />
          </Link>

          <div className={`flex items-center gap-8 font-medium ${scrolled || !isHome ? 'text-gray-600' : 'text-gray-600'}`}>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className={`flex items-center gap-5 ${scrolled || !isHome ? 'text-brand-black' : 'text-brand-black'}`}>
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors"
              aria-label="Search items"
            >
              <Search size={20} />
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors relative"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-red text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <a href="https://wa.me/01780660259" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-[#25D366] text-white px-2.5 py-2.5 rounded-full font-medium hover:bg-[#1ebd5b] transition-colors shadow-lg shadow-[#25D366]/20">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile Top Navbar */}
      <nav
        style={{ top: isBannerVisible ? '36px' : '0px' }}
        className={`md:hidden flex fixed left-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm py-3 px-4 items-center justify-between transition-all duration-300`}
      >
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <img src="/images/logo.jpg" alt="Logo" className="w-12 h-12 min-w-12 min-h-12" />
        </Link>
        <div className="flex items-center gap-3 text-brand-black">
          <button 
            onClick={() => setIsSearchOpen(true)}
            className="p-2 hover:bg-gray-100 rounded-full"
            aria-label="Search items"
          >
            <Search size={20} />
          </button>
          <a href="https://wa.me/01780660259" target="_blank" rel="noreferrer" className="p-2 bg-[#25D366]/10 text-[#25D366] rounded-full">
            <MessageCircle size={20} />
          </a>
        </div>
      </nav>

      {/* Mobile Bottom Navigation (App-like) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 px-6 py-2 pb-safe-area flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <NavLink to="/">
          {({ isActive }) => (
            <NavItem icon={<Home size={22} />} label="Home" active={isActive} />
          )}
        </NavLink>
        <NavLink to="/collection">
          {({ isActive }) => (
            <NavItem icon={<Sofa size={22} />} label="Collection" active={isActive} />
          )}
        </NavLink>

        {/* FAB Style Cart Trigger */}
        <div
          onClick={() => setIsCartOpen(true)}
          className="relative -top-6 flex flex-col items-center group cursor-pointer"
        >
          <button type="button" className="bg-brand-red text-white p-4 rounded-full shadow-lg shadow-brand-red/40 flex items-center justify-center active:scale-95 transition-transform relative">
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                {cartCount}
              </span>
            )}
          </button>
          <span className="text-[10px] font-medium text-brand-black mt-1 absolute -bottom-5 transition-colors">Cart</span>
        </div>

        <NavItem icon={<Heart size={22} />} label="Wishlist" />
        <NavItem icon={<User size={22} />} label="Profile" />
      </div>
    </>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex flex-col items-center gap-1 min-w-[50px] active:scale-95 transition-transform ${active ? 'text-brand-red' : 'text-gray-400 hover:text-gray-600'}`}>
      {icon}
      <span className={`text-[10px] font-medium ${active ? 'text-brand-red' : 'text-gray-500'}`}>{label}</span>
    </div>
  );
}