import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ZODIAC_SIGNS, PRICES, formatINR } from '../data/zodiac';
import { useCart } from '../context/CartContext';
import { BrushDivider, SparkleStar, Starfield } from '../components/StorybookElements';
import { CosmicHero } from '../components/CosmicHero';
import { ShootingStars, ZodiacWheelBg } from '../components/CosmicLayer';
import { PageShell, RevealOnScroll } from '../components/RevealOnScroll';

const STEPS = [
  {
    title: 'Tell Us When',
    desc: 'Share your birth date and time.',
    image: '/images/step-1.webp',
    alt: 'Glowing crescent moon and starry calendar illustration',
    bg: 'bg-[#FFEDB3]',
    halo: 'rgba(232, 185, 74, 0.45)',
    constellation: '/images/constellation-leo.svg',
  },
  {
    title: 'Meet Your Sign',
    desc: 'Open your fairy-tale card.',
    image: '/images/step-2.webp',
    alt: 'Magical glowing zodiac card illustration',
    bg: 'bg-[#D0E7F5]',
    halo: 'rgba(91, 63, 184, 0.30)',
    constellation: '/images/constellation-aquarius.svg',
  },
  {
    title: 'Wear Your Scent',
    desc: 'Get your perfect perfume.',
    image: '/images/step-3.webp',
    alt: 'Starry glass perfume bottle with golden sparkles illustration',
    bg: 'bg-[#E4DCF6]',
    halo: 'rgba(246, 211, 232, 0.55)',
    constellation: '/images/constellation-libra.svg',
  },
];

const FEATURED_IDS = ['leo', 'cancer', 'libra'];

