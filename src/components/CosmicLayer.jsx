import { useEffect, useRef, useState } from 'react';
import { SparkleStar } from './StorybookElements';

/**
 * Pauses CSS animations automatically when the browser tab is hidden.
 */
export function TabVisibilityPause() {
  useEffect(() => {
    const sync = () => {
      document.documentElement.classList.toggle('animations-paused', document.hidden);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      document.removeEventListener('visibilitychange', sync);
      document.documentElement.classList.remove('animations-paused');
    };
  }, []);
  return null;
}

/**
 * Soft desktop-only violet cursor glow following the pointer via transform (zero React re-renders).
 */
export function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;
    let visible = false;
    let rafId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      el.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
    };

    const onLeave = () => {
      visible = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-[360px] h-[360px] rounded-full opacity-0 transition-opacity duration-500 hidden lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(91, 63, 184, 0.14) 0%, rgba(246, 211, 232, 0.08) 42%, transparent 72%)',
        willChange: 'transform',
      }}
    />
  );
}

/**
 * Deterministic pseudo-random generator so SSR/hydration & layouts stay 100% stable.
 */
function seededParticles(count, seed = 42) {
  let s = seed;
  const next = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const sizes = [3, 5, 9]; // three distinct star sizes
  return Array.from({ length: count }, (_, idx) => {
    const tier = idx % 3;
    return {
      id: idx,
      top: `${(4 + next() * 88).toFixed(2)}%`,
      left: `${(3 + next() * 94).toFixed(2)}%`,
      size: sizes[tier],
      isFourPoint: tier === 2,
      delay: `${(next() * 4.8).toFixed(2)}s`,
      duration: `${(2.8 + next() * 3.0).toFixed(2)}s`,
      color: idx % 5 === 0 ? '#F6D3E8' : idx % 3 === 0 ? '#FFEDB3' : '#E8B94A',
    };
  });
}

const DESKTOP_STARS = seededParticles(48, 17);
const MOBILE_STARS = seededParticles(19, 17);
const DUST_MOTES = [
  { left: '46%', top: '76%', size: 6, delay: '0s', duration: '6.4s', color: '#FFEDB3' },
  { left: '54%', top: '72%', size: 5, delay: '1.1s', duration: '7.2s', color: '#F6D3E8' },
  { left: '42%', top: '64%', size: 4, delay: '2.3s', duration: '6.8s', color: '#E4DCF6' },
  { left: '59%', top: '66%', size: 6, delay: '0.6s', duration: '7.6s', color: '#E8B94A' },
  { left: '49%', top: '58%', size: 4, delay: '3.0s', duration: '6.2s', color: '#F6D3E8' },
  { left: '38%', top: '70%', size: 5, delay: '1.8s', duration: '7.4s', color: '#FFEDB3' },
  { left: '63%', top: '60%', size: 4, delay: '2.7s', duration: '6.9s', color: '#E4DCF6' },
  { left: '52%', top: '80%', size: 5, delay: '3.8s', duration: '7.1s', color: '#E8B94A' },
  { left: '45%', top: '52%', size: 3.5, delay: '4.4s', duration: '6.6s', color: '#FFF6EF' },
];

/**
 * Capped cosmic star & perfume-mist dust particle layer (<= 60 desktop, <= 25 mobile).
 */
export function CosmicParticles({ includeDust = true, className = '' }) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const stars = isMobile ? MOBILE_STARS : DESKTOP_STARS;
  const motes = includeDust ? (isMobile ? DUST_MOTES.slice(0, 5) : DUST_MOTES) : [];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((star) => (
        <span
          key={star.id}
          className="absolute animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        >
          {star.isFourPoint ? (
            <SparkleStar className="w-full h-full" color={star.color} />
          ) : (
            <span
              className="block w-full h-full rounded-full"
              style={{
                backgroundColor: star.color,
                boxShadow: `0 0 ${star.size * 2}px ${star.color}`,
              }}
            />
          )}
        </span>
      ))}

      {motes.map((mote, i) => (
        <span
          key={`mote-${i}`}
          className="absolute rounded-full animate-dust-rise"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            backgroundColor: mote.color,
            boxShadow: `0 0 12px ${mote.color}`,
            animationDelay: mote.delay,
            animationDuration: mote.duration,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Occasional golden shooting stars crossing every 6–8 seconds.
 */
export function ShootingStars({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <span
        className="absolute top-[14%] right-[12%] w-28 h-[2px] rounded-full animate-shooting-star"
        style={{
          background:
            'linear-gradient(90deg, #FFF6EF 0%, #E8B94A 38%, rgba(232,185,74,0) 100%)',
          boxShadow: '0 0 10px rgba(255, 237, 179, 0.8)',
          animationDuration: '6.8s',
          animationDelay: '1.2s',
        }}
      />
      <span
        className="absolute top-[28%] right-[32%] w-24 h-[1.5px] rounded-full animate-shooting-star"
        style={{
          background:
            'linear-gradient(90deg, #FFF6EF 0%, #F6D3E8 45%, rgba(246,211,232,0) 100%)',
          boxShadow: '0 0 8px rgba(246, 211, 232, 0.75)',
          animationDuration: '8.2s',
          animationDelay: '4.6s',
        }}
      />
    </div>
  );
}

/**
 * Faintly rotating gold zodiac wheel SVG backdrop.
 */
export function ZodiacWheelBg({ className = '', opacity = 'opacity-18' }) {
  return (
    <img
      src="/images/zodiac-wheel.svg"
      alt=""
      aria-hidden="true"
      width="600"
      height="600"
      loading="lazy"
      className={`pointer-events-none select-none animate-spin-very-slow ${opacity} ${className}`}
    />
  );
}
