import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  SKY_MOODS,
  getSignById,
  getSignFromDate,
  getSkyMood,
} from '../data/zodiac';
import { ZodiacProductPage } from '../components/ZodiacProductPage';
import { SparkleStar } from '../components/StorybookElements';
import { CosmicParticles, ShootingStars, ZodiacWheelBg } from '../components/CosmicLayer';
import { PageShell } from '../components/RevealOnScroll';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 100 }, (_, i) => CURRENT_YEAR - 10 - i);
const HOURS = Array.from({ length: 12 }, (_, i) => i + 1);
const MINUTES = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];

function isValidDate(year, month, day) {
  const y = Number(year);
  const m = Number(month);
  const d = Number(day);
  if (!y || !m || !d) return false;
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

export function FindSignPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Check URL ?sign=... for direct shareable links
  const urlSignParam = searchParams.get('sign');
  const urlMoodParam = searchParams.get('mood');
  const urlNameParam = searchParams.get('name') || '';
  const initialSign = getSignById(urlSignParam);

  const [step, setStep] = useState(initialSign ? 'result' : 'form');
  const [resultSign, setResultSign] = useState(initialSign);
  const [skyMood, setSkyMood] = useState(SKY_MOODS[urlMoodParam] || SKY_MOODS.night);

  // Form fields
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [hour, setHour] = useState('7');
  const [minute, setMinute] = useState('30');
  const [period, setPeriod] = useState('PM');
  const [unknownTime, setUnknownTime] = useState(false);
  const [firstName, setFirstName] = useState(urlNameParam);
  const [error, setError] = useState('');

  // Sync whenever URL ?sign=... changes (including clicking a neighbour sign from Section 6)
  useEffect(() => {
    const paramSign = getSignById(searchParams.get('sign'));
    if (paramSign) {
      if (paramSign.id !== resultSign?.id || step === 'form') {
        setResultSign(paramSign);
        setSkyMood(SKY_MOODS[searchParams.get('mood')] || SKY_MOODS.night);
        setFirstName(searchParams.get('name') || '');
        setStep('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else if (!paramSign && step === 'result' && !resultSign) {
      setStep('form');
    }
  }, [searchParams, step, resultSign]);

  const handleReveal = (e) => {
    e.preventDefault();
    if (!day || !month || !year) {
      setError('Pick a date, little star.');
      return;
    }
    if (!isValidDate(year, month, day)) {
      setError('That date slipped past the calendar. Try another day, little star.');
      return;
    }

    setError('');
    const matchedSign = getSignFromDate(month, day);
    const matchedMood = getSkyMood(hour, period, unknownTime);

    setResultSign(matchedSign);
    setSkyMood(matchedMood);
    setStep('magic');

    // Step 2: 1.8s magic moment before revealing the tall Zodiac Card
    setTimeout(() => {
      const nextParams = { sign: matchedSign.id };
      if (matchedMood.id !== 'night') nextParams.mood = matchedMood.id;
      if (firstName.trim()) nextParams.name = firstName.trim();
      setSearchParams(nextParams, { replace: true });
      setStep('result');
    }, 1800);
  };

  const handleTryAgain = () => {
    setResultSign(null);
    setSearchParams({}, { replace: true });
    setStep('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 3: Full scrollable product page for the matched sign
  if (step === 'result' && resultSign) {
    return (
      <PageShell>
        <ZodiacProductPage
          key={resultSign.id}
          sign={resultSign}
          firstName={firstName}
          skyMood={skyMood}
          onTryAgain={handleTryAgain}
        />
      </PageShell>
    );
  }

  return (
    <PageShell>
      <section className="relative min-h-screen bg-[#1E1052] pt-28 pb-24 px-6 flex items-center justify-center overflow-hidden">
        {/* Full Cosmic Scene Backdrop: nebula, painted clouds, stars, shooting stars, and rotating zodiac wheel */}
        <img
          src="/images/hero-cosmos.webp"
          alt=""
          aria-hidden="true"
          width="2400"
          height="1400"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-55 scale-105 animate-float-slower"
        />
        <img
          src="/images/galaxy-spiral.webp"
          alt=""
          aria-hidden="true"
          width="720"
          height="720"
          loading="lazy"
          className="pointer-events-none select-none absolute -top-24 -right-24 w-[420px] sm:w-[560px] opacity-35 mix-blend-screen animate-spin-very-slow"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1E1052]/82 via-[#1E1052]/48 to-[#1E1052]/92"
        />
        <div aria-hidden="true" className="absolute inset-0 cosmic-grain" />
        <CosmicParticles includeDust />
        <ShootingStars />

        {/* Slowly rotating gold zodiac wheel behind the form */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] sm:w-[740px] h-[540px] sm:h-[740px] flex items-center justify-center"
        >
          <ZodiacWheelBg opacity="opacity-22" className="w-full h-full" />
        </div>

        {/* Faint dreamy perfume bottle silhouette with aura behind the form card, hinting at the reveal */}
        {step === 'form' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] flex items-center justify-center"
          >
            <div
              className="absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl opacity-45 animate-float-slow"
              style={{
                background:
                  'radial-gradient(circle, rgba(246, 211, 232, 0.52) 0%, rgba(232, 185, 74, 0.28) 45%, transparent 74%)',
              }}
            />
            <img
              src="/images/hero-bottle.webp"
              alt=""
              width="1200"
              height="1600"
              loading="lazy"
              className="h-[440px] sm:h-[580px] w-auto object-contain opacity-[0.16] blur-[2px] brightness-150 saturate-50 animate-hero-bottle"
            />
          </div>
        )}

        <div className="relative z-10 w-full max-w-[540px] mx-auto flex flex-col items-center">
          <AnimatePresence mode="wait">
            {/* STEP 1: THE FORM */}
            {step === 'form' && (
              <motion.div
                key="step-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full storybook-card bg-[#FFF6EF] text-left"
              >
                <div className="text-center mb-8 space-y-2">
                  <p className="eyebrow inline-flex items-center gap-1.5">
                    <SparkleStar className="w-3 h-3" />
                    <span>Find My Sign</span>
                    <SparkleStar className="w-3 h-3" />
                  </p>
                  <h1 className="!text-[clamp(1.9rem,4vw,2.65rem)]">When Were You Born?</h1>
                  <p className="text-sm text-[#5E5A78]">
                    Share your birthday to open your starry card.
                  </p>
                </div>

                <form onSubmit={handleReveal} noValidate className="space-y-6">
                  {/* Birth date selects */}
                  <fieldset className="space-y-2">
                    <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1B6E]">
                      Birth Date
                    </legend>
                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label htmlFor="birth-day" className="sr-only">
                          Day
                        </label>
                        <select
                          id="birth-day"
                          value={day}
                          onChange={(e) => {
                            setDay(e.target.value);
                            if (error) setError('');
                          }}
                          className="w-full h-[48px] px-3 rounded-2xl bg-white border border-[#2B1B6E]/14 text-[#2B1B6E] text-sm font-semibold focus:border-[#5B3FB8]"
                        >
                          <option value="">Day</option>
                          {DAYS.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="birth-month" className="sr-only">
                          Month
                        </label>
                        <select
                          id="birth-month"
                          value={month}
                          onChange={(e) => {
                            setMonth(e.target.value);
                            if (error) setError('');
                          }}
                          className="w-full h-[48px] px-3 rounded-2xl bg-white border border-[#2B1B6E]/14 text-[#2B1B6E] text-sm font-semibold focus:border-[#5B3FB8]"
                        >
                          <option value="">Month</option>
                          {MONTHS.map((m, idx) => (
                            <option key={m} value={idx + 1}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="birth-year" className="sr-only">
                          Year
                        </label>
                        <select
                          id="birth-year"
                          value={year}
                          onChange={(e) => {
                            setYear(e.target.value);
                            if (error) setError('');
                          }}
                          className="w-full h-[48px] px-3 rounded-2xl bg-white border border-[#2B1B6E]/14 text-[#2B1B6E] text-sm font-semibold focus:border-[#5B3FB8]"
                        >
                          <option value="">Year</option>
                          {YEARS.map((y) => (
                            <option key={y} value={y}>
                              {y}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>

                  {/* Birth time */}
                  <fieldset className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <legend className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B1B6E]">
                        Birth Time
                      </legend>
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#5E5A78] cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={unknownTime}
                          onChange={(e) => setUnknownTime(e.target.checked)}
                          className="w-4 h-4 rounded accent-[#5B3FB8]"
                        />
                        <span>I don&apos;t know</span>
                      </label>
                    </div>

                    <div
                      className={`grid grid-cols-3 gap-2.5 transition-opacity ${
                        unknownTime ? 'opacity-45 pointer-events-none' : 'opacity-100'
                      }`}
                    >
                      <div>
                        <label htmlFor="birth-hour" className="sr-only">
                          Hour
                        </label>
                        <select
                          id="birth-hour"
                          value={hour}
                          disabled={unknownTime}
                          onChange={(e) => setHour(e.target.value)}
                          className="w-full h-[48px] px-3 rounded-2xl bg-white border border-[#2B1B6E]/14 text-[#2B1B6E] text-sm font-semibold"
                        >
                          {HOURS.map((h) => (
                            <option key={h} value={h}>
                              {h} hr
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="birth-minute" className="sr-only">
                          Minute
                        </label>
                        <select
                          id="birth-minute"
                          value={minute}
                          disabled={unknownTime}
                          onChange={(e) => setMinute(e.target.value)}
                          className="w-full h-[48px] px-3 rounded-2xl bg-white border border-[#2B1B6E]/14 text-[#2B1B6E] text-sm font-semibold"
                        >
                          {MINUTES.map((min) => (
                            <option key={min} value={min}>
                              :{min}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div
                        className="grid grid-cols-2 rounded-2xl bg-white border border-[#2B1B6E]/14 p-1 h-[48px]"
                        role="group"
                        aria-label="AM or PM"
                      >
                        {['AM', 'PM'].map((p) => (
                          <button
                            key={p}
                            type="button"
                            disabled={unknownTime}
                            onClick={() => setPeriod(p)}
                            aria-pressed={period === p}
                            className={`rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                              period === p
                                ? 'bg-[#5B3FB8] text-[#FFF6EF]'
                                : 'text-[#5E5A78] hover:text-[#2B1B6E]'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>
                  </fieldset>

                  {/* Optional First name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="first-name"
                      className="block text-xs font-bold uppercase tracking-[0.12em] text-[#2B1B6E]"
                    >
                      First Name <span className="font-normal normal-case text-[#5E5A78]">(optional)</span>
                    </label>
                    <input
                      id="first-name"
                      type="text"
                      maxLength={32}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Meera"
                      className="w-full h-[48px] px-4 rounded-2xl bg-white border border-[#2B1B6E]/14 text-[#2B1B6E] placeholder:text-[#5E5A78]/55 text-sm font-semibold"
                    />
                  </div>

                  {/* Friendly validation message */}
                  {error && (
                    <p
                      role="alert"
                      className="rounded-2xl bg-[#F6D3E8]/70 text-[#2B1B6E] px-4 py-2.5 text-sm font-semibold text-center"
                    >
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn-primary w-full">
                    <SparkleStar className="w-4 h-4 btn-sparkle" />
                    <span>Reveal</span>
                  </button>
                </form>
              </motion.div>
            )}

            {/* STEP 2: COSMIC BURST MAGIC MOMENT (1.8s) */}
            {step === 'magic' && (
              <motion.div
                key="step-magic"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.12 }}
                transition={{ duration: 0.45 }}
                role="status"
                aria-live="polite"
                className="py-20 flex flex-col items-center justify-center text-center"
              >
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                  {/* Expanding golden-blush light burst */}
                  <motion.div
                    initial={{ scale: 0.3, opacity: 0.9 }}
                    animate={{ scale: [0.3, 1.45, 1.8], opacity: [0.9, 0.75, 0.15] }}
                    transition={{ duration: 1.75, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,246,239,0.95) 0%, rgba(246,211,232,0.7) 40%, rgba(232,185,74,0.45) 68%, transparent 82%)',
                    }}
                  />

                  {/* Swirling spiral galaxy forming */}
                  <motion.img
                    src="/images/galaxy-spiral.webp"
                    alt=""
                    aria-hidden="true"
                    width="720"
                    height="720"
                    initial={{ scale: 0.25, rotate: -90, opacity: 0 }}
                    animate={{ scale: 1.15, rotate: 160, opacity: 0.95 }}
                    transition={{ duration: 1.75, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0 w-full h-full object-contain mix-blend-screen"
                  />

                  {/* Concentric aura rings expanding outward */}
                  <motion.img
                    src="/images/aura-rings.svg"
                    alt=""
                    aria-hidden="true"
                    width="600"
                    height="600"
                    initial={{ scale: 0.4, opacity: 0.2, rotate: 0 }}
                    animate={{ scale: 1.35, opacity: [0.2, 1, 0.3], rotate: 90 }}
                    transition={{ duration: 1.75, ease: 'easeOut' }}
                    className="pointer-events-none absolute inset-0 w-full h-full object-contain"
                  />

                  {/* Sparkle burst particles */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
                    <motion.span
                      key={deg}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{
                        scale: [0, 1.35, 0.4],
                        opacity: [0, 1, 0],
                        x: Math.cos((deg * Math.PI) / 180) * 108,
                        y: Math.sin((deg * Math.PI) / 180) * 108,
                      }}
                      transition={{
                        duration: 1.55,
                        delay: idx * 0.05,
                        ease: 'easeOut',
                      }}
                      className="absolute"
                    >
                      <SparkleStar className="w-4 h-4" />
                    </motion.span>
                  ))}

                  <motion.div
                    animate={{ scale: [0.9, 1.18, 0.95] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="relative z-10 w-20 h-20 rounded-full bg-[#1E1052]/90 border border-[#E8B94A]/70 flex items-center justify-center shadow-[0_0_50px_rgba(255,237,179,0.8)]"
                  >
                    <SparkleStar className="w-10 h-10" />
                  </motion.div>
                </div>

                <p className="mt-6 font-serif-display text-2xl sm:text-3xl text-[#FFF6EF] text-gold-glow">
                  Reading the stars…
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </PageShell>
  );
}
