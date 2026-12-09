import { useId } from 'react';

/**
 * Hand-painted gouache brush-stroke section divider (never a straight line).
 * Optionally scatters tiny gold stars & delicate constellation fragments along the rim.
 */
export function BrushDivider({
  fill = '#FFF6EF',
  position = 'bottom',
  flip = false,
  className = '',
  variant = 'gentle',
  cosmicScatter = false,
}) {
  const uid = useId().replace(/:/g, '');
  const filterId = `brush-${uid}`;

  const paths = {
    gentle:
      'M-24 44 C 180 86, 390 96, 620 74 C 840 52, 1080 84, 1280 56 C 1365 44, 1420 34, 1464 26 L 1464 120 L -24 120 Z',
    sweep:
      'M-24 22 C 210 74, 490 94, 760 88 C 1030 82, 1270 58, 1464 16 L 1464 120 L -24 120 Z',
    wave:
      'M-24 52 C 150 26, 340 84, 580 68 C 820 52, 1010 92, 1240 60 C 1340 46, 1410 38, 1464 34 L 1464 120 L -24 120 Z',
  };

  const d = paths[variant] || paths.gentle;
  const isTop = position === 'top';

  return (
    <div
      aria-hidden="true"
      className={`relative pointer-events-none select-none w-full overflow-hidden leading-none ${
        isTop ? ' -mb-px' : ' -mt-px'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`block w-full h-[44px] sm:h-[64px] md:h-[84px] ${
          isTop ? 'rotate-180' : ''
        } ${flip ? '-scale-x-100' : ''}`}
      >
        <defs>
          <filter id={filterId} x="-2%" y="-15%" width="104%" height="130%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.09"
              numOctaves="3"
              seed="11"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="4.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
        <path d={d} fill={fill} filter={`url(#${filterId})`} />
      </svg>

      {cosmicScatter && (
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {/* Left delicate constellation fragment along the brush rim */}
          <g stroke="#E8B94A" strokeOpacity="0.48" strokeWidth="1" fill="#E8B94A">
            <line x1="168" y1="42" x2="218" y2="54" />
            <line x1="218" y1="54" x2="262" y2="38" />
            <circle cx="168" cy="42" r="2.2" />
            <circle cx="218" cy="54" r="2.8" />
            <circle cx="262" cy="38" r="2" />
          </g>
          {/* Center tiny golden sparkles */}
          <g fill="#E8B94A" fillOpacity="0.72">
            <path d="M680 42 L682 48 L688 50 L682 52 L680 58 L678 52 L672 50 L678 48 Z" />
            <circle cx="718" cy="60" r="1.8" />
          </g>
          {/* Right delicate constellation fragment */}
          <g stroke="#E8B94A" strokeOpacity="0.46" strokeWidth="1" fill="#E8B94A">
            <line x1="1150" y1="56" x2="1205" y2="44" />
            <line x1="1205" y1="44" x2="1248" y2="52" />
            <circle cx="1150" cy="56" r="2" />
            <circle cx="1205" cy="44" r="2.8" />
            <circle cx="1248" cy="52" r="2.2" />
          </g>
        </svg>
      )}
    </div>
  );
}

/**
 * Tiny four-point golden star sparkle icon.
 */
export function SparkleStar({ className = 'w-4 h-4', color = '#E8B94A' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.5L14.1 9.4L21 11.5L14.1 13.6L12 20.5L9.9 13.6L3 11.5L9.9 9.4L12 2.5Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Ambient twinkling starfield overlay for dark --night sections.
 */
const DEFAULT_STARS = [
  { top: '10%', left: '7%', size: 10, delay: '0s', duration: '3.6s' },
  { top: '22%', left: '19%', size: 7, delay: '0.9s', duration: '4.2s' },
  { top: '14%', left: '37%', size: 6, delay: '1.7s', duration: '3.4s' },
  { top: '18%', left: '62%', size: 11, delay: '0.4s', duration: '4.5s' },
  { top: '28%', left: '84%', size: 8, delay: '1.2s', duration: '3.8s' },
  { top: '46%', left: '12%', size: 6, delay: '2.1s', duration: '4.1s' },
  { top: '54%', left: '91%', size: 9, delay: '0.3s', duration: '3.9s' },
  { top: '66%', left: '26%', size: 5, delay: '0.6s', duration: '3.5s' },
  { top: '72%', left: '68%', size: 9, delay: '1.5s', duration: '4.4s' },
  { top: '60%', left: '80%', size: 6, delay: '2.4s', duration: '3.7s' },
  { top: '82%', left: '46%', size: 7, delay: '1.0s', duration: '4.0s' },
  { top: '36%', left: '50%', size: 5, delay: '1.9s', duration: '4.6s' },
  { top: '78%', left: '14%', size: 8, delay: '0.8s', duration: '3.8s' },
  { top: '12%', left: '92%', size: 7, delay: '1.4s', duration: '4.3s' },
];

export function Starfield({ className = '', density = 'normal' }) {
  const stars =
    density === 'light'
      ? DEFAULT_STARS.slice(0, 7)
      : density === 'rich'
      ? DEFAULT_STARS
      : DEFAULT_STARS.slice(0, 10);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {stars.map((star, idx) => (
        <span
          key={idx}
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
          <SparkleStar className="w-full h-full" color="#E8B94A" />
        </span>
      ))}
    </div>
  );
}

/**
 * Brand wordmark: "Starlore" in Fraunces with a tiny golden star tucked over the "o".
 */
export function StarloreLogo({ light = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-baseline font-serif-display text-[1.6rem] font-medium tracking-[-0.02em] select-none ${
        light ? 'text-[#FFF6EF]' : 'text-[#2B1B6E]'
      } ${className}`}
    >
      <span>Starl</span>
      <span className="relative inline-block">
        <SparkleStar
          className="w-[11px] h-[11px] absolute -top-[4px] left-1/2 -translate-x-1/2"
          color="#E8B94A"
        />
        o
      </span>
      <span>re</span>
    </span>
  );
}
