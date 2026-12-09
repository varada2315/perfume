import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../data/zodiac';
import { SparkleStar } from './StorybookElements';

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal, clearCart, toast } =
    useCart();
  const [checkedOut, setCheckedOut] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCheckedOut(false);
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeCart]);

  const handleCheckout = () => {
    setCheckedOut(true);
    clearCart();
  };

  return (
    <>
      {/* Subtle floating toast when an item is added */}
      <AnimatePresence>
        {toast && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 bg-[#1E1052] text-[#FFF6EF] px-5 py-3 rounded-full shadow-[0_18px_40px_-14px_rgba(30,16,82,0.55)] flex items-center gap-2.5 text-sm font-semibold"
          >
            <SparkleStar className="w-4 h-4 shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCart}
              className="fixed inset-0 bg-[#1E1052]/45 backdrop-blur-xs"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="relative z-10 w-full max-w-[420px] bg-[#FFF6EF] h-full flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#2B1B6E]/10">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#5B3FB8]" />
                  <h2 className="!text-xl !text-left">Your Bag</h2>
                </div>
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Close bag"
                  className="w-10 h-10 rounded-full hover:bg-[#E4DCF6]/70 flex items-center justify-center text-[#2B1B6E] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {checkedOut ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#FFEDB3] flex items-center justify-center">
                      <SparkleStar className="w-8 h-8" color="#5B3FB8" />
                    </div>
                    <h3 className="text-2xl text-[#2B1B6E]">Written in the Stars</h3>
                    <p className="text-sm text-[#5E5A78] max-w-[280px]">
                      Your starry parcel is reserved in this demo. Thank you for exploring Starlore.
                    </p>
                    <button type="button" onClick={closeCart} className="btn-primary mt-2">
                      Continue Exploring
                    </button>
                  </div>
                ) : items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-[#E4DCF6] flex items-center justify-center">
                      <ShoppingBag className="w-7 h-7 text-[#5B3FB8]" />
                    </div>
                    <h3 className="text-2xl text-[#2B1B6E]">Your bag is empty</h3>
                    <p className="text-sm text-[#5E5A78] max-w-[260px]">
                      Discover your zodiac match or browse all twelve starry perfumes.
                    </p>
                    <Link to="/scents" onClick={closeCart} className="btn-primary mt-2">
                      <SparkleStar className="w-4 h-4 btn-sparkle" />
                      <span>Shop Scents</span>
                    </Link>
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {items.map((item) => (
                      <li
                        key={item.key}
                        className="rounded-[22px] bg-white/80 p-4 shadow-[0_10px_30px_-16px_rgba(91,63,184,0.28)] flex items-center gap-4"
                      >
                        {/* 64px bottle thumbnail with mini glowing aura ring */}
                        <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-1 rounded-full blur-md opacity-70"
                            style={{
                              background: `radial-gradient(circle, ${
                                item.auraColors?.[0] || '#E4DCF6'
                              } 0%, transparent 72%)`,
                            }}
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full border border-dashed animate-spin-slow opacity-75"
                            style={{ borderColor: item.accentHex || '#E8B94A' }}
                          />
                          <div
                            className="relative z-10 w-14 h-14 rounded-full overflow-hidden flex items-center justify-center p-1 shadow-xs"
                            style={{ background: item.cardGradient }}
                          >
                            <img
                              src={item.heroBottleImage || item.bottleImage}
                              onError={(e) => {
                                e.currentTarget.src = item.bottleImage;
                              }}
                              alt={`${item.perfume} bottle`}
                              width="64"
                              height="64"
                              loading="lazy"
                              className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(30,16,82,0.28)]"
                            />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="eyebrow !text-[10px]">{item.signName}</p>
                          <h3 className="font-serif-display text-lg text-[#2B1B6E] truncate">
                            {item.perfume}
                          </h3>
                          <p className="text-xs text-[#5E5A78]">
                            {item.size} · {formatINR(item.price)}
                            {item.isGift && (
                              <span className="ml-1.5 inline-flex items-center px-2 py-0.5 rounded-full bg-[#FFEDB3] text-[#2B1B6E] text-[10px] font-bold">
                                Gift Box
                              </span>
                            )}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full bg-[#FFF6EF] border border-[#2B1B6E]/12">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label={`Decrease quantity of ${item.perfume}`}
                                className="w-8 h-8 flex items-center justify-center text-[#2B1B6E] hover:text-[#5B3FB8] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-6 text-center text-sm font-semibold text-[#2B1B6E]">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label={`Increase quantity of ${item.perfume}`}
                                className="w-8 h-8 flex items-center justify-center text-[#2B1B6E] hover:text-[#5B3FB8] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.perfume}`}
                              className="p-2 text-[#5E5A78] hover:text-[#2B1B6E] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {items.length > 0 && !checkedOut && (
                <div className="px-6 py-5 border-t border-[#2B1B6E]/10 bg-[#FFF6EF] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#5E5A78]">Subtotal</span>
                    <span className="font-serif-display text-2xl text-[#2B1B6E]">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E5A78]">
                    Complimentary starry gift wrapping included.
                  </p>
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="btn-primary w-full"
                  >
                    <SparkleStar className="w-4 h-4 btn-sparkle" />
                    <span>Place Demo Order</span>
                  </button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
