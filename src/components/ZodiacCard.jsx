import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { toPng } from 'html-to-image';
import { Download, RotateCcw, Check, Flame, Mountain, Wind, Droplets } from 'lucide-react';
import { PRICES, formatINR, buildPersonalizedStory } from '../data/zodiac';
import { useCart } from '../context/CartContext';
import { SparkleStar } from './StorybookElements';

const ELEMENT_ICON = {
  Fire: Flame,
  Earth: Mountain,
  Air: Wind,
  Water: Droplets,
};

const NOTE_TIERS = ['Top', 'Heart', 'Base'];

export function ZodiacCard({
  sign,
  firstName,
  skyMood,
  onTryAgain,
  size: controlledSize,
  onSizeChange,
  isGift = false,
  showTryAgain = true,
  compactForFold = false,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { addItem } = useCart();

  const [internalSize, setInternalSize] = useState('30 ml');
  const size = controlledSize || internalSize;
  const setSize = onSizeChange || setInternalSize;
  const [bottleHovered, setBottleHovered] = useState(false);
  const [puffKey, setPuffKey] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [savedPng, setSavedPng] = useState(false);

  const ElementIcon = ELEMENT_ICON[sign.element] || Flame;
  const isDark = sign.darkCardText;
  const story = buildPersonalizedStory(sign, firstName, skyMood);

  // Export an exact 1600x800 landscape luxury perfume-box PNG with the bottle fully visible
  const handleShareCard = async () => {
    if (!cardRef.current || downloading) return;
    setDownloading(true);
    try {
      const node = cardRef.current;
      const rawDataUrl = await toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
        filter: (el) => !el.dataset?.exportSkip,
      });

      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = rawDataUrl;
      });

      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');

      // Deep velvet night backdrop with soft sign-coloured radial aura behind the horizontal box
      const bgGrad = ctx.createLinearGradient(0, 0, 1600, 800);
      bgGrad.addColorStop(0, '#1E1052');
      bgGrad.addColorStop(0.5, '#2B1B6E');
      bgGrad.addColorStop(1, '#1E1052');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1600, 800);

      const glow = ctx.createRadialGradient(540, 400, 40, 540, 400, 520);
      glow.addColorStop(0, `${sign.auraColors[0]}88`);
      glow.addColorStop(0.6, `${sign.auraColors[1]}33`);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1600, 800);

      // Fit card cleanly inside 1504x720 keeping crisp landscape aspect ratio
      const maxW = 1504;
      const maxH = 720;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = (1600 - drawW) / 2;
      const dy = (800 - drawH) / 2;

      ctx.drawImage(img, dx, dy, drawW, drawH);

      const finalUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `starlore-${sign.id}-scent-box.png`;
      link.href = finalUrl;
      link.click();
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

  const titleColor = isDark ? 'text-[#FFF6EF]' : 'text-[#2B1B6E]';
  const bodyColor = isDark ? 'text-[#E4DCF6]' : 'text-[#4B4568]';
  const eyebrowColor = isDark ? 'text-[#FFEDB3]/90' : 'text-[#5E5A78]';
  const chipBg = isDark
    ? 'bg-white/14 text-[#FFF6EF] border-white/18'
    : 'bg-[#FFF6EF]/82 text-[#2B1B6E] border-[#2B1B6E]/12';
  const innerPanelBg = isDark
    ? 'bg-[#150A3B]/62 border-white/14'
    : 'bg-[#FFF6EF]/80 border-white/85';

  const revealLine = (delay) =>
    prefersReducedMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <div className="flex flex-col items-center gap-7 w-full">
      {/* Luxury Horizontal Perfume-Box Wrapper */}
      <div className="relative w-full max-w-[1080px] pt-4">
        {/* Deep outer glow shadow in the sign's colours */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-[44px] blur-3xl opacity-65 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 26% 50%, ${sign.auraColors[0]} 0%, transparent 56%), radial-gradient(circle at 78% 45%, ${sign.auraColors[1]} 0%, transparent 58%), radial-gradient(circle at 50% 85%, ${sign.auraColors[2]} 0%, transparent 65%)`,
          }}
        />

        {/* Top Satin Ribbon Tab: "Your Perfect Scent" */}
        <div className="relative z-30 flex justify-center -mb-4">
          <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#1E1052] text-[#FFEDB3] border border-[#E8B94A]/70 text-[11px] font-bold uppercase tracking-[0.16em] shadow-[0_10px_24px_-8px_rgba(30,16,82,0.75)]">
            <SparkleStar className="w-3 h-3" color="#E8B94A" />
            <span>Your Perfect Scent</span>
            <SparkleStar className="w-3 h-3" color="#E8B94A" />
          </span>
        </div>

        {/* Main Horizontal Luxury Gift-Box Card (~1080x520 desktop, slightly tighter when opening full product page) */}
        <motion.article
          ref={cardRef}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          aria-label={`${sign.name} — ${sign.perfume} luxury perfume card`}
          className={`relative z-10 w-full ${
            compactForFold ? 'min-h-[450px] lg:min-h-[470px]' : 'min-h-[520px]'
          } rounded-[32px] overflow-hidden flex flex-col sm:flex-row`}
          style={{
            background: sign.zodiacCardBg,
            boxShadow: `0 34px 80px -24px rgba(16, 8, 48, 0.72), 0 0 60px -16px ${sign.auraColors[0]}99`,
          }}
        >
          {/* Sky-mood atmospheric glow layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{ background: skyMood.overlay }}
          />

          {/* Thin gold inner border (1px, 40% opacity) like a luxury perfume box lid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[22px] border border-[#E8B94A]/40 z-20"
          />

          {/* Gift-box lid opening reveal overlay (splits apart & pours golden light on mount) */}
          {!prefersReducedMotion && (
            <div
              data-export-skip="true"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
            >
              {/* Top lid half sliding upward */}
              <motion.div
                initial={{ y: '0%', opacity: 0.96 }}
                animate={{ y: '-105%', opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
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

              {/* Bottom lid half sliding downward */}
              <motion.div
                initial={{ y: '0%', opacity: 0.96 }}
                animate={{ y: '105%', opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 bottom-0 h-1/2 bg-[#1E1052]"
              />

              {/* Pouring golden light flash from center seam */}
              <motion.div
                initial={{ opacity: 0.95, scaleY: 0.08 }}
                animate={{ opacity: 0, scaleY: 2.2 }}
                transition={{ duration: 0.72, delay: 0.05, ease: 'easeOut' }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(255, 246, 239, 0.98) 0%, rgba(232, 185, 74, 0.72) 42%, transparent 78%)',
                }}
              />
            </div>
          )}

          {/* ========================================================== */}
          {/* LEFT HALF (~45%): THE BOTTLE STAGE                         */}
          {/* ========================================================== */}
          <div
            onMouseEnter={() => {
              setBottleHovered(true);
              setPuffKey((k) => k + 1);
            }}
            onMouseLeave={() => setBottleHovered(false)}
            className={`relative z-10 w-full sm:w-[45%] ${
              compactForFold ? 'min-h-[320px] sm:min-h-[460px]' : 'min-h-[340px] sm:min-h-[520px]'
            } flex flex-col items-center justify-between pt-7 pb-6 px-6 overflow-hidden`}
          >
            {/* Subtle luminous stage backdrop separation */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: isDark
                  ? 'radial-gradient(circle at 50% 45%, rgba(255, 237, 179, 0.14) 0%, rgba(20, 10, 56, 0.25) 75%)'
                  : 'radial-gradient(circle at 50% 46%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 246, 239, 0.08) 70%)',
              }}
            />

            {/* Spotlight cone shining down from top */}
            <img
              src="/images/spotlight-cone.svg"
              alt=""
              aria-hidden="true"
              width="480"
              height="560"
              className="pointer-events-none select-none absolute -top-4 left-1/2 -translate-x-1/2 w-[92%] h-[92%] object-cover opacity-85"
            />

            {/* Sign's Constellation in animated gold line-art behind bottle */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-72 sm:h-72 opacity-60"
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
                      delay: prefersReducedMotion ? 0 : 0.55 + idx * 0.1,
                      ease: 'easeOut',
                    }}
                  />
                );
              })}
              {sign.constellation.stars.map((star, idx) => (
                <motion.circle
                  key={idx}
                  cx={star.x}
                  cy={star.y}
                  r="1.9"
                  fill="#FFEDB3"
                  initial={prefersReducedMotion ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : 0.5 + idx * 0.08,
                  }}
                />
              ))}
            </svg>

            {/* 3 Concentric Aura Rings in the sign's colours (expand after bottle rises) */}
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.45, opacity: 0 }}
              animate={{
                scale: bottleHovered ? 1.09 : 1,
                opacity: bottleHovered ? 1 : 0.82,
              }}
              transition={{
                duration: 0.65,
                delay: prefersReducedMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[54%] w-[270px] h-[270px] sm:w-[320px] sm:h-[320px] lg:w-[390px] lg:h-[390px] flex items-center justify-center"
            >
              {/* Soft radial glow core */}
              <div
                className="absolute inset-4 rounded-full blur-3xl transition-opacity duration-500"
                style={{
                  opacity: bottleHovered ? 0.95 : 0.68,
                  background: `radial-gradient(circle, ${sign.auraColors[0]}CC 0%, ${sign.auraColors[1]}77 48%, transparent 76%)`,
                }}
              />
              {/* Ring 1 (outer dashed) */}
              <span
                className="absolute inset-1 rounded-full border-[1.5px] border-dashed animate-spin-slow"
                style={{ borderColor: sign.auraColors[0] }}
              />
              {/* Ring 2 (middle luminous) */}
              <span
                className="absolute inset-8 rounded-full border-2 opacity-75 animate-spin-reverse-slow"
                style={{
                  borderColor: sign.auraColors[1],
                  boxShadow: `0 0 24px ${sign.auraColors[1]}88`,
                }}
              />
              {/* Ring 3 (inner gold-tinted halo) */}
              <span
                className="absolute inset-16 rounded-full border border-dashed opacity-85 animate-spin-slow"
                style={{
                  borderColor: sign.auraColors[2] || '#E8B94A',
                  boxShadow: '0 0 18px rgba(232, 185, 74, 0.5)',
                }}
              />
            </motion.div>

            {/* Drifting mist ribbon behind bottle */}
            <img
              src="/images/mist-swirl.webp"
              alt=""
              aria-hidden="true"
              width="768"
              height="1024"
              className={`pointer-events-none select-none absolute top-0 left-1/2 -translate-x-1/2 w-56 sm:w-64 lg:w-72 opacity-55 mix-blend-screen ${
                bottleHovered ? 'animate-mist-fast' : 'animate-mist'
              }`}
            />

            {/* Orbiting sparkles & tiny stars */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <SparkleStar
                className="absolute top-14 left-10 w-4 h-4 animate-twinkle"
                color="#E8B94A"
              />
              <SparkleStar
                className="absolute top-24 right-10 w-3.5 h-3.5 animate-twinkle"
                color="#FFEDB3"
              />
              <SparkleStar
                className="absolute bottom-28 left-12 w-3 h-3 animate-twinkle"
                color="#E8B94A"
              />
              <span
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-mini-orbit"
              >
                <SparkleStar className="w-4 h-4" color="#E8B94A" />
              </span>
            </div>

            {/* Sparkle mist puff released on bottle hover */}
            {!prefersReducedMotion && puffKey > 0 && (
              <div
                key={puffKey}
                data-export-skip="true"
                aria-hidden="true"
                className="pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
                  <motion.span
                    key={deg}
                    initial={{ x: 0, y: 0, scale: 0.3, opacity: 0.95 }}
                    animate={{
                      x: Math.cos((deg * Math.PI) / 180) * (78 + (i % 2) * 24),
                      y: Math.sin((deg * Math.PI) / 180) * (78 + (i % 2) * 24),
                      scale: [0.4, 1.15, 0],
                      opacity: [0.95, 0.85, 0],
                    }}
                    transition={{ duration: 0.85, ease: 'easeOut' }}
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

            {/* HERO PERFUME BOTTLE (rises first out of the glow — 0.8s) */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 46, scale: 0.86 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.8,
                delay: prefersReducedMotion ? 0 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-20 flex-1 flex flex-col items-center justify-center pt-2"
            >
              <img
                src={sign.heroBottleImage}
                onError={(e) => {
                  e.currentTarget.src = sign.bottleImage;
                }}
                alt={`${sign.perfume} signature glass perfume bottle for ${sign.name}`}
                width="1200"
                height="1600"
                className={`${
                  compactForFold
                    ? 'h-[260px] sm:h-[290px] lg:h-[360px]'
                    : 'h-[280px] sm:h-[300px] lg:h-[395px]'
                } w-auto object-contain select-none transition-transform duration-500 animate-hero-bottle`}
                style={{
                  filter: bottleHovered
                    ? `drop-shadow(0 0 36px ${sign.auraColors[0]}) drop-shadow(0 22px 34px rgba(30, 16, 82, 0.42))`
                    : `drop-shadow(0 0 22px rgba(255, 237, 179, 0.55)) drop-shadow(0 18px 28px rgba(30, 16, 82, 0.34))`,
                }}
              />

              {/* Small fluffy painted cloud pillow tucked at the base of the bottle */}
              <svg
                viewBox="0 0 260 54"
                aria-hidden="true"
                className="-mt-7 w-48 sm:w-56 lg:w-64 h-auto opacity-92 pointer-events-none"
              >
                <defs>
                  <linearGradient id={`cloud-base-${sign.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFF6EF" stopOpacity="0.96" />
                    <stop offset="100%" stopColor={sign.auraColors[1]} stopOpacity="0.55" />
                  </linearGradient>
                </defs>
                <path
                  d="M28 46 C 12 46, 8 31, 24 27 C 28 14, 52 10, 68 18 C 82 6, 118 4, 136 14 C 154 4, 186 8, 198 20 C 218 14, 240 22, 238 36 C 238 45, 226 46, 214 46 Z"
                  fill={`url(#cloud-base-${sign.id})`}
                />
              </svg>
            </motion.div>

            {/* Engraved Gold Label Plate below the bottle */}
            <motion.div
              {...revealLine(0.75)}
              className="relative z-20 mt-1 px-6 py-2 rounded-full border border-[#E8B94A]/75 shadow-[0_10px_24px_-12px_rgba(30,16,82,0.5)]"
              style={{
                background:
                  'linear-gradient(135deg, #FFF3CC 0%, #E8B94A 48%, #F8DC88 100%)',
              }}
            >
              <span className="font-serif-display text-base sm:text-lg font-medium text-[#1E1052] tracking-[-0.01em]">
                {sign.perfume}
              </span>
            </motion.div>
          </div>

          {/* Soft vertical divider hair-line on desktop/tablet */}
          <div
            aria-hidden="true"
            className="hidden sm:block w-px my-10 bg-gradient-to-b from-transparent via-[#E8B94A]/45 to-transparent relative z-20"
          />

          {/* ========================================================== */}
          {/* RIGHT HALF (~55%): THE STORY & SCENT DETAILS               */}
          {/* ========================================================== */}
          <div className="relative z-10 w-full sm:w-[55%] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-4 text-left">
            {/* Top Row: Sign Medallion + Name/Dates + Element & Planet Chips */}
            <motion.div
              {...revealLine(0.84)}
              className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-current/10"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#E8B94A]/75 shadow-sm shrink-0 bg-[#FFF6EF]">
                  <img
                    src={sign.signImage}
                    alt={`${sign.name} illustrated medallion`}
                    width="112"
                    height="112"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className={`!text-[1.75rem] sm:!text-[2rem] !text-left leading-none ${titleColor}`}>
                      {sign.name}
                    </h2>
                    <span
                      aria-hidden="true"
                      className="text-lg text-[#E8B94A] leading-none"
                    >
                      {sign.symbol}
                    </span>
                  </div>
                  <p className={`text-xs font-semibold tracking-[0.05em] mt-1 ${bodyColor}`}>
                    {sign.dates} · {skyMood.label}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${chipBg}`}
                >
                  <ElementIcon className="w-3.5 h-3.5 text-[#E8B94A]" />
                  <span>{sign.element}</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${chipBg}`}
                >
                  <SparkleStar className="w-3 h-3" />
                  <span>{sign.planet}</span>
                </span>
              </div>
            </motion.div>

            {/* Your Aura */}
            <motion.div
              {...revealLine(0.96)}
              className={`rounded-[18px] border px-4 py-3 flex items-center justify-between gap-3 backdrop-blur-xs ${innerPanelBg}`}
            >
              <div>
                <p className={`text-[10px] font-bold uppercase tracking-[0.14em] ${eyebrowColor}`}>
                  Your Aura
                </p>
                <p className={`font-serif-display text-lg leading-tight ${titleColor}`}>
                  {sign.auraWord}
                  <span className={`font-sans text-xs font-semibold ml-2 ${bodyColor}`}>
                    ({sign.auraPhrase})
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0" aria-label="Aura colours">
                {sign.auraColors.map((hex, i) => (
                  <span
                    key={i}
                    className="w-5 h-5 rounded-full ring-2 ring-white/85 shadow-xs"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Your Story */}
            <motion.div {...revealLine(1.08)} className="space-y-1">
              <p className={`text-[10px] font-bold uppercase tracking-[0.14em] ${eyebrowColor}`}>
                Your Story
              </p>
              <p className={`text-[14.5px] leading-[1.6] ${bodyColor}`}>{story}</p>
            </motion.div>

            {/* Your Scent: Name, 3 Note Chips (Top/Heart/Base), Size Selector, Price & CTAs */}
            <motion.div
              {...revealLine(1.2)}
              className={`rounded-[22px] border p-4 sm:p-5 space-y-4 backdrop-blur-xs ${innerPanelBg}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.14em] ${eyebrowColor}`}>
                    Your Scent
                  </p>
                  <h3 className={`font-serif-display text-2xl leading-tight ${titleColor}`}>
                    {sign.perfume}
                  </h3>
                </div>
                <span className={`font-serif-display text-2xl font-medium ${titleColor}`}>
                  {formatINR(PRICES[size])}
                </span>
              </div>

              {/* 3 Note Chips labeled Top / Heart / Base */}
              <div className="flex flex-wrap gap-2">
                {sign.notes.map((note, idx) => (
                  <span
                    key={note}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      isDark
                        ? 'bg-white/14 text-[#FFF6EF]'
                        : 'bg-[#E4DCF6]/80 text-[#2B1B6E]'
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-[0.1em] opacity-70">
                      {NOTE_TIERS[idx]}:
                    </span>
                    <span>{note}</span>
                  </span>
                ))}
              </div>

              {/* Size Selector (30 ml / 50 ml) + Prominent Add to Bag + Secondary Share Card */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div
                  role="radiogroup"
                  aria-label="Bottle size"
                  className={`inline-flex rounded-full p-1 border ${
                    isDark
                      ? 'bg-white/10 border-white/15'
                      : 'bg-white/90 border-[#2B1B6E]/12'
                  }`}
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
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#5B3FB8] text-[#FFF6EF]'
                            : isDark
                            ? 'text-[#E4DCF6] hover:text-white'
                            : 'text-[#5E5A78] hover:text-[#2B1B6E]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={(e) =>
                    addItem(sign, size, e, { openDrawerAfterFlight: true, isGift })
                  }
                  className="btn-primary btn-shimmer flex-1 min-w-[155px] !h-[48px] text-sm"
                >
                  <SparkleStar className="w-4 h-4 btn-sparkle" />
                  <span>Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareCard}
                  disabled={downloading}
                  className={`${
                    isDark ? 'btn-secondary-light' : 'btn-secondary'
                  } !h-[48px] !px-5 text-sm`}
                >
                  {savedPng ? (
                    <>
                      <Check className="w-4 h-4 text-[#E8B94A]" />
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
            </motion.div>
          </div>
        </motion.article>
      </div>

      {/* Try Again button cleanly beneath the gift box (hidden when Section 6 renders it) */}
      {showTryAgain && (
        <button
          type="button"
          onClick={onTryAgain}
          className="btn-secondary-light !h-[46px] !px-6 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
