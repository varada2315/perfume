import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { ZODIAC_SIGNS } from '../data/zodiac';
import { BrushDivider, SparkleStar } from './StorybookElements';
import { CosmicParticles, ShootingStars } from './CosmicLayer';

// On narrow screens (< 640px), show 8 evenly-spaced zodiac creatures to prevent crowding
const MOBILE_ORBIT_INDICES = [0, 1, 3, 4, 6, 7, 9, 11];
const MOBILE_SIGNS = MOBILE_ORBIT_INDICES.map((i) => ZODIAC_SIGNS[i]);

const HERO_CONSTELLATION_LINES = [
  [18, 28, 36, 18],
  [36, 18, 56, 26],
  [56, 26, 78, 16],
  [56, 26, 66, 48],
  [66, 48, 84, 62],
  [36, 18, 28, 48],
  [28, 48, 16, 68],
  [28, 48, 48, 66],
  [48, 66, 66, 48],
];

const HERO_CONSTELLATION_STARS = [
  [18, 28],
  [36, 18],
  [56, 26],
  [78, 16],
  [66, 48],
  [84, 62],
  [28, 48],
  [16, 68],
  [48, 66],
];

export function CosmicHero() {
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();

  const [bottleHovered, setBottleHovered] = useState(false);
  const [hoveredSignId, setHoveredSignId] = useState(null);
  const [isSmallScreen, setIsSmallScreen] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [isHeroOffscreen, setIsHeroOffscreen] = useState(false);
  const [useRafFallback, setUseRafFallback] = useState(false);

  const sectionRef = useRef(null);
  const orbitRef = useRef(null);
  const uprightRefs = useRef([]);

  const isOrbitPaused = isTabHidden || isHeroOffscreen || Boolean(hoveredSignId);
  const isOrbitPausedRef = useRef(isOrbitPaused);
  isOrbitPausedRef.current = isOrbitPaused;

  // Mouse parallax motion values (-1 to 1)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 45, damping: 20, mass: 0.8 });
  const smoothY = useSpring(rawY, { stiffness: 45, damping: 20, mass: 0.8 });

  // Multi-depth parallax layers (2px – 20px)
  const nebulaX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const nebulaY = useTransform(smoothY, [-1, 1], [-4, 4]);
  const moonX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const moonY = useTransform(smoothY, [-1, 1], [-7, 7]);
  const planetX = useTransform(smoothX, [-1, 1], [12, -12]);
  const planetY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const bottleX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const bottleY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const particlesX = useTransform(smoothX, [-1, 1], [18, -18]);
  const particlesY = useTransform(smoothY, [-1, 1], [14, -14]);

  // Responsive count (< 640px shows 8 signs; >= 640px shows all 12)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsSmallScreen(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Pause orbit cleanly when browser tab is hidden and resume when visible again
  useEffect(() => {
    const onVis = () => setIsTabHidden(document.hidden);
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Pause orbit cleanly when Hero is off-screen and resume when scrolled back into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroOffscreen(!entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Desktop pointer parallax + gentle mobile auto-drift (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (prefersReducedMotion) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (finePointer) {
      const handleMove = (e) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (!rect) return;
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        rawX.set(Math.max(-1, Math.min(1, nx)));
        rawY.set(Math.max(-1, Math.min(1, ny)));
      };
      const handleLeave = () => {
        rawX.set(0);
        rawY.set(0);
      };
      window.addEventListener('pointermove', handleMove, { passive: true });
      document.addEventListener('pointerleave', handleLeave);
      return () => {
        window.removeEventListener('pointermove', handleMove);
        document.removeEventListener('pointerleave', handleLeave);
      };
    }

    let rafId = 0;
    const start = performance.now();
    const drift = (now) => {
      if (!document.hidden) {
        const t = (now - start) / 1000;
        rawX.set(Math.sin(t * 0.42) * 0.45);
        rawY.set(Math.cos(t * 0.34) * 0.35);
      }
      rafId = window.requestAnimationFrame(drift);
    };
    rafId = window.requestAnimationFrame(drift);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReducedMotion, rawX, rawY]);

  const activeSigns = isSmallScreen ? MOBILE_SIGNS : ZODIAC_SIGNS;

  // Restart CSS animation cleanly on route return & verify it is actually running; fall back to rAF if not
  useEffect(() => {
    const orbitEl = orbitRef.current;
    if (!orbitEl) return;

    setHoveredSignId(null);
    setUseRafFallback(false);

    // Ensure CSS animation starts cleanly on mount / route navigation back to Home
    const checkTimer = window.setTimeout(() => {
      if (!orbitRef.current) return;
      const el = orbitRef.current;
      const cs = window.getComputedStyle(el);
      const durSec = parseFloat(cs.animationDuration || '0');
      const hasWebAnim = typeof el.getAnimations === 'function' ? el.getAnimations().length > 0 : true;
      const playStateOk = cs.animationPlayState === 'running' || isOrbitPausedRef.current;

      // If CSS animation was disabled/blocked by OS settings, battery saver, or older engine, activate rAF safety net
      if (!hasWebAnim || !playStateOk || !Number.isFinite(durSec) || durSec < 1) {
        setUseRafFallback(true);
      }
    }, 180);

    return () => window.clearTimeout(checkTimer);
  }, [location.key, activeSigns.length, prefersReducedMotion]);

  // Single lightweight rAF safety-net loop (~30fps on low-power / reduced-motion, 60fps otherwise)
  useEffect(() => {
    if (!useRafFallback) return;
    const orbitEl = orbitRef.current;
    if (!orbitEl) return;

    const periodSec = prefersReducedMotion ? 150 : 60;
    const lowPower =
      prefersReducedMotion ||
      (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const minFrameMs = lowPower ? 33 : 16;

    let rafId = 0;
    let angle = 0;
    let lastTick = performance.now();
    let lastPaint = 0;

    const step = (now) => {
      const dt = Math.min(0.25, (now - lastTick) / 1000);
      lastTick = now;

      if (!isOrbitPausedRef.current && now - lastPaint >= minFrameMs) {
        lastPaint = now;
        angle = (angle + (360 / periodSec) * dt) % 360;
        const rot = `rotate(${angle.toFixed(2)}deg)`;
        const counter = `rotate(${(-angle).toFixed(2)}deg)`;
        orbitEl.style.webkitTransform = rot;
        orbitEl.style.transform = rot;

        for (let i = 0; i < uprightRefs.current.length; i++) {
          const child = uprightRefs.current[i];
          if (child) {
            child.style.webkitTransform = counter;
            child.style.transform = counter;
          }
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (orbitEl) {
        orbitEl.style.webkitTransform = '';
        orbitEl.style.transform = '';
      }
      for (let i = 0; i < uprightRefs.current.length; i++) {
        const child = uprightRefs.current[i];
        if (child) {
          child.style.webkitTransform = '';
          child.style.transform = '';
        }
      }
    };
  }, [useRafFallback, prefersReducedMotion, activeSigns.length]);

  const reveal = (delay, initial, animate, duration = 0.65) =>
    prefersReducedMotion
      ? { initial: false, animate }
      : {
          initial,
          animate,
          transition: { duration, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      ref={sectionRef}
      aria-label="Starlore Cosmic Hero"
      className="relative min-h-[640px] lg:min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 sm:pt-28"
      style={{
        background:
          'linear-gradient(180deg, #1E1052 0%, #2B1B6E 36%, #4B329B 72%, #A98BD8 91%, #FFF6EF 100%)',
      }}
    >
      {/* 1. Painted Cosmic Sky Backdrop (preloaded LCP asset) */}
      <motion.div
        {...reveal(0, { opacity: 0 }, { opacity: 1 }, 0.6)}
        style={{ x: nebulaX, y: nebulaY }}
        className="pointer-events-none absolute -inset-4 z-0"
      >
        <img
          src="/images/hero-cosmos.webp"
          alt=""
          aria-hidden="true"
          width="2400"
          height="1400"
          fetchPriority="high"
          className="w-full h-full object-cover object-center opacity-88"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 45% at 72% 46%, rgba(246, 211, 232, 0.24) 0%, rgba(91, 63, 184, 0.14) 50%, transparent 78%), radial-gradient(ellipse 55% 40% at 22% 38%, rgba(30, 16, 82, 0.45) 0%, transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(228, 220, 246, 0.35) 55%, rgba(255, 246, 239, 0.92) 100%)',
          }}
        />
      </motion.div>

      {/* Painterly subtle grain over dark cosmos */}
      <div aria-hidden="true" className="absolute inset-0 z-[1] cosmic-grain" />

      {/* 2. Twinkling stars + shooting stars */}
      <motion.div
        {...reveal(0.18, { opacity: 0 }, { opacity: 1 }, 0.65)}
        style={{ x: particlesX, y: particlesY }}
        className="pointer-events-none absolute inset-0 z-[2]"
      >
        <CosmicParticles includeDust />
        {!prefersReducedMotion && <ShootingStars />}
      </motion.div>

      {/* 3. Glowing Crescent Moon (top-left, partly veiled behind clouds) */}
      <motion.div
        {...reveal(0.25, { opacity: 0, scale: 0.9 }, { opacity: 0.95, scale: 1 }, 0.8)}
        style={{ x: moonX, y: moonY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-[72px] left-[-18px] sm:left-[3%] lg:left-[5%] z-[3] w-28 sm:w-40 lg:w-48 animate-float-slower"
      >
        <img
          src="/images/hero-moon.webp"
          alt=""
          width="480"
          height="480"
          className="w-full h-auto mix-blend-screen drop-shadow-[0_0_32px_rgba(255,237,179,0.52)]"
        />
        <div
          className="absolute -bottom-3 -inset-x-4 h-12 rounded-full blur-xl opacity-75"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(167, 138, 224, 0.72) 0%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* 4. Small Ringed Pastel Planet (right, partly veiled behind clouds) */}
      <motion.div
        {...reveal(0.32, { opacity: 0, scale: 0.88 }, { opacity: 0.92, scale: 1 }, 0.85)}
        style={{ x: planetX, y: planetY }}
        aria-hidden="true"
        className="pointer-events-none absolute top-[110px] right-[-16px] sm:right-[3%] lg:right-[4%] z-[3] w-24 sm:w-36 lg:w-44 animate-float-slow"
      >
        <img
          src="/images/hero-planet.webp"
          alt=""
          width="480"
          height="480"
          className="w-full h-auto mix-blend-screen drop-shadow-[0_0_24px_rgba(246,211,232,0.45)]"
        />
        <div
          className="absolute -bottom-2 -inset-x-3 h-10 rounded-full blur-xl opacity-70"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(228, 220, 246, 0.65) 0%, transparent 74%)',
          }}
        />
      </motion.div>

      {/* 5. Main Hero Content Grid: Desktop Text Left + Bottle & Orbit Right | Mobile Stacked */}
      <div className="relative z-10 flex-1 flex items-center max-w-[1160px] w-full mx-auto px-6 py-8 lg:py-12">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* LEFT COLUMN ON DESKTOP: Copy & CTAs */}
          <motion.div
            {...reveal(0.85, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, 0.7)}
            className="order-2 lg:order-1 lg:col-span-5 text-center lg:text-left relative z-20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[40px] blur-2xl opacity-75"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(30, 16, 82, 0.72) 0%, rgba(30, 16, 82, 0.34) 55%, transparent 80%)',
              }}
            />

            <p className="eyebrow !text-[#FFEDB3] mb-4 inline-flex items-center gap-2 justify-center lg:justify-start">
              <SparkleStar className="w-3.5 h-3.5" color="#E8B94A" />
              <span>STARLORE PERFUME HOUSE</span>
              <SparkleStar className="w-3.5 h-3.5" color="#E8B94A" />
            </p>

            <h1 className="!text-[#FFF6EF] lg:!text-left text-starlight-glow">
              Your Sign. Your Scent.
            </h1>

            <p className="mt-4 text-lg sm:text-[1.15rem] text-[#FFF6EF]/92 max-w-[380px] mx-auto lg:mx-0 drop-shadow-[0_2px_10px_rgba(30,16,82,0.55)]">
              A perfume for every star.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Link to="/find" className="btn-primary btn-shimmer">
                <SparkleStar className="w-4 h-4 btn-sparkle" />
                <span>Find My Sign</span>
              </Link>
              <Link to="/scents" className="btn-secondary-light">
                Shop Scents
              </Link>
            </div>
          </motion.div>

          {/* RIGHT COLUMN ON DESKTOP (first on mobile): Bottle + Aura + Illustrated Zodiac Orbit */}
          <div className="orbit-stage order-1 lg:order-2 lg:col-span-7 relative flex items-center justify-center min-h-[340px] sm:min-h-[480px] lg:min-h-[560px]">
            {/* Large Radial Energy Halo behind bottle (blur 80px) */}
            <motion.div
              {...reveal(0.4, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }, 0.85)}
              aria-hidden="true"
              className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-full transition-all duration-500"
              style={{
                filter: 'blur(80px)',
                background:
                  'radial-gradient(circle, rgba(246, 211, 232, 0.72) 0%, rgba(232, 185, 74, 0.36) 38%, rgba(228, 220, 246, 0.42) 66%, transparent 82%)',
                opacity: bottleHovered ? 1 : 0.74,
                transform: bottleHovered ? 'scale(1.14)' : 'scale(1)',
              }}
            />

            {/* Gold Constellation Line-Art behind bottle (40% opacity, animating in via stroke-dash) */}
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] opacity-40 z-[5]"
            >
              {HERO_CONSTELLATION_LINES.map(([x1, y1, x2, y2], idx) => (
                <motion.line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#E8B94A"
                  strokeWidth="0.65"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.85,
                    delay: prefersReducedMotion ? 0 : 0.45 + idx * 0.08,
                    ease: 'easeOut',
                  }}
                />
              ))}
              {HERO_CONSTELLATION_STARS.map(([cx, cy], idx) => (
                <motion.circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="1.35"
                  fill="#FFEDB3"
                  initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : 0.4 + idx * 0.06,
                  }}
                />
              ))}
            </svg>

            {/* Three Concentric Soft Glowing Aura Rings (blush, lavender, gold) */}
            <motion.div
              {...reveal(0.55, { opacity: 0, scale: 0.68 }, { opacity: 1, scale: 1 }, 0.8)}
              aria-hidden="true"
              className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[390px] sm:h-[390px] lg:w-[440px] lg:h-[440px] z-[6] transition-transform duration-500"
              style={{
                transform: bottleHovered ? 'scale(1.06)' : 'scale(1)',
              }}
            >
              <img
                src="/images/aura-rings.svg"
                alt=""
                width="600"
                height="600"
                className="w-full h-full animate-aura-pulse"
              />
            </motion.div>

            {/* Thin Dotted Circular Orbit Track centred on the bottle (matches --orbit-r exactly) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#E8B94A]/45 z-[12]"
              style={{
                width: 'calc(var(--orbit-r) * 2)',
                height: 'calc(var(--orbit-r) * 2)',
              }}
            />

            {/* Iridescent Perfume Mist Swirl rising from bottle top into a faint spiral galaxy */}
            <motion.div
              {...reveal(0.48, { opacity: 0, y: 18 }, { opacity: 1, y: 0 }, 0.9)}
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 sm:-top-14 w-[240px] sm:w-[350px] lg:w-[390px] z-[14] transition-opacity duration-500"
              style={{ opacity: bottleHovered ? 1 : 0.82 }}
            >
              <img
                src="/images/mist-swirl.webp"
                alt=""
                width="768"
                height="1024"
                className={`w-full h-auto mix-blend-screen ${
                  bottleHovered ? 'animate-mist-fast' : 'animate-mist'
                }`}
              />
            </motion.div>

            {/* Burst of golden light behind the rising bottle on load */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0.9, scale: 0.35 }}
                animate={{ opacity: 0, scale: 1.85 }}
                transition={{ duration: 1.15, delay: 0.35, ease: 'easeOut' }}
                className="pointer-events-none absolute w-56 h-56 rounded-full z-[16]"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 246, 239, 0.92) 0%, rgba(232, 185, 74, 0.52) 45%, transparent 72%)',
                }}
              />
            )}

            {/* Centrepiece Hero Perfume Bottle */}
            <motion.div
              {...reveal(0.35, { opacity: 0, y: 42, scale: 0.92 }, { opacity: 1, y: 0, scale: 1 }, 0.85)}
              style={{ x: bottleX, y: bottleY }}
              onMouseEnter={() => setBottleHovered(true)}
              onMouseLeave={() => setBottleHovered(false)}
              className="relative z-[18] flex items-center justify-center cursor-pointer"
            >
              <img
                src="/images/hero-bottle.webp"
                alt="Starlore hero crystal perfume bottle filled with swirling violet, blush, and gold galaxy liquid and topped with a gold star stopper"
                width="1200"
                height="1600"
                fetchPriority="high"
                className="h-[240px] sm:h-[340px] lg:h-[400px] w-auto object-contain select-none animate-hero-bottle transition-[filter] duration-500"
                style={{
                  filter: bottleHovered
                    ? 'drop-shadow(0 0 38px rgba(255, 237, 179, 0.72)) drop-shadow(0 20px 44px rgba(30, 16, 82, 0.55))'
                    : 'drop-shadow(0 0 24px rgba(246, 211, 232, 0.45)) drop-shadow(0 18px 36px rgba(30, 16, 82, 0.48))',
                }}
              />
            </motion.div>

            {/* ================================================================ */}
            {/* RELIABLE ROTATING ILLUSTRATED ZODIAC ORBIT (CSS + rAF FALLBACK) */}
            {/* Transparent artwork floating freely in space — NO circles/boxes  */}
            {/* ================================================================ */}
            <div
              key={`${location.key}-${activeSigns.length}`}
              ref={orbitRef}
              aria-label="Orbiting illustrated zodiac signs"
              className={`orbit z-[26] pointer-events-none ${
                isOrbitPaused ? 'orbit-paused' : ''
              } ${useRafFallback ? 'orbit-raf' : ''}`}
            >
              {activeSigns.map((sign, idx) => {
                const angleDeg = (idx / activeSigns.length) * 360 - 90;
                const isHovered = hoveredSignId === sign.id;
                const glowHex = sign.auraColors?.[0] || '#E8B94A';

                return (
                  <div
                    key={sign.id}
                    className="orbit-item pointer-events-auto"
                    style={{ '--orbit-angle': `${angleDeg}deg` }}
                  >
                    <div
                      ref={(el) => {
                        uprightRefs.current[idx] = el;
                      }}
                      className="orbit-upright"
                    >
                      <Link
                        to={`/find?sign=${sign.id}`}
                        aria-label={`Discover ${sign.name} scent (${sign.perfume})`}
                        onMouseEnter={() => setHoveredSignId(sign.id)}
                        onMouseLeave={() => setHoveredSignId((cur) => (cur === sign.id ? null : cur))}
                        onFocus={() => setHoveredSignId(sign.id)}
                        onBlur={() => setHoveredSignId((cur) => (cur === sign.id ? null : cur))}
                        className="group relative flex flex-col items-center justify-center focus-visible:outline-offset-4 rounded-xl"
                      >
                        <img
                          src={`/images/orbit-${sign.id}.png`}
                          onError={(e) => {
                            e.currentTarget.src = `/images/figure-${sign.id}.webp`;
                          }}
                          alt={`${sign.name} illustrated cosmic symbol`}
                          width="512"
                          height="512"
                          className="w-[48px] h-[48px] sm:w-[68px] sm:h-[68px] lg:w-[78px] lg:h-[78px] object-contain select-none transition-transform duration-300 ease-out"
                          style={{
                            transform: isHovered ? 'scale(1.25)' : 'scale(1)',
                            filter: isHovered
                              ? `drop-shadow(0 0 18px ${glowHex}) drop-shadow(0 0 8px #FFEDB3)`
                              : `drop-shadow(0 0 12px ${glowHex})`,
                          }}
                        />

                        {/* Small name label fading in below on hover/focus */}
                        <span
                          role="tooltip"
                          className={`pointer-events-none absolute top-full mt-1 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#1E1052]/90 text-[#FFEDB3] text-[11px] font-bold tracking-[0.06em] shadow-[0_6px_16px_rgba(16,8,48,0.65)] transition-all duration-200 ${
                            isHovered
                              ? 'opacity-100 translate-y-0'
                              : 'opacity-0 -translate-y-1'
                          }`}
                        >
                          {sign.name}
                        </span>
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 6. Soft Painted Lavender Clouds hugging the bottom corners & partially framing the bottle base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-6 z-[22] overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="w-full h-[110px] sm:h-[155px] md:h-[185px] animate-float-slow"
        >
          <defs>
            <linearGradient id="cloud-left" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E4DCF6" stopOpacity="0.92" />
              <stop offset="65%" stopColor="#C9B7EE" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#FFF6EF" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id="cloud-right" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F6D3E8" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#D8C8F4" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#FFF6EF" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <path
            d="M-40 220 L-40 92 C 30 62, 118 70, 178 106 C 230 78, 326 90, 384 134 C 446 118, 520 142, 560 186 L 560 220 Z"
            fill="url(#cloud-left)"
          />
          <path
            d="M780 220 C 836 162, 916 144, 984 162 C 1038 118, 1136 106, 1212 132 C 1272 80, 1384 68, 1480 96 L 1480 220 Z"
            fill="url(#cloud-right)"
          />
        </svg>
      </div>

      {/* 7. Hand-painted Brush-Stroke Edge blending into Cream */}
      <div className="relative z-[23] -mb-px">
        <BrushDivider fill="#FFF6EF" position="bottom" variant="gentle" cosmicScatter />
      </div>
    </section>
  );
}
