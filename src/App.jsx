import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { FlyingBottleOverlay } from './components/FlyingBottleOverlay';
import { CursorGlow, TabVisibilityPause } from './components/CosmicLayer';
import { HomePage } from './pages/HomePage';
import { FindSignPage } from './pages/FindSignPage';
import { ScentsPage } from './pages/ScentsPage';
import { StoryPage } from './pages/StoryPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <TabVisibilityPause />
        <CursorGlow />
        <div className="min-h-screen flex flex-col bg-[#FFF6EF] text-[#5E5A78]">
          <ScrollToTop />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#5B3FB8] focus:text-[#FFF6EF] focus:font-semibold"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<HomePage />} />
                <Route path="/find" element={<FindSignPage />} />
                <Route path="/scents" element={<ScentsPage />} />
                <Route path="/story" element={<StoryPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
          <CartDrawer />
          <FlyingBottleOverlay />
        </div>
      </CartProvider>
    </MotionConfig>
  );
}
