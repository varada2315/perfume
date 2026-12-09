import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { StarloreLogo, SparkleStar, Starfield } from './StorybookElements';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/find', label: 'Find My Sign' },
  { to: '/scents', label: 'Scents' },
  { to: '/story', label: 'Our Story' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, openCart, cartPulse } = useCart();
  const { pathname } = useLocation();

  // On / (new cosmic hero) and /find, the hero background is deep --night, so use light nav text until scrolled
  const isDarkHero = pathname === '/' || pathname === '/find';
  const useLightText = isDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFF6EF]/90 backdrop-blur-md shadow-[0_8px_30px_-14px_rgba(43,27,110,0.22)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-[1120px] mx-auto px-6 flex items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="Starlore home"
            className="focus-visible:outline-offset-4 rounded-lg"
          >
            <StarloreLogo light={useLightText} />
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-[15px] font-semibold transition-colors relative py-1 ${
                    useLightText
                      ? isActive
                        ? 'text-[#FFEDB3]'
                        : 'text-[#FFF6EF]/85 hover:text-[#FFF6EF]'
                      : isActive
                      ? 'text-[#5B3FB8]'
                      : 'text-[#2B1B6E]/80 hover:text-[#2B1B6E]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#E8B94A]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              data-cart-target="true"
              onClick={openCart}
              aria-label={`Open shopping bag${totalCount ? `, ${totalCount} items` : ''}`}
              className={`relative inline-flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 cursor-pointer ${
                cartPulse ? 'scale-125 ring-2 ring-[#E8B94A] bg-[#E8B94A]/20' : ''
              } ${
                useLightText
                  ? 'text-[#FFF6EF] hover:bg-white/10'
                  : 'text-[#2B1B6E] hover:bg-[#E4DCF6]/70'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[20px] h-5 px-1 rounded-full bg-[#E8B94A] text-[#1E1052] text-[11px] font-bold flex items-center justify-center shadow-sm">
                  {totalCount}
                </span>
              )}
            </button>

            <Link to="/find" className="btn-primary !h-[46px] !px-6 text-[14px]">
              <SparkleStar className="w-3.5 h-3.5 btn-sparkle" />
              <span>Find My Sign</span>
            </Link>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              data-cart-target="true"
              onClick={openCart}
              aria-label={`Open shopping bag${totalCount ? `, ${totalCount} items` : ''}`}
              className={`relative inline-flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 cursor-pointer ${
                cartPulse ? 'scale-125 ring-2 ring-[#E8B94A] bg-[#E8B94A]/20' : ''
              } ${
                useLightText
                  ? 'text-[#FFF6EF] hover:bg-white/10'
                  : 'text-[#2B1B6E] hover:bg-[#E4DCF6]/70'
              }`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E8B94A] text-[#1E1052] text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
                useLightText
                  ? 'text-[#FFF6EF] hover:bg-white/10'
                  : 'text-[#2B1B6E] hover:bg-[#E4DCF6]/70'
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen night-sky mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-50 bg-[#1E1052] text-[#FFF6EF] flex flex-col justify-between p-6 overflow-y-auto"
          >
            <Starfield />

            <div className="relative z-10 flex items-center justify-between">
              <Link to="/" onClick={() => setMobileOpen(false)}>
                <StarloreLogo light />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FFF6EF] cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav
              aria-label="Mobile navigation links"
              className="relative z-10 flex flex-col items-center gap-6 my-auto py-12"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `font-serif-display text-3xl transition-colors ${
                        isActive ? 'text-[#FFEDB3]' : 'text-[#FFF6EF] hover:text-[#E4DCF6]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="relative z-10 flex flex-col items-center gap-4 pb-4">
              <Link
                to="/find"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full max-w-[280px]"
              >
                <SparkleStar className="w-4 h-4 btn-sparkle" />
                <span>Find My Sign</span>
              </Link>
              <p className="text-xs tracking-[0.14em] uppercase text-[#E4DCF6]/70">
                Scents written in the stars
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
