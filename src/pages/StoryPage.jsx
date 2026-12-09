import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Feather, Heart, RefreshCw } from 'lucide-react';
import { SparkleStar, BrushDivider, Starfield } from '../components/StorybookElements';
import { PageShell, RevealOnScroll } from '../components/RevealOnScroll';

const CHAPTERS = [
  {
    eyebrow: 'Chapter One',
    title: 'Chapter One: The Spark',
    body: 'It began on a quiet rooftop with a sketchbook and a glass jar. Our founder dreamed of bottling the calm, luminous feeling of looking up at a clear midnight sky.',
    image: '/images/story-1.webp',
    alt: 'Dreamer sitting on a twilight rooftop holding a glowing jar of stars',
    tint: 'bg-[#E4DCF6]',
  },
  {
    eyebrow: 'Chapter Two',
    title: 'Chapter Two: The Notes',
    body: 'Master perfumers studied each zodiac sign like a favourite storybook character. Bright citrus for brave fire signs, dewy petals for gentle water signs, and soft woods for steady earth.',
    image: '/images/story-2.webp',
    alt: 'Fairy perfumer mixing glowing rose petals and starlight droplets on a moonlit cloud table',
    tint: 'bg-[#F6D3E8]',
  },
  {
    eyebrow: 'Chapter Three',
    title: 'Chapter Three: The Bottle',
    body: 'Every bottle is hand-finished in tinted glass shaped to catch morning light. Keep your keepsake bottle forever and refill it whenever the seasons turn.',
    image: '/images/story-3.webp',
    alt: 'Candlelit artisan glass workshop with pastel glass perfume bottles catching moonbeams',
    tint: 'bg-[#D0E7F5]',
  },
];

const VALUES = [
  {
    title: 'Kind to Skin',
    desc: 'Gentle botanical oils blended without harsh dyes or phthalates.',
    bg: 'bg-[#FFEDB3]',
    Icon: Feather,
  },
  {
    title: 'Cruelty-Free',
    desc: 'Never tested on little creatures—only loved by starry dreamers.',
    bg: 'bg-[#D0E7F5]',
    Icon: Heart,
  },
  {
    title: 'Refillable',
    desc: 'Heirloom glass bottles meant to live on your dresser for years.',
    bg: 'bg-[#E4DCF6]',
    Icon: RefreshCw,
  },
];

