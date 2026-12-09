import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { PRICES, formatINR } from '../data/zodiac';
import { useCart } from '../context/CartContext';
import { SparkleStar } from './StorybookElements';

export function PerfumeModal({ sign, onClose }) {
  const [size, setSize] = useState('30 ml');
  const { addItem } = useCart();

  useEffect(() => {
    if (!sign) return;
    setSize('30 ml');
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sign, onClose]);

  return (
    <AnimatePresence>
      {sign && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="perfume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E1052]/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ x: '100%', opacity: 0.85 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.85 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative z-10 w-full max-w-[520px] h-full sm:h-auto sm:max-h-[94vh] bg-[#FFF6EF] sm:rounded-[30px] overflow-y-auto shadow-[0_30px_70px_-20px_rgba(30,16,82,0.58)] flex flex-col"
          >
            {/* Large Hero Bottle Stage (~420px tall) with rotating aura ring & orbiting sparkles */}
            <div
              className="relative px-8 pt-7 pb-6 flex flex-col items-center overflow-hidden min-h-[380px] sm:min-h-[450px] justify-between"
              style={{ background: sign.cardGradient }}
            >
              {/* Spotlight cone from top */}
              <img
                src="/images/spotlight-cone.svg"
                alt=""
                aria-hidden="true"
                width="480"
                height="560"
                className="pointer-events-none select-none absolute -top-2 left-1/2 -translate-x-1/2 w-[90%] h-[96%] object-cover opacity-80"
              />

              {/* Rotating aura rings + soft glow behind the hero bottle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[310px] h-[310px] sm:w-[370px] sm:h-[370px] flex items-center justify-center"
              >
                <div
                  className="absolute inset-6 rounded-full blur-2xl opacity-75"
                  style={{
                    background: `radial-gradient(circle, #FFF6EF 15%, ${sign.auraColors[0]}AA 58%, transparent 80%)`,
                  }}
                />
                <img
                  src="/images/aura-rings.svg"
                  alt=""
                  width="600"
                  height="600"
                  className="w-full h-full opacity-75 animate-spin-slow"
                />
              </div>

              {/* Orbiting sparkles */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 animate-mini-orbit"
              >
                <SparkleStar className="w-4 h-4" color="#E8B94A" />
              </span>
              <SparkleStar
                className="pointer-events-none absolute top-20 left-12 w-3.5 h-3.5 animate-twinkle"
                color="#E8B94A"
              />
              <SparkleStar
                className="pointer-events-none absolute bottom-16 right-12 w-3 h-3 animate-twinkle"
                color="#E8B94A"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close perfume details"
                className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-[#FFF6EF]/85 hover:bg-[#FFF6EF] text-[#2B1B6E] flex items-center justify-center shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="relative z-20 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFF6EF]/85 text-[#2B1B6E] text-xs font-semibold tracking-[0.12em] uppercase">
                <span>{sign.symbol}</span>
                <span>{sign.name}</span>
                <span aria-hidden="true">·</span>
                <span>{sign.element}</span>
              </span>

              {/* Large ~400–420px Hero Bottle */}
              <div className="relative z-20 flex flex-col items-center justify-center my-2">
                <img
                  src={sign.heroBottleImage}
                  onError={(e) => {
                    e.currentTarget.src = sign.bottleImage;
                  }}
                  alt={`${sign.perfume} signature glass perfume bottle`}
                  width="1200"
                  height="1600"
                  className="h-[320px] sm:h-[400px] w-auto object-contain animate-hero-bottle drop-shadow-[0_22px_32px_rgba(43,27,110,0.34)]"
                />
                {/* Soft gold ground shadow */}
                <div
                  aria-hidden="true"
                  className="-mt-3 w-40 h-5 rounded-full blur-md opacity-60"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(232, 185, 74, 0.72) 0%, transparent 72%)',
                  }}
                />
              </div>
            </div>

            {/* Body details */}
            <div className="p-7 sm:p-8 space-y-6">
              <div className="text-center space-y-2">
                <p className="eyebrow">{sign.dates}</p>
                <h2 id="perfume-modal-title" className="!text-3xl">
                  {sign.perfume}
                </h2>
                <p className="text-[15px] text-[#5E5A78] leading-relaxed max-w-[380px] mx-auto">
                  {sign.blurb}
                </p>
              </div>

              {/* Note pyramid */}
              <div className="rounded-[22px] bg-white/75 p-5 space-y-3 shadow-[0_10px_30px_-20px_rgba(91,63,184,0.3)]">
                <p className="eyebrow !text-[#2B1B6E] text-center">Note Pyramid</p>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-14 shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B3FB8] pt-0.5">
                      Top
                    </span>
                    <span className="text-[#2B1B6E]">{sign.pyramid.top}</span>
                  </div>
                  <div className="h-px bg-[#2B1B6E]/8" />
                  <div className="flex items-start gap-3">
                    <span className="w-14 shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B3FB8] pt-0.5">
                      Heart
                    </span>
                    <span className="text-[#2B1B6E]">{sign.pyramid.heart}</span>
                  </div>
                  <div className="h-px bg-[#2B1B6E]/8" />
                  <div className="flex items-start gap-3">
                    <span className="w-14 shrink-0 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5B3FB8] pt-0.5">
                      Base
                    </span>
                    <span className="text-[#2B1B6E]">{sign.pyramid.base}</span>
                  </div>
                </div>
              </div>

              {/* Size selector */}
              <div className="space-y-2.5">
                <p className="eyebrow text-center">Choose Bottle Size</p>
                <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Bottle size">
                  {Object.entries(PRICES).map(([optionSize, optionPrice]) => {
                    const selected = size === optionSize;
                    return (
                      <button
                        key={optionSize}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setSize(optionSize)}
                        className={`rounded-2xl py-3 px-4 text-center transition-all cursor-pointer border-2 ${
                          selected
                            ? 'bg-[#E4DCF6] border-[#5B3FB8] text-[#2B1B6E] shadow-sm'
                            : 'bg-white/60 border-transparent text-[#5E5A78] hover:bg-white'
                        }`}
                      >
                        <div className="font-semibold text-sm text-[#2B1B6E]">{optionSize}</div>
                        <div className="font-serif-display text-lg text-[#5B3FB8]">
                          {formatINR(optionPrice)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    addItem(sign, size, e, { openDrawerAfterFlight: true });
                    onClose();
                  }}
                  className="btn-primary btn-shimmer w-full"
                >
                  <SparkleStar className="w-4 h-4 btn-sparkle" />
                  <span>Add to Bag · {formatINR(PRICES[size])}</span>
                </button>

                <Link
                  to={`/find?sign=${sign.id}`}
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-[#5B3FB8] hover:text-[#2B1B6E] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Open {sign.name} Zodiac Card</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
