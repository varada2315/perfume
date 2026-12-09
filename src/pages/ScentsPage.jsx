import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ZODIAC_SIGNS, PRICES, formatINR, getSignById } from '../data/zodiac';
import { useCart } from '../context/CartContext';
import { PerfumeModal } from '../components/PerfumeModal';
import { SparkleStar } from '../components/StorybookElements';
import { PageShell, RevealOnScroll } from '../components/RevealOnScroll';

const ELEMENTS = ['All', 'Fire', 'Earth', 'Air', 'Water'];

export function ScentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeElement, setActiveElement] = useState('All');
  const [selectedSign, setSelectedSign] = useState(null);
  const { addItem } = useCart();

  // Open detail modal automatically if linked via /scents?sign=aries
  useEffect(() => {
    const signParam = searchParams.get('sign');
    if (signParam) {
      const match = getSignById(signParam);
      if (match) setSelectedSign(match);
    }
  }, [searchParams]);

  const handleCloseModal = () => {
    setSelectedSign(null);
    if (searchParams.has('sign')) {
      setSearchParams({}, { replace: true });
    }
  };

  const filteredSigns = useMemo(() => {
    if (activeElement === 'All') return ZODIAC_SIGNS;
    return ZODIAC_SIGNS.filter((s) => s.element === activeElement);
  }, [activeElement]);

  return (
    <PageShell>
      <section className="pt-32 pb-[72px] lg:pb-[120px] px-6">
        <div className="max-w-[1120px] mx-auto">
          {/* Header */}
          <div className="text-center space-y-3 mb-10">
            <p className="eyebrow inline-flex items-center gap-1.5">
              <SparkleStar className="w-3 h-3" />
              <span>The Collection</span>
              <SparkleStar className="w-3 h-3" />
            </p>
            <h1>Twelve Scents</h1>
            <p className="text-lg text-[#5E5A78]">One for every star.</p>
          </div>

          {/* Element filter pills */}
          <div
            role="group"
            aria-label="Filter scents by zodiac element"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-14"
          >
            {ELEMENTS.map((element) => {
              const active = activeElement === element;
              return (
                <button
                  key={element}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveElement(element)}
                  className={`h-[44px] px-6 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#5B3FB8] text-[#FFF6EF] shadow-[0_10px_24px_-10px_rgba(91,63,184,0.65)]'
                      : 'bg-white/75 text-[#2B1B6E] hover:bg-[#E4DCF6]/70'
                  }`}
                >
                  {element}
                </button>
              );
            })}
          </div>

          {/* 3-col desktop, 2-col tablet, 1-col mobile equal-height grid with top spotlight window */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {filteredSigns.map((sign, idx) => (
              <RevealOnScroll key={sign.id} delay={(idx % 3) * 0.06} className="flex">
                <motion.article
                  layout
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[28px] shadow-[0_20px_50px_-20px_rgba(91,63,184,0.35)] card-shimmer w-full flex flex-col justify-between text-center cursor-pointer group overflow-hidden"
                  style={{ background: sign.cardGradient }}
                  onClick={() => setSelectedSign(sign)}
                >
                  {/* Top Spotlight Window (~55% of card height) */}
                  <div className="relative h-[288px] px-6 pt-5 pb-4 flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#1E1052]/[0.07] via-white/20 to-transparent">
                    {/* Soft top spotlight cone */}
                    <img
                      src="/images/spotlight-cone.svg"
                      alt=""
                      aria-hidden="true"
                      width="480"
                      height="560"
                      loading="lazy"
                      className="pointer-events-none select-none absolute -top-2 left-1/2 -translate-x-1/2 w-[92%] h-[106%] object-cover opacity-80"
                    />

                    {/* Sign-coloured radial aura glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full blur-2xl opacity-72 transition-all duration-500 group-hover:opacity-100 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle, #FFF6EF 15%, ${sign.auraColors[0]}CC 56%, transparent 80%)`,
                      }}
                    />

                    {/* Floating stars inside spotlight window */}
                    <SparkleStar
                      className="pointer-events-none absolute top-14 left-7 w-3.5 h-3.5 animate-twinkle"
                      color="#E8B94A"
                    />
                    <SparkleStar
                      className="pointer-events-none absolute top-20 right-8 w-3 h-3 animate-twinkle"
                      color="#E8B94A"
                    />
                    <SparkleStar
                      className="pointer-events-none absolute bottom-12 left-10 w-2.5 h-2.5 opacity-75"
                      color="#FFF6EF"
                    />

                    <div className="relative z-10 w-full flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em] text-[#2B1B6E]/80">
                      <span>
                        {sign.symbol} {sign.name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FFF6EF]/78 text-[11px]">
                        {sign.element}
                      </span>
                    </div>

                    {/* Hero Bottle zooming 1.06x on hover + gold ground shadow */}
                    <div className="relative z-10 flex flex-col items-center justify-center">
                      <img
                        src={sign.heroBottleImage}
                        onError={(e) => {
                          e.currentTarget.src = sign.bottleImage;
                        }}
                        alt={`${sign.perfume} glass perfume bottle for ${sign.name}`}
                        width="1200"
                        height="1600"
                        loading="lazy"
                        className="h-[208px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.06] drop-shadow-[0_14px_24px_rgba(43,27,110,0.28)]"
                      />
                      <div
                        aria-hidden="true"
                        className="-mt-2 w-28 h-3.5 rounded-full blur-sm opacity-65 transition-all duration-500 group-hover:w-32 group-hover:opacity-85"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(232, 185, 74, 0.8) 0%, transparent 72%)',
                        }}
                      />
                    </div>
                  </div>

                  {/* Lower ~45%: Name, Notes, Price & Add to Bag */}
                  <div className="px-7 pb-7 pt-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="!text-[1.6rem] text-[#2B1B6E]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedSign(sign);
                          }}
                          className="hover:text-[#5B3FB8] transition-colors cursor-pointer"
                        >
                          {sign.perfume}
                        </button>
                      </h2>

                      <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                        {sign.notes.map((note) => (
                          <span
                            key={note}
                            className="px-3 py-1 rounded-full bg-[#FFF6EF]/82 text-[#2B1B6E] text-xs font-semibold"
                          >
                            {note}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#2B1B6E]/10 flex items-center justify-between gap-3">
                      <div className="text-left">
                        <span className="block font-serif-display text-xl text-[#2B1B6E]">
                          {formatINR(PRICES['30 ml'])}
                        </span>
                        <span className="text-[11px] font-semibold text-[#5E5A78]">
                          30 ml · 50 ml
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          addItem(sign, '30 ml', e);
                        }}
                        className="btn-primary !h-[44px] !px-5 text-sm"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </motion.article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <PerfumeModal sign={selectedSign} onClose={handleCloseModal} />
    </PageShell>
  );
}