export function HomePage() {
  const { addItem } = useCart();
  const railRef = useRef(null);

  const featuredScents = FEATURED_IDS.map((id) =>
    ZODIAC_SIGNS.find((s) => s.id === id)
  ).filter(Boolean);

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <PageShell>
      {/* 1. NEW FULL-VIEWPORT COSMIC HERO */}
      <CosmicHero />

      {/* 2. STORY BAND (Dark --night section with swirling spiral galaxy, drifting nebula & gold-glow line) */}
      <section className="relative bg-[#FFF6EF] pt-8 sm:pt-12">
        <div className="relative z-10 -mb-1">
          <BrushDivider fill="#1E1052" position="bottom" variant="wave" cosmicScatter />
        </div>

        <div className="relative bg-[#1E1052] overflow-hidden py-[96px] sm:py-[136px]">
          {/* Painted clouds */}
          <img
            src="/images/night-clouds.webp"
            alt=""
            aria-hidden="true"
            width="2400"
            height="1000"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-50 animate-float-slower scale-105"
          />

          {/* Swirling painterly spiral galaxy */}
          <img
            src="/images/galaxy-spiral.webp"
            alt=""
            aria-hidden="true"
            width="720"
            height="720"
            loading="lazy"
            className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] sm:w-[540px] opacity-52 mix-blend-screen animate-spin-very-slow"
          />

          {/* Drifting purple & blush cosmic nebula */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 animate-float-slow opacity-70"
            style={{
              background:
                'radial-gradient(ellipse 46% 38% at 24% 48%, rgba(246, 211, 232, 0.24) 0%, transparent 72%), radial-gradient(ellipse 46% 38% at 78% 52%, rgba(91, 63, 184, 0.36) 0%, transparent 72%)',
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#1E1052]/65 via-[#1E1052]/25 to-[#1E1052]/70"
          />
          <div aria-hidden="true" className="absolute inset-0 cosmic-grain" />
          <Starfield density="rich" />
          <ShootingStars />

          <RevealOnScroll className="relative z-10 max-w-[720px] mx-auto px-6 text-center space-y-5">
            <p className="font-serif-display italic text-[clamp(1.65rem,3.4vw,2.5rem)] text-[#FFF6EF] leading-snug">
              Once upon a time…
            </p>
            <p className="font-serif-display text-[clamp(1.35rem,2.7vw,2rem)] text-[#FFEDB3] leading-relaxed text-gold-glow">
              every star had a scent.
            </p>
          </RevealOnScroll>
        </div>

        <div className="relative z-10 -mt-1">
          <BrushDivider fill="#1E1052" position="top" variant="gentle" flip cosmicScatter />
        </div>
      </section>

      {/* 3. HOW IT WORKS (Constellation corners + pulsing icon aura halo on hover) */}
      <section className="py-[72px] lg:py-[120px] px-6">
        <div className="max-w-[1120px] mx-auto">
          <RevealOnScroll className="text-center mb-14 space-y-3">
            <p className="eyebrow">How It Works</p>
            <h2>Three Little Steps</h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {STEPS.map((step, index) => (
              <RevealOnScroll key={step.title} delay={index * 0.1} className="flex">
                <motion.article
                  whileHover={{ y: -6, rotate: index === 1 ? 0 : index === 0 ? -0.6 : 0.6 }}
                  transition={{ duration: 0.3 }}
                  className={`group relative overflow-hidden storybook-card ${step.bg} w-full flex flex-col justify-between text-center`}
                >
                  {/* Faint constellation line pattern & sparkles in card corners */}
                  <img
                    src={step.constellation}
                    alt=""
                    aria-hidden="true"
                    width="100"
                    height="100"
                    loading="lazy"
                    className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 opacity-35 transition-opacity duration-300 group-hover:opacity-65"
                  />
                  <SparkleStar
                    className="pointer-events-none absolute bottom-5 left-5 w-3.5 h-3.5 opacity-55 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12"
                    color="#E8B94A"
                  />
                  <SparkleStar
                    className="pointer-events-none absolute top-5 left-5 w-2.5 h-2.5 opacity-45"
                    color="#5B3FB8"
                  />

                  <div className="relative z-10 space-y-2.5">
                    <h3 className="font-serif-display text-[1.45rem] text-[#2B1B6E]">
                      {step.title}
                    </h3>
                    <p className="text-[15px] text-[#4E4968] max-w-[230px] mx-auto">
                      {step.desc}
                    </p>
                  </div>

                  {/* Illustration with gentle glowing halo pulsing on hover */}
                  <div className="relative z-10 mt-7 mx-auto w-44 h-44 flex items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-full blur-xl opacity-55 transition-all duration-500 group-hover:opacity-95 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle, ${step.halo} 0%, transparent 72%)`,
                      }}
                    />
                    <div className="relative w-44 h-44 rounded-[22px] overflow-hidden">
                      <img
                        src={step.image}
                        alt={step.alt}
                        width="360"
                        height="360"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </motion.article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ZODIAC UNIVERSE (Glowing sign-colour aura ring, rotating dashed ring, constellation behind, star burst on hover) */}
      <section className="py-[72px] lg:py-[120px] px-4 sm:px-6">
        <div className="max-w-[1120px] mx-auto rounded-[36px] bg-white/75 shadow-[0_24px_60px_-24px_rgba(91,63,184,0.24)] py-14 sm:py-16 px-6 sm:px-10">
          <RevealOnScroll className="text-center space-y-3 mb-10">
            <p className="eyebrow">The 12 Stars</p>
            <h2>Twelve Signs, Twelve Tales</h2>
          </RevealOnScroll>

          <div className="relative">
            <div className="hidden md:flex items-center justify-end gap-2 mb-4">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll zodiac signs left"
                className="w-10 h-10 rounded-full bg-[#FFF6EF] hover:bg-[#E4DCF6] text-[#2B1B6E] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll zodiac signs right"
                className="w-10 h-10 rounded-full bg-[#FFF6EF] hover:bg-[#E4DCF6] text-[#2B1B6E] flex items-center justify-center transition-colors shadow-xs cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={railRef}
              className="zodiac-rail flex gap-6 overflow-x-auto pb-5 pt-4 snap-x snap-mandatory scroll-px-4"
            >
              {ZODIAC_SIGNS.map((sign) => (
                <Link
                  key={sign.id}
                  to={`/scents?sign=${sign.id}`}
                  className="group snap-start shrink-0 w-[172px] sm:w-[186px] flex flex-col items-center text-center focus-visible:outline-offset-4 rounded-3xl p-2"
                >
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 flex items-center justify-center">
                    {/* Faint sign constellation behind the medallion */}
                    <img
                      src={`/images/constellation-${sign.id}.svg`}
                      alt=""
                      aria-hidden="true"
                      width="100"
                      height="100"
                      loading="lazy"
                      className="pointer-events-none absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] opacity-35 transition-opacity duration-300 group-hover:opacity-75"
                    />

                    {/* Glowing aura halo in sign's colour */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1 rounded-full blur-lg opacity-45 transition-all duration-300 group-hover:opacity-90 group-hover:scale-110"
                      style={{
                        background: `radial-gradient(circle, ${sign.auraColors[0]} 0%, ${sign.auraColors[1]} 55%, transparent 78%)`,
                      }}
                    />

                    {/* Slow-rotating thin dashed cosmic aura ring */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full border border-dashed animate-spin-slow opacity-55 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ borderColor: sign.accentHex }}
                    />

                    {/* Tiny stars bursting outward on hover */}
                    <SparkleStar
                      className="pointer-events-none absolute -top-1 left-3 w-3.5 h-3.5 opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-1.5"
                      color="#E8B94A"
                    />
                    <SparkleStar
                      className="pointer-events-none absolute top-4 -right-1 w-3 h-3 opacity-0 scale-50 transition-all duration-300 delay-75 group-hover:opacity-100 group-hover:scale-110 group-hover:translate-x-1.5"
                      color="#E8B94A"
                    />
                    <SparkleStar
                      className="pointer-events-none absolute bottom-3 -left-1.5 w-2.5 h-2.5 opacity-0 scale-50 transition-all duration-300 delay-100 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-x-1.5"
                      color="#E8B94A"
                    />

                    <div
                      className="relative w-34 h-34 sm:w-38 sm:h-38 rounded-full p-1.5 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.03] shadow-[0_18px_36px_-16px_rgba(91,63,184,0.35)]"
                      style={{ background: sign.cardGradient }}
                    >
                      <div className="w-full h-full rounded-full overflow-hidden bg-[#FFF6EF]">
                        <img
                          src={sign.signImage}
                          alt={`${sign.name} illustrated zodiac medallion`}
                          width="320"
                          height="320"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Tiny bottle icon overlapping bottom-right in sign's colour */}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 -right-1 w-9 h-9 rounded-full shadow-md flex items-center justify-center ring-2 ring-[#FFF6EF] transition-transform duration-300 group-hover:scale-115"
                        style={{
                          background: `linear-gradient(135deg, ${sign.auraColors[0]} 0%, ${sign.accentHex} 100%)`,
                        }}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="w-4.5 h-4.5 text-[#FFF6EF]"
                        >
                          <path
                            d="M12 2.5L13 5L15.5 6L13 7L12 9.5L11 7L8.5 6L11 5L12 2.5Z"
                            fill="#FFEDB3"
                          />
                          <rect x="9.5" y="9" width="5" height="2" rx="0.8" fill="currentColor" />
                          <path
                            d="M8.2 12.2C7 13.4 6.5 15.2 6.8 17.4C7 19.3 8.5 20.8 10.4 21H13.6C15.5 20.8 17 19.3 17.2 17.4C17.5 15.2 17 13.4 15.8 12.2C15 11.4 14 11 12 11C10 11 9 11.4 8.2 12.2Z"
                            fill="currentColor"
                            fillOpacity="0.92"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-4 font-serif-display text-lg text-[#2B1B6E] group-hover:text-[#5B3FB8] transition-colors">
                    {sign.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#5E5A78]">{sign.perfume}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED SCENTS (Bottled Starlight: bottle aura halo, dust motes, tiny orbiting star, shimmer sweep) */}
      <section className="py-[72px] lg:py-[120px] px-6">
        <div className="max-w-[1120px] mx-auto">
          <RevealOnScroll className="text-center space-y-3 mb-14">
            <p className="eyebrow">Signature Bottles</p>
            <h2>Bottled Starlight</h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {featuredScents.map((sign, index) => (
              <RevealOnScroll key={sign.id} delay={index * 0.1} className="flex">
                <motion.article
                  whileHover={{ y: -6, rotate: index === 1 ? 0 : index === 0 ? -0.5 : 0.5 }}
                  transition={{ duration: 0.3 }}
                  className="group storybook-card card-shimmer w-full flex flex-col justify-between text-center"
                  style={{ background: sign.cardGradient }}
                >
                  <div>
                    <p className="eyebrow !text-[#2B1B6E]/75 mb-4">
                      {sign.symbol} {sign.name}
                    </p>

                    {/* ~40% larger hero bottle floating on its cloud with spotlight cone, aura halo, hover tilt & sparkles */}
                    <div className="relative mx-auto w-full h-[270px] flex flex-col items-center justify-center">
                      {/* Soft spotlight cone behind bottle */}
                      <img
                        src="/images/spotlight-cone.svg"
                        alt=""
                        aria-hidden="true"
                        width="480"
                        height="560"
                        loading="lazy"
                        className="pointer-events-none select-none absolute -top-6 left-1/2 -translate-x-1/2 w-[90%] h-[112%] object-cover opacity-75"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute w-56 h-56 rounded-full blur-2xl opacity-72 transition-all duration-500 group-hover:opacity-100 group-hover:scale-112"
                        style={{
                          background: `radial-gradient(circle, #FFF6EF 14%, ${sign.auraColors[0]}CC 55%, transparent 78%)`,
                        }}
                      />

                      {/* Floating golden dust motes */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-7 bottom-10 w-1.5 h-1.5 rounded-full bg-[#E8B94A] animate-dust-rise"
                        style={{ animationDelay: `${index * 0.8}s` }}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-8 bottom-14 w-1.5 h-1.5 rounded-full bg-[#FFF6EF] animate-dust-rise"
                        style={{ animationDelay: `${1.5 + index * 0.7}s` }}
                      />

                      {/* Hover sparkle burst accents */}
                      <SparkleStar
                        className="pointer-events-none absolute top-4 left-10 w-4 h-4 opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-115 group-hover:-translate-y-1.5"
                        color="#E8B94A"
                      />
                      <SparkleStar
                        className="pointer-events-none absolute top-10 right-8 w-3.5 h-3.5 opacity-0 scale-50 transition-all duration-300 delay-75 group-hover:opacity-100 group-hover:scale-115 group-hover:translate-x-1.5"
                        color="#FFEDB3"
                      />

                      {/* Tiny orbiting golden star around bottle */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute z-20 animate-mini-orbit"
                        style={{ animationDelay: `${index * -3.5}s` }}
                      >
                        <SparkleStar className="w-3.5 h-3.5" color="#E8B94A" />
                      </span>

                      <Link
                        to={`/scents?sign=${sign.id}`}
                        className="relative z-10 flex flex-col items-center justify-center"
                      >
                        <img
                          src={sign.heroBottleImage}
                          onError={(e) => {
                            e.currentTarget.src = sign.bottleImage;
                          }}
                          alt={`${sign.perfume} glass perfume bottle on a cloud`}
                          width="1200"
                          height="1600"
                          loading="lazy"
                          className="h-[242px] w-auto object-contain transition-transform duration-500 group-hover:-translate-y-2.5 group-hover:rotate-[4deg] group-hover:scale-[1.04] drop-shadow-[0_18px_28px_rgba(43,27,110,0.3)]"
                        />
                        {/* Soft cloud pillow beneath the floating bottle */}
                        <svg
                          viewBox="0 0 220 44"
                          aria-hidden="true"
                          className="-mt-6 w-44 h-auto opacity-90 pointer-events-none"
                        >
                          <path
                            d="M22 38 C 10 38, 6 26, 20 22 C 24 11, 46 8, 60 15 C 72 5, 102 4, 118 12 C 134 4, 162 8, 172 18 C 188 12, 206 18, 204 30 C 204 37, 194 38, 184 38 Z"
                            fill="#FFF6EF"
                            fillOpacity="0.92"
                          />
                        </svg>
                      </Link>
                    </div>

                    <h3 className="mt-4 font-serif-display text-2xl text-[#2B1B6E]">
                      {sign.perfume}
                    </h3>
                    <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                      {sign.notes.map((note) => (
                        <span
                          key={note}
                          className="px-3 py-1 rounded-full bg-[#FFF6EF]/75 text-[#2B1B6E] text-xs font-semibold"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#2B1B6E]/10 flex items-center justify-between gap-3">
                    <span className="font-serif-display text-xl text-[#2B1B6E]">
                      {formatINR(PRICES['30 ml'])}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => addItem(sign, '30 ml', e)}
                      className="btn-primary !h-[44px] !px-5 text-sm"
                    >
                      Add to Bag
                    </button>
                  </div>
                </motion.article>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll className="mt-12 text-center">
            <Link to="/scents" className="btn-secondary">
              Shop Scents
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. CLOSING CTA (Soft nebula glow + faintly rotating gold celestial zodiac wheel behind card) */}
      <section className="py-[72px] lg:py-[120px] px-6 relative overflow-hidden">
        {/* Soft painterly nebula glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[380px] max-w-[1200px] mx-auto rounded-full blur-3xl opacity-85 animate-float-slow"
          style={{
            background:
              'radial-gradient(circle at 25% 50%, #E4DCF6 0%, transparent 55%), radial-gradient(circle at 75% 45%, #F6D3E8 0%, transparent 55%), radial-gradient(circle at 50% 65%, #D0E7F5 0%, transparent 60%)',
          }}
        />

        {/* Faint slowly rotating gold zodiac wheel behind card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[660px] h-[500px] sm:h-[660px] flex items-center justify-center"
        >
          <ZodiacWheelBg opacity="opacity-28" className="w-full h-full" />
        </div>

        <RevealOnScroll className="relative z-10 max-w-[820px] mx-auto">
          <div className="storybook-card bg-[#FFF6EF]/92 backdrop-blur-xs text-center py-14 sm:py-16 px-8 space-y-6 border border-white">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FFEDB3] mx-auto shadow-[0_0_24px_rgba(232,185,74,0.45)]">
              <SparkleStar className="w-6 h-6" color="#5B3FB8" />
            </div>
            <h2>Ready to Meet Your Star?</h2>
            <p className="text-[#5E5A78] max-w-[400px] mx-auto">
              Open your illustrated zodiac card and discover the perfume written for you.
            </p>
            <div className="pt-2">
              <Link to="/find" className="btn-primary btn-shimmer">
                <SparkleStar className="w-4 h-4 btn-sparkle" />
                <span>Find My Sign</span>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </section>
    </PageShell>
  );
}