export function StoryPage() {
  const [contactEmail, setContactEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleContact = (e) => {
    e.preventDefault();
    if (!contactEmail.trim()) return;
    setSent(true);
    setContactEmail('');
  };

  return (
    <PageShell>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pb-24 px-6 text-center">
        <div className="max-w-[760px] mx-auto space-y-4">
          <p className="eyebrow inline-flex items-center gap-1.5">
            <SparkleStar className="w-3 h-3" />
            <span>Our Story</span>
            <SparkleStar className="w-3 h-3" />
          </p>
          <h1>A Tale of Stars &amp; Scent</h1>
          <p className="text-lg text-[#5E5A78] max-w-[460px] mx-auto">
            How twelve constellations became twelve dreamy glass bottles.
          </p>
        </div>
      </section>

      {/* Alternating Chapters */}
      <section className="py-10 lg:py-16 px-6">
        <div className="max-w-[1120px] mx-auto space-y-20 lg:space-y-28">
          {CHAPTERS.map((chapter, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <RevealOnScroll key={chapter.title}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div
                      className={`p-3 rounded-[32px] ${chapter.tint} shadow-[0_24px_54px_-22px_rgba(91,63,184,0.34)]`}
                    >
                      <div className="rounded-[24px] overflow-hidden aspect-[4/3]">
                        <img
                          src={chapter.image}
                          alt={chapter.alt}
                          width="1200"
                          height="900"
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-4 text-center lg:text-left ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <p className="eyebrow">{chapter.eyebrow}</p>
                    <h2 className="lg:!text-left">{chapter.title}</h2>
                    <p className="text-[16px] text-[#5E5A78] leading-relaxed max-w-[460px] mx-auto lg:mx-0">
                      {chapter.body}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>

      {/* Values Row */}
      <section className="py-[72px] lg:py-[120px] px-6">
        <div className="max-w-[1120px] mx-auto">
          <RevealOnScroll className="text-center space-y-3 mb-14">
            <p className="eyebrow">Our Promise</p>
            <h2>Crafted With Care</h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {VALUES.map((val, idx) => {
              const Icon = val.Icon;
              return (
                <RevealOnScroll key={val.title} delay={idx * 0.1} className="flex">
                  <motion.article
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.28 }}
                    className={`storybook-card ${val.bg} w-full flex flex-col items-center text-center space-y-4`}
                  >
                    <div className="w-14 h-14 rounded-full bg-[#FFF6EF]/85 flex items-center justify-center text-[#5B3FB8] shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif-display text-2xl text-[#2B1B6E]">{val.title}</h3>
                    <p className="text-[15px] text-[#4E4968] max-w-[260px]">{val.desc}</p>
                  </motion.article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA band + Contact card */}
      <section className="relative pt-8 pb-[72px] lg:pb-[120px]">
        <div className="relative z-10 -mb-1">
          <BrushDivider fill="#1E1052" position="bottom" variant="gentle" cosmicScatter />
        </div>

        <div className="relative bg-[#1E1052] py-[80px] px-6 overflow-hidden">
          <img
            src="/images/night-clouds.webp"
            alt=""
            aria-hidden="true"
            width="2400"
            height="1000"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div aria-hidden="true" className="absolute inset-0 cosmic-grain" />
          <Starfield density="rich" />

          <div className="relative z-10 max-w-[1120px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealOnScroll className="lg:col-span-7 text-center lg:text-left space-y-5">
              <p className="eyebrow !text-[#FFEDB3]">Begin Your Tale</p>
              <h2 className="!text-[#FFF6EF] lg:!text-left">Ready to Meet Your Star?</h2>
              <p className="text-[#E4DCF6] max-w-[420px] mx-auto lg:mx-0">
                Uncover your illustrated zodiac card and the scent bottled for your sky.
              </p>
              <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-4">
                <Link to="/find" className="btn-primary">
                  <SparkleStar className="w-4 h-4 btn-sparkle" />
                  <span>Find My Sign</span>
                </Link>
                <Link to="/scents" className="btn-secondary-light">
                  Shop Scents
                </Link>
              </div>
            </RevealOnScroll>

            {/* Small Contact Card */}
            <RevealOnScroll delay={0.12} className="lg:col-span-5">
              <div className="storybook-card bg-[#FFF6EF] text-center space-y-4">
                <p className="eyebrow">Say Hello</p>
                <h3 className="font-serif-display text-2xl text-[#2B1B6E]">Send a Starry Note</h3>
                <p className="text-sm text-[#5E5A78]">
                  Leave your email and our perfumers will write right back.
                </p>

                {sent ? (
                  <div className="rounded-2xl bg-[#E4DCF6] text-[#2B1B6E] px-4 py-3.5 text-sm font-semibold flex items-center justify-center gap-2">
                    <SparkleStar className="w-4 h-4" />
                    <span>Note received under the stars.</span>
                  </div>
                ) : (
                  <form onSubmit={handleContact} className="space-y-3 pt-1">
                    <label htmlFor="story-contact-email" className="sr-only">
                      Your email
                    </label>
                    <input
                      id="story-contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full h-[48px] px-4 rounded-full bg-white border border-[#2B1B6E]/15 text-[#2B1B6E] placeholder:text-[#5E5A78]/60 text-sm font-semibold"
                    />
                    <button type="submit" className="btn-primary w-full !h-[48px]">
                      Send
                    </button>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>

        <div className="relative z-10 -mt-1">
          <BrushDivider fill="#1E1052" position="top" variant="wave" />
        </div>
      </section>
    </PageShell>
  );
}
