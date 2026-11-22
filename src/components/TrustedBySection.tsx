import type { ReactNode } from 'react';
import { FadeIn } from './FadeIn';

interface TrustedBrand {
  id: string;
  name: string;
  wordmarkClass: string;
  mark: ReactNode;
}

const TRUSTED_BRANDS: TrustedBrand[] = [
  {
    id: 'aurelia',
    name: 'AURELIA',
    wordmarkClass: 'tracking-[0.22em] font-semibold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M9 19 C11.5 12, 16.5 12, 19 19"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="14" cy="9.5" r="1.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'pulsepay',
    name: 'PulsePay',
    wordmarkClass: 'tracking-tight font-bold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <rect x="3.5" y="5.5" width="21" height="17" rx="4.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7.5 14 H11 L13 9.5 L15.5 18.5 L17.5 14 H20.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'strata',
    name: 'STRATA',
    wordmarkClass: 'tracking-[0.18em] font-bold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <path
          d="M14 4.5 L23.5 9.5 L14 14.5 L4.5 9.5 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 14.2 L14 19.2 L23.5 14.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.5 18.8 L14 23.8 L23.5 18.8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'kora',
    name: 'KORA',
    wordmarkClass: 'tracking-[0.2em] font-semibold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10.5 17.5 L13 11.5 L19 9 L16.5 15 Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'kova',
    name: 'KOVA',
    wordmarkClass: 'tracking-[0.2em] font-black',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <path d="M6 21 L12 7 L16 14 L22 7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="21" cy="20" r="2.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'harbor',
    name: 'HARBOR',
    wordmarkClass: 'tracking-[0.16em] font-semibold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <path d="M6 22 V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M22 22 V6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M6 14 H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M10.5 6 V22" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
        <path d="M17.5 6 V22" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: 'forma',
    name: 'FORMA',
    wordmarkClass: 'tracking-[0.16em] font-bold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <rect x="4.5" y="4.5" width="19" height="19" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.5 14 H14 V23.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18.5" cy="9.5" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'onda',
    name: 'ONDA',
    wordmarkClass: 'tracking-[0.24em] font-semibold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <path d="M5 12 Q9.5 7 14 12 T23 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M5 17 Q9.5 12 14 17 T23 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'orbis',
    name: 'ORBIS',
    wordmarkClass: 'tracking-[0.22em] font-semibold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="14" cy="14" rx="4.5" ry="10" stroke="currentColor" strokeWidth="1.4" />
        <line x1="4" y1="14" x2="24" y2="14" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'verve',
    name: 'VERVE',
    wordmarkClass: 'tracking-[0.18em] font-black italic',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <path
          d="M5 8 L12.5 21 L23 7"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 8 L15.5 15.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'kura',
    name: 'KURA',
    wordmarkClass: 'tracking-[0.2em] font-bold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <rect x="6" y="6" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="14" cy="14" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    id: 'meridian',
    name: 'MERIDIAN',
    wordmarkClass: 'tracking-[0.15em] font-semibold',
    mark: (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" aria-hidden="true">
        <path d="M5 21 L10 9 L14 16 L18 9 L23 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function TrustedBySection() {
  return (
    <section
      aria-label="Trusted by brands and clients"
      className="bg-[#0A0612] border-y border-[#D946EF]/15 py-10 sm:py-12 relative z-10 overflow-hidden"
    >
      <FadeIn delay={0} y={16}>
        <div className="max-w-4xl mx-auto px-5 sm:px-8 mb-7 sm:mb-9 flex items-center gap-4 sm:gap-6">
          <div
            aria-hidden="true"
            className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D946EF]/35"
          />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#E879F9]/85 font-medium whitespace-nowrap">
            Trusted By 50+ Global Brands
          </span>
          <div
            aria-hidden="true"
            className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D946EF]/35"
          />
        </div>
      </FadeIn>

      <FadeIn delay={0.12} y={24}>
        <div className="relative marquee-row overflow-hidden">
          {/* Soft left & right edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 md:w-40 bg-gradient-to-r from-[#0A0612] to-transparent z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 md:w-40 bg-gradient-to-l from-[#0A0612] to-transparent z-20"
          />

          <div className="marquee-track-left flex items-center gap-12 sm:gap-16 md:gap-20 w-max py-1">
            {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="group inline-flex items-center gap-3 text-[#A89BBF]/85 hover:text-[#FAF5FF] transition-all duration-200 hover:scale-[1.04] select-none shrink-0 cursor-default"
              >
                <span className="text-[#E879F9]/80 group-hover:text-[#F472B6] transition-colors duration-200">
                  {brand.mark}
                </span>
                <span
                  className={`text-base sm:text-lg md:text-xl uppercase leading-none ${brand.wordmarkClass}`}
                >
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
