import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { toPng } from 'html-to-image';
import {
  Heart,
  Moon,
  Sparkles,
  Leaf,
  ShieldCheck,
  Clock,
  Wind,
  Gift,
  RotateCcw,
  Download,
  Check,
  Flame,
  Mountain,
  Droplets,
} from 'lucide-react';
import {
  PRICES,
  formatINR,
  buildPersonalizedStory,
  getNeighbourSigns,
} from '../data/zodiac';
import { useCart } from '../context/CartContext';
import { BrushDivider, SparkleStar } from './StorybookElements';
import { CosmicParticles, ShootingStars, ZodiacWheelBg } from './CosmicLayer';
import { RevealOnScroll } from './RevealOnScroll';

const ELEMENT_ICON = {
  Fire: Flame,
  Earth: Mountain,
  Air: Wind,
  Water: Droplets,
};

const TRAIT_ICONS = [Heart, Moon, Sparkles];

const PULSE_POINTS = [
  {
    name: 'Wrists',
    tip: 'One gentle spritz, never rub.',
    viewBox: '0 0 120 120',
  },
  {
    name: 'Neck',
    tip: 'Warms the scent with your heartbeat.',
    viewBox: '120 0 120 120',
  },
  {
    name: 'Behind Ears',
    tip: 'Leaves a soft whisper as you turn.',
    viewBox: '240 0 120 120',
  },
];

const STAGE_VIEWS = [
  { id: 'bottle', label: 'Bottle' },
  { id: 'aura', label: 'Aura Orb' },
  { id: 'sign', label: 'Your Sign' },
];

