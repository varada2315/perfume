import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BrushDivider, StarloreLogo, Starfield, SparkleStar } from './StorybookElements';

export function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="relative mt-auto">
      <BrushDivider fill="#1E1052" position="bottom" variant="gentle" cosmicScatter />
      <div className="relative bg-[#1E1052] text-[#FFF6EF] pt-16 pb-12 overflow-hidden">
        {/* Painterly grain & faint cosmic nebula matching dark story band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            background:
              'radial-gradient(ellipse 45% 55% at 15% 25%, rgba(91, 63, 184, 0.34) 0%, transparent 72%), radial-gradient(ellipse 40% 50% at 88% 20%, rgba(246, 211, 232, 0.16) 0%, transparent 70%)',
          }}
        />
        <div aria-hidden="true" className="absolute inset-0 cosmic-grain" />

        {/* Faint painterly crescent moon */}
        <img
          src="/images/hero-moon.webp"
          alt=""
          aria-hidden="true"
          width="480"
          height="480"
          loading="lazy"
          className="pointer-events-none select-none absolute -top-6 right-4 sm:right-10 w-24 sm:w-32 opacity-22 mix-blend-screen"
        />

        <Starfield density="rich" />

        <div className="relative z-10 max-w-[1120px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/12">
            {/* Column 1: Logo & tagline */}
            <div className="space-y-4">
              <Link to="/" aria-label="Starlore home">
                <StarloreLogo light />
              </Link>
              <p className="text-[#E4DCF6]/85 text-[15px] max-w-[260px]">
                Scents written in the stars.
              </p>
            </div>

            {/* Column 2: Quick links */}
            <div>
              <p className="eyebrow !text-[#E4DCF6]/70 mb-4">Explore</p>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link
                    to="/"
                    className="text-[#FFF6EF]/85 hover:text-[#FFEDB3] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/find"
                    className="text-[#FFF6EF]/85 hover:text-[#FFEDB3] transition-colors"
                  >
                    Find My Sign
                  </Link>
                </li>
                <li>
                  <Link
                    to="/scents"
                    className="text-[#FFF6EF]/85 hover:text-[#FFEDB3] transition-colors"
                  >
                    Scents
                  </Link>
                </li>
                <li>
                  <Link
                    to="/story"
                    className="text-[#FFF6EF]/85 hover:text-[#FFEDB3] transition-colors"
                  >
                    Our Story
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Newsletter */}
            <div>
              <p className="eyebrow !text-[#E4DCF6]/70 mb-4">Starlight Letters</p>
              {joined ? (
                <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-[#FFEDB3] flex items-center gap-2">
                  <SparkleStar className="w-4 h-4 shrink-0" />
                  <span>Welcome under the stars. Watch your inbox.</span>
                </div>
              ) : (
                <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-2.5">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@starlight.com"
                    className="flex-1 h-[48px] px-4 rounded-full bg-white/10 text-[#FFF6EF] placeholder:text-[#E4DCF6]/60 border border-white/15 focus:outline-none focus:border-[#E8B94A] text-sm"
                  />
                  <button
                    type="submit"
                    className="btn-primary !h-[48px] !px-6 text-sm shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#E4DCF6]/75">
            <p>© {new Date().getFullYear()} Starlore Perfume House. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Starlore on Instagram"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-[#FFF6EF] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#pinterest"
                onClick={(e) => e.preventDefault()}
                aria-label="Starlore on Pinterest"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/16 flex items-center justify-center text-[#FFF6EF] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.327-.088-.792-.167-2.008.035-2.873.182-.78 1.172-4.967 1.172-4.967s-.299-.599-.299-1.484c0-1.39.806-2.428 1.809-2.428.853 0 1.265.641 1.265 1.409 0 .858-.546 2.142-.828 3.332-.236.996.499 1.808 1.482 1.808 1.779 0 3.146-1.876 3.146-4.583 0-2.396-1.722-4.072-4.181-4.072-2.848 0-4.52 2.136-4.52 4.344 0 .86.331 1.783.744 2.284a.3.3 0 0 1 .069.288c-.076.316-.244.996-.277 1.135-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
