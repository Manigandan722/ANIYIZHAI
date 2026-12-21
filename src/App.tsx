import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import AOS from 'aos';
import { MotionConfig } from 'motion/react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTop } from './components/ScrollToTop';
import { SearchModal } from './components/SearchModal';
import { ToastBanner } from './components/ToastBanner';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { StoreProvider } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CollectionPage } from './pages/CollectionPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { PolicyPage } from './pages/PolicyPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { WishlistPage } from './pages/WishlistPage';

function AosSync() {
  const { pathname } = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
      offset: 40,
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      AOS.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AosSync />
          <div className="flex min-h-[100dvh] flex-col bg-[#F2E0D2] text-[#4B3A35]">
            <Navbar />
            <main className="flex-1 overflow-x-clip">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/collections" element={<CollectionPage mode="all" />} />
                <Route path="/collections/:category" element={<CollectionPage mode="category" />} />
                <Route path="/new-arrivals" element={<CollectionPage mode="new-arrivals" />} />
                <Route path="/best-sellers" element={<CollectionPage mode="best-sellers" />} />
                <Route path="/search" element={<CollectionPage mode="search" />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
                <Route path="/track-order" element={<TrackOrderPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faqs" element={<FaqPage />} />
                <Route path="/policies/:slug" element={<PolicyPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <CartDrawer />
            <SearchModal />
            <ToastBanner />
            <WhatsAppFloat />
          </div>
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
}

export default App;
