import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import CartDrawer from './CartDrawer';
import TopBanner from './TopBanner';
import SearchModal from './SearchModal';
import { useApp } from '@/context/AppContext';

export default function Layout() {
  const { pathname } = useLocation();
  const { isBannerVisible } = useApp();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const headerPadding = isBannerVisible ? '116px' : '80px';

  return (
    <div 
      style={{ paddingTop: headerPadding }}
      className="min-h-screen bg-brand-beige flex flex-col transition-all duration-300 overflow-x-hidden"
    >
      <Toaster 
        position="bottom-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#333',
            color: '#fff',
            borderRadius: '1rem',
            padding: '1rem 1.5rem',
            fontSize: '14px',
            fontWeight: '600',
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)',
          },
          success: {
            iconTheme: {
              primary: '#A02020', // Brand Red
              secondary: '#fff',
            },
          },
        }}
      />
      <TopBanner />
      <SearchModal />
      <CartDrawer />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
