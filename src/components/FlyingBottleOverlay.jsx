import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { SparkleStar } from './StorybookElements';

/**
 * Sample points along a quadratic Bezier arc from button to navbar cart icon.
 */
function sampleArc(sx, sy, ex, ey, steps = 8) {
  const cx = (sx + ex) / 2;
  const cy = Math.min(sy, ey) - Math.max(95, Math.abs(sx - ex) * 0.24);
  const xs = [];
  const ys = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    xs.push(u * u * sx + 2 * u * t * cx + t * t * ex);
    ys.push(u * u * sy + 2 * u * t * cy + t * t * ey);
  }
  return { xs, ys };
}

export function FlyingBottleOverlay() {
  const { flyingBottles } = useCart();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <AnimatePresence>
        {flyingBottles.map((flight) => {
          const { xs, ys } = sampleArc(
            flight.startX,
            flight.startY,
            flight.endX,
            flight.endY,
            8
          );

          return (
            <div key={flight.id}>
              {/* Golden sparkle trail staggered slightly behind the bottle along the same arc */}
              {[0.05, 0.11, 0.17, 0.23].map((delay, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: xs[0] - 8, y: ys[0] - 8, scale: 0.4, opacity: 0 }}
                  animate={{
                    x: xs.map((v) => v - 8),
                    y: ys.map((v) => v - 8),
                    scale: [0.4, 1.15 - idx * 0.15, 0.2],
                    opacity: [0, 0.95, 0],
                  }}
                  transition={{
                    duration: 0.68,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="fixed top-0 left-0"
                >
                  <SparkleStar
                    className={idx % 2 === 0 ? 'w-4 h-4' : 'w-3 h-3'}
                    color={idx === 1 ? flight.color : '#E8B94A'}
                  />
                </motion.span>
              ))}

              {/* Flying miniature perfume bottle */}
              <motion.div
                initial={{
                  x: xs[0] - 26,
                  y: ys[0] - 34,
                  scale: 1.05,
                  rotate: -10,
                  opacity: 1,
                }}
                animate={{
                  x: xs.map((v) => v - 26),
                  y: ys.map((v) => v - 34),
                  scale: [1.05, 1.18, 0.92, 0.32],
                  rotate: [-10, 8, 16, 24],
                  opacity: [1, 1, 0.95, 0.15],
                }}
                transition={{
                  duration: 0.68,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed top-0 left-0 w-[52px] h-[68px] flex items-center justify-center"
              >
                <div
                  className="absolute inset-0 rounded-full blur-md opacity-80"
                  style={{
                    background: `radial-gradient(circle, ${flight.color} 0%, transparent 72%)`,
                  }}
                />
                <img
                  src={flight.image}
                  onError={(e) => {
                    e.currentTarget.src = flight.fallbackImage;
                  }}
                  alt=""
                  width="52"
                  height="68"
                  className="relative z-10 w-full h-full object-contain drop-shadow-[0_6px_14px_rgba(30,16,82,0.38)]"
                />
              </motion.div>
            </div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
