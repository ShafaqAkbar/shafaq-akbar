import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_PORTRAIT_URL, type ServiceCategory } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface PortfolioCoverProps {
  isOpen: boolean;
  onEnter: (targetSectionId?: string, category?: ServiceCategory) => void;
}

const INDEX_PREVIEWS: Array<{
  num: string;
  label: string;
  category: ServiceCategory;
}> = [
  {
    num: '01',
    label: 'Social & Meta Ads',
    category: 'Digital & Social Media Marketing Strategy',
  },
  {
    num: '02',
    label: 'Content, SEO & Copy',
    category: 'Content Strategy & SEO',
  },
  {
    num: '03',
    label: 'WordPress & UI/UX',
    category: 'UI/UX Design & App Optimization',
  },
];

export function PortfolioCover({ isOpen, onEnter }: PortfolioCoverProps) {
  const prefersReducedMotion = useReducedMotion();
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Enter' ||
        e.key === ' ' ||
        e.key === 'ArrowDown' ||
        e.key === 'Escape'
      ) {
        e.preventDefault();
        onEnter();
      }
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 24) {
        onEnter();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('wheel', handleWheel, { passive: true });

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [isOpen, onEnter]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Shafaq Akbar Portfolio Cover"
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { y: '-100%', opacity: 0.98 }
          }
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          onTouchStart={(e) => {
            touchStartY.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartY.current === null) return;
            const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
            if (touchStartY.current - endY > 40) {
              onEnter();
            }
            touchStartY.current = null;
          }}
          className="fixed inset-0 z-50 bg-[#0A0612] p-3 sm:p-5 md:p-6 flex items-stretch justify-stretch shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 72% 54% at 50% 45%, rgba(192, 38, 211, 0.24) 0%, rgba(244, 63, 94, 0.08) 40%, rgba(10, 6, 18, 0.98) 72%, #0A0612 100%)',
          }}
        >
          {/* Architectural outer portfolio folio frame */}
          <div className="relative w-full h-full rounded-[28px] sm:rounded-[38px] md:rounded-[48px] border border-[#D946EF]/30 bg-[#0A0612]/45 backdrop-blur-sm px-5 py-6 sm:px-9 sm:py-8 md:px-12 md:py-10 flex flex-col justify-between overflow-hidden">
            {/* Subtle corner accent hairline glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full bg-[#D946EF]/15 blur-3xl"
            />

            {/* Top Editorial Masthead */}
            <motion.header
              initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#D946EF]/15 pb-4 sm:pb-5"
            >
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#FAF5FF] whitespace-nowrap">
                Shafaq Akbar
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#E879F9]/85 tabular-nums whitespace-nowrap">
                Selected Works &middot; 2022 &mdash; 2026
              </span>
            </motion.header>

            {/* Center Focal Cover Composition */}
            <div className="relative z-10 my-auto py-6 flex flex-col items-center text-center">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center gap-3 mb-4 sm:mb-5"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-[#D946EF]/55 shadow-[0_0_24px_rgba(217,70,239,0.28)] bg-[#140D24]">
                  <ResilientImage
                    src={HERO_PORTRAIT_URL}
                    alt="Shafaq Akbar portrait"
                    fallbackLabel="Shafaq Akbar"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#F472B6] font-medium">
                  Growth, Content &amp; UI/UX Strategist
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="hero-heading font-black uppercase tracking-tight leading-[0.88] select-none"
                style={{
                  fontSize: 'clamp(3.35rem, 14.5vw, 11.2rem)',
                  filter: 'drop-shadow(0 0 36px rgba(217, 70, 239, 0.28))',
                }}
              >
                PORTFOLIO
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.22,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base md:text-lg font-light text-[#A89BBF] leading-relaxed"
              >
                High-ROAS Meta Ads, Page-1 Google SEO, Conversion Copywriting
                &amp; Web &amp; Mobile App UI/UX.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-7 sm:mt-9 flex flex-col items-center gap-3.5"
              >
                <motion.button
                  type="button"
                  onClick={() => onEnter()}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-3 rounded-full text-white font-semibold uppercase tracking-widest px-8 py-3.5 sm:px-10 sm:py-4 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0ABFC]"
                  style={{
                    background:
                      'linear-gradient(123deg, #7E22CE 0%, #C026D3 50%, #F43F5E 100%)',
                    boxShadow:
                      '0px 8px 28px rgba(192, 38, 211, 0.44), 0px 2px 10px rgba(244, 114, 182, 0.3) inset',
                    outline: '1.5px solid rgba(250, 245, 255, 0.45)',
                    outlineOffset: '-3px',
                  }}
                >
                  <span>Enter Portfolio</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </motion.button>

                <span className="text-[11px] uppercase tracking-[0.24em] text-[#A89BBF]/70">
                  Click or scroll down to reveal
                </span>
              </motion.div>
            </div>

            {/* Bottom Cover Table of Contents / Quick Jump */}
            <motion.footer
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.34,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 border-t border-[#D946EF]/15 pt-4 sm:pt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6"
            >
              {INDEX_PREVIEWS.map((item) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => onEnter('projects', item.category)}
                  className="group flex items-center justify-between gap-2 text-left py-1.5 cursor-pointer bg-transparent border-0 text-[#A89BBF] hover:text-[#FAF5FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF] rounded-lg"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xs font-bold text-[#E879F9] tabular-nums shrink-0">
                      {item.num}
                    </span>
                    <span className="text-xs sm:text-sm uppercase tracking-wider truncate">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#E879F9]/75 group-hover:text-[#F472B6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </motion.footer>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