export function ZodiacProductPage({ sign, firstName, skyMood, onTryAgain }) {
  const prefersReducedMotion = useReducedMotion();
  const { addItem } = useCart();

  const [size, setSize] = useState('30 ml');
  const [isGift, setIsGift] = useState(false);
  const [stageView, setStageView] = useState('bottle');
  const [bottleHovered, setBottleHovered] = useState(false);
  const [puffKey, setPuffKey] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [savedPng, setSavedPng] = useState(false);

  const buyBoxRef = useRef(null);
  const stageRef = useRef(null);

  const ElementIcon = ELEMENT_ICON[sign.element] || Flame;
  const isDarkStage = sign.darkCardText;
  const story = buildPersonalizedStory(sign, firstName, skyMood);
  const neighbours = getNeighbourSigns(sign);

  // Reset gallery view to Bottle when switching signs
  useEffect(() => {
    setStageView('bottle');
  }, [sign.id]);

  // Show compact sticky bottom buy bar once the main buy box scrolls out of view
  useEffect(() => {
    const el = buyBoxRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sign.id]);

  // Export a 1600x800 luxury landscape share card PNG with the bottle fully visible
  const handleShareCard = async () => {
    if (!stageRef.current || downloading) return;
    setDownloading(true);
    try {
      const prevView = stageView;
      if (prevView !== 'bottle') {
        setStageView('bottle');
        await new Promise((r) => setTimeout(r, 120));
      }

      const stageUrl = await toPng(stageRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        filter: (el) => !el.dataset?.exportSkip,
      });

      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = stageUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');

      // Deep night velvet cosmic card background
      const bg = ctx.createLinearGradient(0, 0, 1600, 800);
      bg.addColorStop(0, '#1E1052');
      bg.addColorStop(0.5, '#2B1B6E');
      bg.addColorStop(1, '#1E1052');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1600, 800);

      // Soft aura glow behind left bottle stage
      const glow = ctx.createRadialGradient(420, 400, 40, 420, 400, 460);
      glow.addColorStop(0, `${sign.auraColors[0]}88`);
      glow.addColorStop(0.6, `${sign.auraColors[1]}33`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1600, 800);

      // Gold luxury box border
      ctx.strokeStyle = 'rgba(232, 185, 74, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(44, 44, 1512, 712, 34);
      ctx.stroke();

      // Left side: Bottle stage snapshot
      const maxH = 656;
      const maxW = 640;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(76, (800 - dh) / 2, dw, dh, 28);
      ctx.clip();
      ctx.drawImage(img, 76, (800 - dh) / 2, dw, dh);
      ctx.restore();

      // Right side: Editorial story & scent details
      const rx = 76 + dw + 64;
      const rw = 1520 - rx;
      ctx.fillStyle = '#FFEDB3';
      ctx.font = '700 18px Nunito, sans-serif';
      ctx.fillText(`STARLORE · ${sign.name.toUpperCase()} · ${sign.dates.toUpperCase()}`, rx, 165);

      ctx.fillStyle = '#FFF6EF';
      ctx.font = '500 58px Fraunces, Georgia, serif';
      ctx.fillText(sign.perfume, rx, 238);

      ctx.fillStyle = '#E4DCF6';
      ctx.font = '600 22px Nunito, sans-serif';
      ctx.fillText(`Aura: ${sign.aura.word} (${sign.auraPhrase})`, rx, 290);

      // Aura colour dots
      sign.auraColors.forEach((hex, idx) => {
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.arc(rx + 14 + idx * 36, 336, 12, 0, Math.PI * 2);
        ctx.fill();
      });

      // Wrapped story text
      ctx.fillStyle = '#FFF6EF';
      ctx.font = '400 23px Nunito, sans-serif';
      const words = story.split(' ');
      let line = '';
      let y = 408;
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > rw && line) {
          ctx.fillText(line, rx, y);
          line = word;
          y += 36;
        } else {
          line = test;
        }
      }
      if (line) ctx.fillText(line, rx, y);

      // Notes & price footer
      ctx.fillStyle = '#FFEDB3';
      ctx.font = '600 20px Nunito, sans-serif';
      ctx.fillText(`Notes: ${sign.notes.join(' · ')}`, rx, 626);

      ctx.fillStyle = '#E4DCF6';
      ctx.font = '500 22px Fraunces, Georgia, serif';
      ctx.fillText(`${size} · ${formatINR(PRICES[size])}`, rx, 672);

      const link = document.createElement('a');
      link.download = `starlore-${sign.id}-${sign.perfume.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      if (prevView !== 'bottle') setStageView(prevView);
      setSavedPng(true);
      setTimeout(() => setSavedPng(false), 2600);
    } catch {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
      setSavedPng(true);
      setTimeout(() => setSavedPng(false), 2600);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="relative w-full bg-[#1E1052]">
      {/* ================================================================ */}
      {/* FULL-PAGE COSMIC SPLIT E-COMMERCE PRODUCT SECTION                */}
      {/* Left: Sticky Luxury Perfume Bottle Stage                         */}
      {/* Right: Scrollable Product Details, Aura, Oils, Magic & Wear      */}
      {/* ================================================================ */}
      <section className="relative min-h-screen pt-24 sm:pt-28 pb-16 lg:pb-24 px-4 sm:px-6 overflow-x-clip">
        {/* Painted cosmic sky & drifting nebula backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <img
            src="/images/hero-cosmos.webp"
            alt=""
            width="2400"
            height="1400"
            className="w-full h-full object-cover opacity-50 scale-105"
          />
          <img
            src="/images/galaxy-spiral.webp"
            alt=""
            width="720"
            height="720"
            className="absolute -top-24 -right-24 w-[420px] sm:w-[580px] opacity-30 mix-blend-screen animate-spin-very-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1E1052]/82 via-[#1E1052]/55 to-[#1E1052]/94" />
          <div className="absolute inset-0 cosmic-grain" />
          <CosmicParticles includeDust />
          <ShootingStars />
          <div className="absolute left-[22%] top-[36%] -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] opacity-16">
            <ZodiacWheelBg opacity="opacity-100" className="w-full h-full" />
          </div>
        </div>

        {/* 2-Column Luxury E-Commerce Split */}
        <div className="relative z-10 max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* ============================================================ */}
          {/* LEFT COLUMN (STICKY PRODUCT STAGE ON DESKTOP)                */}
          {/* ============================================================ */}
          <aside
            aria-label={`${sign.perfume} product showcase`}
            className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-4"
          >
            {/* Top Ribbon Label */}
            <div className="relative pt-3">
              <div className="relative z-30 flex justify-center -mb-4">
                <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#1E1052] text-[#FFEDB3] border border-[#E8B94A]/70 text-[11px] font-bold uppercase tracking-[0.16em] shadow-[0_10px_24px_-8px_rgba(30,16,82,0.75)]">
                  <SparkleStar className="w-3 h-3" color="#E8B94A" />
                  <span>Your Perfect Scent</span>
                  <SparkleStar className="w-3 h-3" color="#E8B94A" />
                </span>
              </div>

              {/* Deep sign-coloured ambient glow behind the product box */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[40px] blur-3xl opacity-60"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${sign.auraColors[0]} 0%, ${sign.auraColors[1]}77 52%, transparent 78%)`,
                }}
              />

              {/* Main Product Stage Frame */}
              <motion.div
                ref={stageRef}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => {
                  setBottleHovered(true);
                  setPuffKey((k) => k + 1);
                }}
                onMouseLeave={() => setBottleHovered(false)}
                className="relative z-10 w-full min-h-[440px] sm:min-h-[520px] lg:min-h-[580px] rounded-[32px] overflow-hidden flex flex-col items-center justify-between pt-9 pb-7 px-6"
                style={{
                  background: sign.zodiacCardBg,
                  boxShadow: `0 34px 80px -24px rgba(16, 8, 48, 0.72), 0 0 60px -16px ${sign.auraColors[0]}99`,
                }}
              >
                {/* Sky-mood glow overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: skyMood.overlay }}
                />

                {/* Thin gold inner box border (1px, 40% opacity) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#E8B94A]/40 z-20"
                />

                {/* Gift-box opening reveal animation on mount */}
                {!prefersReducedMotion && (
                  <div
                    data-export-skip="true"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
                  >
                    <motion.div
                      initial={{ y: '0%', opacity: 0.96 }}
                      animate={{ y: '-105%', opacity: 0 }}
                      transition={{ duration: 0.62, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 top-0 h-1/2 bg-[#1E1052] flex items-end justify-center"
                    >
                      <img
                        src="/images/gift-box-lid.svg"
                        alt=""
                        width="1080"
                        height="48"
                        className="w-full h-7 translate-y-3.5"
                      />
                    </motion.div>
                    <motion.div
                      initial={{ y: '0%', opacity: 0.96 }}
                      animate={{ y: '105%', opacity: 0 }}
                      transition={{ duration: 0.62, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-[#1E1052]"
                    />
                    <motion.div
                      initial={{ opacity: 0.95, scaleY: 0.1 }}
                      animate={{ opacity: 0, scaleY: 2.1 }}
                      transition={{ duration: 0.68, delay: 0.04, ease: 'easeOut' }}
                      className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 blur-2xl"
                      style={{
                        background:
                          'radial-gradient(ellipse at center, rgba(255, 246, 239, 0.98) 0%, rgba(232, 185, 74, 0.72) 42%, transparent 78%)',
                      }}
                    />
                  </div>
                )}

                {/* Spotlight cone from top */}
                <img
                  src="/images/spotlight-cone.svg"
                  alt=""
                  aria-hidden="true"
                  width="480"
                  height="560"
                  className="pointer-events-none select-none absolute -top-4 left-1/2 -translate-x-1/2 w-[92%] h-[92%] object-cover opacity-85"
                />

                {/* Animated sign constellation line-art */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-72 sm:h-72 opacity-60"
                >
                  {sign.constellation.lines.map(([fromIdx, toIdx], idx) => {
                    const a = sign.constellation.stars[fromIdx];
                    const b = sign.constellation.stars[toIdx];
                    return (
                      <motion.line
                        key={idx}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke="#E8B94A"
                        strokeWidth="0.95"
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.9 }}
                        transition={{
                          duration: 0.75,
                          delay: prefersReducedMotion ? 0 : 0.45 + idx * 0.09,
                        }}
                      />
                    );
                  })}
                  {sign.constellation.stars.map((star, idx) => (
                    <circle key={idx} cx={star.x} cy={star.y} r="1.9" fill="#FFEDB3" />
                  ))}
                </svg>

                {/* 3 Concentric Aura Rings in sign's colours */}
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
                  animate={{
                    scale: bottleHovered ? 1.08 : 1,
                    opacity: bottleHovered ? 1 : 0.84,
                  }}
                  transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.55 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[53%] w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] flex items-center justify-center"
                >
                  <div
                    className="absolute inset-4 rounded-full blur-3xl transition-opacity duration-500"
                    style={{
                      opacity: bottleHovered ? 0.95 : 0.68,
                      background: `radial-gradient(circle, ${sign.auraColors[0]}CC 0%, ${sign.auraColors[1]}77 48%, transparent 76%)`,
                    }}
                  />
                  <span
                    className="absolute inset-1 rounded-full border-[1.5px] border-dashed animate-spin-slow"
                    style={{ borderColor: sign.auraColors[0] }}
                  />
                  <span
                    className="absolute inset-8 rounded-full border-2 opacity-75 animate-spin-reverse-slow"
                    style={{
                      borderColor: sign.auraColors[1],
                      boxShadow: `0 0 24px ${sign.auraColors[1]}88`,
                    }}
                  />
                  <span
                    className="absolute inset-16 rounded-full border border-dashed opacity-85 animate-spin-slow"
                    style={{
                      borderColor: sign.auraColors[2] || '#E8B94A',
                      boxShadow: '0 0 18px rgba(232, 185, 74, 0.5)',
                    }}
                  />
                </motion.div>

                {/* Mist ribbon behind hero bottle */}
                <img
                  src="/images/mist-swirl.webp"
                  alt=""
                  aria-hidden="true"
                  width="768"
                  height="1024"
                  className={`pointer-events-none select-none absolute top-0 left-1/2 -translate-x-1/2 w-64 sm:w-72 opacity-55 mix-blend-screen ${
                    bottleHovered ? 'animate-mist-fast' : 'animate-mist'
                  }`}
                />

                {/* Orbiting sparkle & puff on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-mini-orbit"
                >
                  <SparkleStar className="w-4 h-4" color="#E8B94A" />
                </span>

                {!prefersReducedMotion && puffKey > 0 && stageView === 'bottle' && (
                  <div
                    key={puffKey}
                    data-export-skip="true"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                  >
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                      <motion.span
                        key={deg}
                        initial={{ x: 0, y: 0, scale: 0.3, opacity: 0.95 }}
                        animate={{
                          x: Math.cos((deg * Math.PI) / 180) * (82 + (i % 2) * 24),
                          y: Math.sin((deg * Math.PI) / 180) * (82 + (i % 2) * 24),
                          scale: [0.4, 1.15, 0],
                          opacity: [0.95, 0.85, 0],
                        }}
                        transition={{ duration: 0.82, ease: 'easeOut' }}
                        className="absolute"
                      >
                        <SparkleStar
                          className={i % 2 === 0 ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5'}
                          color={i % 2 === 0 ? '#E8B94A' : '#FFEDB3'}
                        />
                      </motion.span>
                    ))}
                  </div>
                )}

                {/* Active Stage Visual: Bottle / Aura Orb / Sign Character */}
                <div className="relative z-20 flex-1 w-full flex flex-col items-center justify-center pt-2">
                  <AnimatePresence mode="wait">
                    {stageView === 'bottle' && (
                      <motion.div
                        key="stage-bottle"
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col items-center justify-center"
                      >
                        <img
                          src={sign.heroBottleImage}
                          onError={(e) => {
                            e.currentTarget.src = sign.bottleImage;
                          }}
                          alt={`${sign.perfume} luxury glass perfume bottle for ${sign.name}`}
                          width="1200"
                          height="1600"
                          className="h-[310px] sm:h-[380px] lg:h-[420px] w-auto object-contain select-none animate-hero-bottle"
                          style={{
                            filter: bottleHovered
                              ? `drop-shadow(0 0 36px ${sign.auraColors[0]}) drop-shadow(0 22px 34px rgba(30, 16, 82, 0.42))`
                              : `drop-shadow(0 0 22px rgba(255, 237, 179, 0.55)) drop-shadow(0 18px 28px rgba(30, 16, 82, 0.34))`,
                          }}
                        />
                        {/* Soft fluffy cloud pillow beneath the bottle */}
                        <svg
                          viewBox="0 0 260 54"
                          aria-hidden="true"
                          className="-mt-7 w-52 sm:w-64 h-auto opacity-92 pointer-events-none"
                        >
                          <path
                            d="M28 46 C 12 46, 8 31, 24 27 C 28 14, 52 10, 68 18 C 82 6, 118 4, 136 14 C 154 4, 186 8, 198 20 C 218 14, 240 22, 238 36 C 238 45, 226 46, 214 46 Z"
                            fill="#FFF6EF"
                            fillOpacity="0.92"
                          />
                        </svg>
                      </motion.div>
                    )}

                    {stageView === 'aura' && (
                      <motion.div
                        key="stage-aura"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.45 }}
                        className="relative w-[290px] h-[290px] sm:w-[350px] sm:h-[350px] flex items-center justify-center"
                      >
                        <img
                          src={sign.auraOrbImage}
                          alt={`${sign.name} luminous glowing aura orb`}
                          width="900"
                          height="900"
                          className="w-full h-full object-contain animate-aura-pulse drop-shadow-[0_18px_40px_rgba(91,63,184,0.3)]"
                        />
                        <img
                          src={sign.heroBottleImage}
                          onError={(e) => {
                            e.currentTarget.src = sign.bottleImage;
                          }}
                          alt=""
                          aria-hidden="true"
                          width="1200"
                          height="1600"
                          className="pointer-events-none absolute h-[200px] sm:h-[235px] w-auto object-contain opacity-84 animate-hero-bottle"
                        />
                      </motion.div>
                    )}

                    {stageView === 'sign' && (
                      <motion.div
                        key="stage-sign"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.45 }}
                        className="flex flex-col items-center gap-4"
                      >
                        <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden ring-4 ring-[#FFF6EF]/90 shadow-[0_22px_50px_-14px_rgba(30,16,82,0.45)] bg-[#FFF6EF]">
                          <img
                            src={sign.signImage}
                            alt={`${sign.name} illustrated zodiac medallion`}
                            width="720"
                            height="720"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <p
                          className={`text-xs font-bold uppercase tracking-[0.14em] ${
                            isDarkStage ? 'text-[#FFEDB3]' : 'text-[#2B1B6E]'
                          }`}
                        >
                          {sign.symbol} {sign.name} · {sign.dates}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Gold Engraved Label Plate */}
                <div
                  className="relative z-20 mt-2 px-6 py-2 rounded-full border border-[#E8B94A]/75 shadow-[0_10px_24px_-12px_rgba(30,16,82,0.5)]"
                  style={{
                    background:
                      'linear-gradient(135deg, #FFF3CC 0%, #E8B94A 48%, #F8DC88 100%)',
                  }}
                >
                  <span className="font-serif-display text-base sm:text-lg font-medium text-[#1E1052] tracking-[-0.01em]">
                    {sign.perfume}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* E-Commerce Gallery Switcher Pills below the sticky product stage */}
            <div
              role="tablist"
              aria-label="Product gallery views"
              className="grid grid-cols-3 gap-2.5"
            >
              {STAGE_VIEWS.map((tab) => {
                const active = stageView === tab.id;
                const thumbSrc =
                  tab.id === 'bottle'
                    ? sign.heroBottleImage
                    : tab.id === 'aura'
                    ? sign.auraOrbImage
                    : sign.signImage;

                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStageView(tab.id)}
                    className={`rounded-2xl px-3 py-2.5 flex items-center justify-center gap-2.5 border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#FFF6EF] text-[#2B1B6E] border-[#E8B94A] shadow-[0_10px_24px_-10px_rgba(232,185,74,0.55)]'
                        : 'bg-white/10 text-[#E4DCF6] border-white/15 hover:bg-white/16'
                    }`}
                  >
                    <span
                      className="w-8 h-8 rounded-full overflow-hidden shrink-0 flex items-center justify-center p-0.5"
                      style={{ background: sign.cardGradient }}
                    >
                      <img
                        src={thumbSrc}
                        onError={(e) => {
                          e.currentTarget.src = sign.bottleImage;
                        }}
                        alt=""
                        aria-hidden="true"
                        width="32"
                        height="32"
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <span className="text-xs font-bold whitespace-nowrap">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* ============================================================ */}
          {/* RIGHT COLUMN (SCROLLABLE E-COMMERCE PRODUCT INFORMATION)     */}
          {/* ============================================================ */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. HERO BUY BOX & SIGN HEADER */}
            <motion.div
              ref={buyBoxRef}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[30px] bg-[#FFF6EF] text-[#2B1B6E] p-6 sm:p-8 shadow-[0_26px_60px_-22px_rgba(10,5,32,0.72)] border border-white space-y-6"
            >
              {/* Sign Medallion + Chips Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#2B1B6E]/10">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#E8B94A]/70 shadow-xs shrink-0">
                    <img
                      src={sign.signImage}
                      alt={`${sign.name} zodiac medallion`}
                      width="96"
                      height="96"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="eyebrow !text-[#5B3FB8]">
                      {sign.symbol} {sign.name} · {sign.dates}
                    </p>
                    <p className="text-xs font-semibold text-[#5E5A78] mt-0.5">
                      {skyMood.label} Edition
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#E4DCF6]/75 text-[#2B1B6E]">
                    <ElementIcon className="w-3.5 h-3.5 text-[#5B3FB8]" />
                    <span>{sign.element}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#FFEDB3]/80 text-[#2B1B6E]">
                    <SparkleStar className="w-3 h-3" color="#5B3FB8" />
                    <span>Ruled by {sign.planet}</span>
                  </span>
                </div>
              </div>

              {/* Perfume Title, Price & Blurb */}
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <h1 className="!text-[clamp(2rem,3.6vw,2.75rem)] !text-left leading-tight">
                    {sign.perfume}
                  </h1>
                  <p className="text-[15px] text-[#5E5A78] mt-1.5 max-w-[460px]">
                    {sign.blurb}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <span className="font-serif-display text-3xl text-[#2B1B6E]">
                    {formatINR(PRICES[size])}
                  </span>
                  <span className="block text-[11px] font-semibold text-[#5E5A78]">
                    Eau de Parfum · {size}
                  </span>
                </div>
              </div>

              {/* Top / Heart / Base Quick Note Chips */}
              <div className="flex flex-wrap gap-2">
                {sign.oils.map((oil) => (
                  <span
                    key={oil.name}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#2B1B6E]/10 text-xs font-semibold text-[#2B1B6E] shadow-2xs"
                  >
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#5B3FB8]">
                      {oil.tier}:
                    </span>
                    <span>{oil.name}</span>
                  </span>
                ))}
              </div>

              {/* Size Selector Cards (30 ml / 50 ml) */}
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1B6E]">
                  Choose Size
                </p>
                <div
                  role="radiogroup"
                  aria-label="Bottle size"
                  className="grid grid-cols-2 gap-3"
                >
                  {[
                    { opt: '30 ml', note: 'Travel-friendly', badge: null },
                    { opt: '50 ml', note: 'Refillable keepsake', badge: 'Most Loved' },
                  ].map((item) => {
                    const active = size === item.opt;
                    return (
                      <button
                        key={item.opt}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSize(item.opt)}
                        className={`relative rounded-2xl p-3.5 text-left transition-all cursor-pointer border-2 ${
                          active
                            ? 'bg-[#E4DCF6]/65 border-[#5B3FB8] shadow-xs'
                            : 'bg-white border-[#2B1B6E]/10 hover:border-[#5B3FB8]/45'
                        }`}
                      >
                        {item.badge && (
                          <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-[#1E1052] text-[#FFEDB3] text-[9px] font-bold uppercase tracking-[0.12em]">
                            {item.badge}
                          </span>
                        )}
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-bold text-sm text-[#2B1B6E]">{item.opt}</span>
                          <span className="font-serif-display text-lg text-[#5B3FB8]">
                            {formatINR(PRICES[item.opt])}
                          </span>
                        </div>
                        <span className="block text-[11px] text-[#5E5A78] mt-0.5">
                          {item.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gift-Box Checkbox inside Buy Box */}
              <label className="rounded-2xl bg-white/90 border border-[#E8B94A]/55 px-4 py-3 flex items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => setIsGift(e.target.checked)}
                    className="w-4.5 h-4.5 rounded accent-[#5B3FB8] shrink-0"
                  />
                  <div className="w-9 h-9 rounded-xl bg-[#FFEDB3] flex items-center justify-center shrink-0">
                    <Gift className="w-4.5 h-4.5 text-[#5B3FB8]" />
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-[#2B1B6E]">
                      Make it a gift
                    </span>
                    <span className="block text-[11px] text-[#5E5A78]">
                      Free starry box wrapped with a gold satin ribbon.
                    </span>
                  </div>
                </div>
                <svg viewBox="0 0 64 32" aria-hidden="true" className="w-12 h-6 shrink-0">
                  <path
                    d="M32 16 C22 5, 9 6, 9 15 C9 22, 22 22, 32 16 Z"
                    fill="#FFEDB3"
                    stroke="#E8B94A"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M32 16 C42 5, 55 6, 55 15 C55 22, 42 22, 32 16 Z"
                    fill="#FFEDB3"
                    stroke="#E8B94A"
                    strokeWidth="1.8"
                  />
                  <circle cx="32" cy="16" r="3.8" fill="#E8B94A" />
                </svg>
              </label>

              {/* Primary Add to Bag + Share Card Row */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={(e) =>
                    addItem(sign, size, e, { openDrawerAfterFlight: true, isGift })
                  }
                  className="btn-primary btn-shimmer flex-1 min-w-[200px]"
                >
                  <SparkleStar className="w-4 h-4 btn-sparkle" />
                  <span>Add to Bag · {formatINR(PRICES[size])}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareCard}
                  disabled={downloading}
                  className="btn-secondary !px-5 text-sm"
                >
                  {savedPng ? (
                    <>
                      <Check className="w-4 h-4 text-[#5B3FB8]" />
                      <span>Saved!</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span>{downloading ? 'Saving…' : 'Share Card'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* 3 Trust Badges */}
              <div className="pt-2 border-t border-[#2B1B6E]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#5E5A78]">
                <span className="inline-flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-[#5B3FB8]" />
                  Natural Essential Oils
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#5B3FB8]" />
                  Cruelty-Free
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#5B3FB8]" />
                  Skin-Safe
                </span>
              </div>
            </motion.div>

            {/* 2. YOUR STORY (Personalized Fairy Tale) */}
            <RevealOnScroll>
              <section
                aria-label="Your Story"
                className="relative overflow-hidden rounded-[28px] p-6 sm:p-8 shadow-[0_22px_50px_-22px_rgba(10,5,32,0.65)] border border-white/75"
                style={{ background: sign.cardGradient }}
              >
                <img
                  src={`/images/constellation-${sign.id}.svg`}
                  alt=""
                  aria-hidden="true"
                  width="100"
                  height="100"
                  loading="lazy"
                  className="pointer-events-none absolute -top-2 -right-2 w-28 h-28 opacity-35"
                />
                <p className="eyebrow !text-[#2B1B6E]/75 mb-2">Your Story</p>
                <p className="font-serif-display text-lg sm:text-[1.22rem] text-[#2B1B6E] leading-relaxed relative z-10">
                  {story}
                </p>
              </section>
            </RevealOnScroll>

            {/* 3. YOUR AURA (3 Traits + 3 Colour Swatches + Orb Preview) */}
            <RevealOnScroll>
              <section
                id="your-aura"
                aria-label="Your Aura"
                className="relative overflow-hidden rounded-[28px] bg-[#FFF6EF] p-6 sm:p-8 shadow-[0_22px_50px_-22px_rgba(10,5,32,0.65)] border border-white space-y-6"
              >
                <img
                  src={`/images/constellation-${sign.id}.svg`}
                  alt=""
                  aria-hidden="true"
                  width="100"
                  height="100"
                  loading="lazy"
                  className="pointer-events-none absolute top-4 right-4 w-28 h-28 opacity-20"
                />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="eyebrow">Your Aura</p>
                    <h2 className="!text-left !text-[1.9rem] mt-1">{sign.aura.word}</h2>
                  </div>

                  {/* Mini glowing aura orb button that also focuses the left stage */}
                  <button
                    type="button"
                    onClick={() => setStageView('aura')}
                    className="group inline-flex items-center gap-2.5 pr-4 pl-2 py-1.5 rounded-full bg-white border border-[#2B1B6E]/10 shadow-xs hover:border-[#5B3FB8] transition-colors cursor-pointer"
                  >
                    <img
                      src={sign.auraOrbImage}
                      alt={`${sign.name} aura orb`}
                      width="40"
                      height="40"
                      loading="lazy"
                      className="w-9 h-9 object-contain"
                    />
                    <span className="text-xs font-bold text-[#2B1B6E] group-hover:text-[#5B3FB8]">
                      View Aura Orb
                    </span>
                  </button>
                </div>

                {/* 3 Aura Trait Rows */}
                <div className="space-y-3">
                  {sign.aura.traits.map((trait, idx) => {
                    const Icon = TRAIT_ICONS[idx % TRAIT_ICONS.length];
                    return (
                      <div
                        key={trait.name}
                        className="rounded-2xl bg-white/85 px-4 py-3.5 flex items-center gap-3.5 border border-[#2B1B6E]/8"
                      >
                        <div
                          className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center text-[#2B1B6E]"
                          style={{ backgroundColor: `${sign.auraColors[idx]}88` }}
                        >
                          <Icon className="w-4.5 h-4.5" />
                        </div>
                        <div>
                          <h3 className="font-serif-display text-lg text-[#2B1B6E] leading-tight">
                            {trait.name}
                          </h3>
                          <p className="text-sm text-[#5E5A78]">{trait.line}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3 Named Aura-Colour Swatches */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {sign.aura.colors.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="rounded-2xl bg-white/85 p-3.5 border border-[#2B1B6E]/8 space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-7 h-7 rounded-full shrink-0 ring-2 ring-white shadow-sm"
                          style={{
                            backgroundColor: swatch.hex,
                            boxShadow: `0 6px 14px -4px ${swatch.hex}`,
                          }}
                        />
                        <span className="font-serif-display text-sm font-medium text-[#2B1B6E]">
                          {swatch.name}
                        </span>
                      </div>
                      <p className="text-xs text-[#5E5A78] leading-snug">{swatch.meaning}</p>
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>

            {/* 4. MADE FROM NATURE (Visual Note Pyramid + 3 Oil Cards + Longevity/Sillage Meters) */}
            <RevealOnScroll>
              <section
                aria-label="Made From Nature"
                className="relative overflow-hidden rounded-[28px] bg-[#FFF6EF] p-6 sm:p-8 shadow-[0_22px_50px_-22px_rgba(10,5,32,0.65)] border border-white space-y-6"
              >
                <div>
                  <p className="eyebrow">What&apos;s Inside</p>
                  <h2 className="!text-left !text-[1.9rem] mt-1">Made From Nature</h2>
                </div>

                {/* Visual 3-Tier Note Pyramid */}
                <div className="flex flex-col items-center gap-2 py-1">
                  {sign.oils.map((oil, idx) => {
                    const widths = ['w-full sm:w-[62%]', 'w-full sm:w-[80%]', 'w-full'];
                    return (
                      <div
                        key={oil.name}
                        className={`${widths[idx]} rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 border border-[#E8B94A]/35`}
                        style={{
                          background: `linear-gradient(90deg, ${sign.auraColors[idx]}36 0%, rgba(255,255,255,0.92) 100%)`,
                        }}
                      >
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5B3FB8]">
                          {oil.tier}
                        </span>
                        <span className="font-serif-display text-base text-[#2B1B6E]">
                          {oil.name}
                        </span>
                        <span className="text-xs text-[#5E5A78] hidden xs:inline sm:inline">
                          {oil.scentTag}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* 3 Painterly Botanical Oil Ingredient Cards */}
                <div className="space-y-3">
                  {sign.oils.map((oil, idx) => (
                    <article
                      key={oil.name}
                      className="rounded-2xl bg-white p-4 border border-[#2B1B6E]/8 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
                    >
                      <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-1 rounded-full blur-md opacity-55"
                          style={{
                            background: `radial-gradient(circle, ${sign.auraColors[idx]} 0%, transparent 74%)`,
                          }}
                        />
                        <img
                          src={oil.icon}
                          alt={`${oil.name} botanical illustration`}
                          width="500"
                          height="500"
                          loading="lazy"
                          className="relative z-10 w-18 h-18 object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                          <h3 className="font-serif-display text-xl text-[#2B1B6E]">
                            {oil.name}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#FFEDB3]/85 text-[#2B1B6E] text-[11px] font-bold">
                            {oil.scentTag}
                          </span>
                        </div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#5B3FB8] mt-0.5">
                          {oil.origin}
                        </p>
                        <p className="text-sm text-[#5E5A78] mt-1">{oil.feel}</p>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Glowing Longevity & Sillage Meters */}
                <div className="rounded-2xl bg-[#1E1052] text-[#FFF6EF] p-5 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#E4DCF6]">
                        <Clock className="w-4 h-4 text-[#E8B94A]" />
                        Lasts about {sign.longevity}
                      </span>
                      <span className="text-xs font-bold text-[#FFEDB3]">Eau de Parfum</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/14 overflow-hidden p-0.5">
                      <motion.div
                        initial={prefersReducedMotion ? false : { width: 0 }}
                        whileInView={{ width: `${sign.longevityPct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${sign.auraColors[0]} 0%, #E8B94A 100%)`,
                          boxShadow: '0 0 14px rgba(232, 185, 74, 0.65)',
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#E4DCF6]">
                        <Wind className="w-4 h-4 text-[#E8B94A]" />
                        Sillage (Projection)
                      </span>
                      <span className="text-xs font-bold text-[#FFEDB3]">{sign.sillage}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/14 overflow-hidden p-0.5">
                      <motion.div
                        initial={prefersReducedMotion ? false : { width: 0 }}
                        whileInView={{ width: `${sign.sillagePct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${sign.auraColors[1]} 0%, #F6D3E8 55%, #FFEDB3 100%)`,
                          boxShadow: `0 0 14px ${sign.auraColors[0]}99`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </section>
            </RevealOnScroll>

            {/* 5. HOW IT LIFTS YOUR AURA (Figure + 3-Step Flow + Best For Chips) */}
            <RevealOnScroll>
              <section
                aria-label="How It Lifts Your Aura"
                className="relative overflow-hidden rounded-[28px] p-6 sm:p-8 shadow-[0_22px_50px_-22px_rgba(10,5,32,0.65)] border border-white/80 space-y-6"
                style={{ background: sign.cardGradient }}
              >
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  {/* Small cartoon figure inside glowing rotating aura ring */}
                  <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full blur-xl opacity-80"
                      style={{
                        background: `radial-gradient(circle, ${sign.auraColors[0]} 0%, ${sign.auraColors[1]}77 56%, transparent 78%)`,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed animate-spin-slow"
                      style={{ borderColor: sign.accentHex }}
                    />
                    <div className="relative z-10 w-26 h-26 rounded-full bg-[#FFF6EF]/92 p-1.5 shadow-sm overflow-hidden flex items-center justify-center">
                      <img
                        src={sign.figureImage}
                        onError={(e) => {
                          e.currentTarget.src = sign.signImage;
                        }}
                        alt={`${sign.name} illustrated character`}
                        width="600"
                        height="600"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="text-center sm:text-left">
                    <p className="eyebrow !text-[#2B1B6E]/75">The Magic</p>
                    <h2 className="!text-[1.85rem] sm:!text-left mt-1">
                      How It Lifts Your Aura
                    </h2>
                  </div>
                </div>

                {/* 3-Step Note → Effect Flow */}
                <div className="space-y-2.5">
                  {sign.effects.map((item, idx) => (
                    <div
                      key={item.note}
                      className="rounded-2xl bg-[#FFF6EF]/88 px-4 py-3.5 border border-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#2B1B6E] self-start sm:self-center shrink-0"
                        style={{ backgroundColor: `${sign.auraColors[idx]}75` }}
                      >
                        <SparkleStar className="w-3 h-3" color="#2B1B6E" />
                        <span>{item.note}</span>
                      </span>
                      <span className="font-serif-display text-base sm:text-lg text-[#2B1B6E] sm:text-right">
                        {item.effect}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Best For chips */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {[
                    { label: 'When', value: sign.wear.when },
                    { label: 'Mood', value: sign.wear.mood },
                    { label: 'Moment', value: sign.wear.moment },
                  ].map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF6EF]/90 border border-[#2B1B6E]/10 text-xs"
                    >
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#5B3FB8]">
                        {chip.label}
                      </span>
                      <span className="font-semibold text-[#2B1B6E]">{chip.value}</span>
                    </span>
                  ))}
                </div>

                <p className="text-[11px] text-[#4E4968]">
                  Aura notes are for fun and inspiration.
                </p>
              </section>
            </RevealOnScroll>

            {/* 6. HOW TO WEAR · THREE PULSE POINTS */}
            <RevealOnScroll>
              <section
                aria-label="Wear It Your Way"
                className="rounded-[28px] bg-[#FFF6EF] p-6 sm:p-8 shadow-[0_22px_50px_-22px_rgba(10,5,32,0.65)] border border-white space-y-5"
              >
                <div>
                  <p className="eyebrow">Wear It Your Way</p>
                  <h2 className="!text-left !text-[1.75rem] mt-1">Three Pulse Points</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {PULSE_POINTS.map((point) => (
                    <div
                      key={point.name}
                      className="rounded-2xl bg-white p-4 border border-[#2B1B6E]/8 flex flex-col items-center text-center space-y-2"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#FFF6EF] p-1 overflow-hidden flex items-center justify-center">
                        <svg viewBox={point.viewBox} aria-hidden="true" className="w-full h-full">
                          <image href="/images/pulse-points.svg" width="360" height="120" />
                        </svg>
                      </div>
                      <h3 className="font-serif-display text-base text-[#2B1B6E]">
                        {point.name}
                      </h3>
                      <p className="text-xs text-[#5E5A78]">{point.tip}</p>
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Brush-stroke divider into Cream Cross-Sell Band */}
      <div className="relative z-10 -mb-px">
        <BrushDivider fill="#FFF6EF" position="bottom" variant="gentle" cosmicScatter />
      </div>

      {/* ================================================================ */}
      {/* FULL-WIDTH CLOSING BAND: "MEET YOUR NEIGHBOURS" + TRY AGAIN      */}
      {/* ================================================================ */}
      <section className="relative z-10 bg-[#FFF6EF] pt-[72px] lg:pt-[96px] pb-28 px-6 overflow-hidden">
        <img
          src={`/images/constellation-${sign.id}.svg`}
          alt=""
          aria-hidden="true"
          width="100"
          height="100"
          loading="lazy"
          className="pointer-events-none select-none absolute top-10 right-10 w-48 h-48 opacity-20"
        />

        <div className="relative z-10 max-w-[1120px] mx-auto">
          <RevealOnScroll className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-center sm:text-left">
            <div className="space-y-2">
              <p className="eyebrow">Loved by your element · {sign.element}</p>
              <h2 className="sm:!text-left">Meet Your Neighbours</h2>
            </div>
            <Link to="/scents" className="btn-secondary !h-[44px] !px-5 text-sm mx-auto sm:mx-0">
              See All Scents
            </Link>
          </RevealOnScroll>

          <div className="zodiac-rail flex gap-6 overflow-x-auto pb-5 pt-2 snap-x snap-mandatory">
            {neighbours.map((other) => (
              <Link
                key={other.id}
                to={`/find?sign=${other.id}`}
                className="group snap-start shrink-0 w-[240px] sm:w-[258px] rounded-[28px] p-6 text-center shadow-[0_18px_40px_-20px_rgba(91,63,184,0.34)] card-shimmer flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5"
                style={{ background: other.cardGradient }}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.12em] text-[#2B1B6E]/75 mb-3">
                    <span>
                      {other.symbol} {other.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFF6EF]/75 text-[10px]">
                      {other.element}
                    </span>
                  </div>

                  <div className="relative mx-auto h-40 flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute w-32 h-32 rounded-full blur-xl opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle, #FFF6EF 12%, ${other.auraColors[0]}CC 58%, transparent 80%)`,
                      }}
                    />
                    <img
                      src={other.heroBottleImage}
                      onError={(e) => {
                        e.currentTarget.src = other.bottleImage;
                      }}
                      alt={`${other.perfume} bottle for ${other.name}`}
                      width="1200"
                      height="1600"
                      loading="lazy"
                      className="relative z-10 h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_12px_20px_rgba(43,27,110,0.26)]"
                    />
                  </div>

                  <h3 className="mt-3 font-serif-display text-xl text-[#2B1B6E]">
                    {other.perfume}
                  </h3>
                  <p className="text-xs text-[#5E5A78] mt-1">{other.notes.join(' · ')}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#2B1B6E]/10 flex items-center justify-between text-sm">
                  <span className="font-serif-display text-lg text-[#2B1B6E]">
                    {formatINR(PRICES['30 ml'])}
                  </span>
                  <span className="font-semibold text-[#5B3FB8] group-hover:underline">
                    Explore →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <RevealOnScroll className="mt-14 pt-10 border-t border-[#2B1B6E]/10 text-center space-y-4">
            <p className="font-serif-display text-2xl text-[#2B1B6E]">
              Not your sign? Try another.
            </p>
            <button type="button" onClick={onTryAgain} className="btn-secondary">
              <RotateCcw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </RevealOnScroll>
        </div>
      </section>

      {/* ================================================================ */}
      {/* STICKY BOTTOM BUY BAR (appears once Buy Box scrolls out of view) */}
      {/* ================================================================ */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 96, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 96, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label="Quick purchase bar"
            className="fixed bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-6 z-40 pointer-events-none flex justify-center"
          >
            <div className="pointer-events-auto w-full max-w-[820px] rounded-full bg-[#1E1052]/95 backdrop-blur-md border border-[#E8B94A]/45 shadow-[0_20px_50px_-14px_rgba(16,8,48,0.75)] px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2.5 sm:gap-4">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div
                  className="relative w-11 h-11 rounded-full shrink-0 flex items-center justify-center p-1 ring-1 ring-[#E8B94A]/60"
                  style={{ background: sign.cardGradient }}
                >
                  <img
                    src={sign.heroBottleImage}
                    onError={(e) => {
                      e.currentTarget.src = sign.bottleImage;
                    }}
                    alt=""
                    aria-hidden="true"
                    width="44"
                    height="44"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-serif-display text-sm sm:text-base text-[#FFF6EF] truncate leading-tight">
                    {sign.perfume}
                  </p>
                  <p className="hidden sm:block text-[11px] text-[#E4DCF6]/80">
                    {sign.name} · {sign.aura.word}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                <div
                  role="radiogroup"
                  aria-label="Quick bottle size"
                  className="inline-flex rounded-full bg-white/10 p-0.5 border border-white/15"
                >
                  {Object.keys(PRICES).map((opt) => {
                    const active = size === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSize(opt)}
                        className={`px-2.5 sm:px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFEDB3] text-[#1E1052]'
                            : 'text-[#E4DCF6] hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <span className="hidden sm:inline font-serif-display text-lg text-[#FFEDB3]">
                  {formatINR(PRICES[size])}
                </span>

                <button
                  type="button"
                  onClick={(e) =>
                    addItem(sign, size, e, { openDrawerAfterFlight: true, isGift })
                  }
                  className="btn-primary !h-[40px] sm:!h-[44px] !px-4 sm:!px-5 text-xs sm:text-sm"
                >
                  <SparkleStar className="w-3.5 h-3.5 btn-sparkle hidden sm:block" />
                  <span>Add to Bag</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
