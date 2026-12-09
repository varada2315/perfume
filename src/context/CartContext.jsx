import { createContext, useContext, useState, useMemo, useCallback, useRef } from 'react';
import { PRICES } from '../data/zodiac';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [flyingBottles, setFlyingBottles] = useState([]);
  const [cartPulse, setCartPulse] = useState(false);
  const flightCounter = useRef(0);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const launchFlyingBottle = useCallback((sign, sourceEvent) => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

    // Locate the visible navbar cart icon button
    const targets = Array.from(document.querySelectorAll('[data-cart-target="true"]'));
    const targetEl = targets.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    if (!targetEl) return false;

    const endRect = targetEl.getBoundingClientRect();
    const endX = endRect.left + endRect.width / 2;
    const endY = endRect.top + endRect.height / 2;

    let startX = window.innerWidth / 2;
    let startY = window.innerHeight * 0.55;
    if (sourceEvent?.currentTarget) {
      const srcRect = sourceEvent.currentTarget.getBoundingClientRect();
      startX = srcRect.left + srcRect.width / 2;
      startY = srcRect.top + srcRect.height / 2;
    } else if (sourceEvent?.clientX && sourceEvent?.clientY) {
      startX = sourceEvent.clientX;
      startY = sourceEvent.clientY;
    }

    const id = ++flightCounter.current;
    const flight = {
      id,
      image: sign.heroBottleImage || sign.bottleImage,
      fallbackImage: sign.bottleImage,
      color: sign.auraColors?.[0] || '#E8B94A',
      startX,
      startY,
      endX,
      endY,
    };

    setFlyingBottles((prev) => [...prev, flight]);

    setTimeout(() => {
      setCartPulse(true);
      setTimeout(() => setCartPulse(false), 420);
    }, 620);

    setTimeout(() => {
      setFlyingBottles((prev) => prev.filter((f) => f.id !== id));
    }, 900);

    return true;
  }, []);

  const addItem = useCallback(
    (sign, size = '30 ml', sourceEvent = null, options = {}) => {
      const price = PRICES[size] || PRICES['30 ml'];
      const isGift = Boolean(options.isGift);
      const key = `${sign.id}-${size}${isGift ? '-gift' : ''}`;

      setItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            key,
            signId: sign.id,
            signName: sign.name,
            perfume: sign.perfume,
            bottleImage: sign.bottleImage,
            heroBottleImage: sign.heroBottleImage || sign.bottleImage,
            auraColors: sign.auraColors || ['#E4DCF6', '#F6D3E8', '#E8B94A'],
            accentHex: sign.accentHex || '#5B3FB8',
            cardGradient: sign.cardGradient,
            size,
            isGift,
            price,
            qty: 1,
          },
        ];
      });

      const flew = launchFlyingBottle(sign, sourceEvent);

      const giftText = isGift ? ' · Gift Box' : '';
      const msg = `${sign.perfume} (${size}${giftText}) added to your bag`;
      setToast(msg);
      setTimeout(() => {
        setToast((current) => (current === msg ? null : current));
      }, 2800);

      if (options.openDrawerAfterFlight) {
        setTimeout(() => setIsOpen(true), flew ? 740 : 120);
      }
    },
    [launchFlyingBottle]
  );

  const updateQty = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isOpen,
      toast,
      flyingBottles,
      cartPulse,
      totalCount,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQty,
      removeItem,
      clearCart,
    }),
    [
      items,
      isOpen,
      toast,
      flyingBottles,
      cartPulse,
      totalCount,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQty,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
