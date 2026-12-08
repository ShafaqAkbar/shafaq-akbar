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
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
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
          className="fixed inset-0 z-50 bg-[#11100E] p-3 sm:p-5 md:p-7 flex items-stretch justify-stretch"
        >
          {/* Crisp editorial monograph cover frame */}
          <div className="relative w-full h-full rounded-xl border border-[#F5F2EB]/15 bg-[#151411] px-5 py-6 sm:px-9 sm:py-8 md:px-12 md:py-10 flex flex-col justify-between overflow-hidden">
            {/* Top Editorial Masthead */}
            <motion.header
              initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F2EB]/12 pb-4 sm:pb-5"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#F5F2EB] whitespace-nowrap">
                Shafaq Akbar
              </span>
              <span className="text-xs sm:text-sm text-[#A8A298] tabular-nums whitespace-nowrap">
                Selected Works, 2022 &mdash; 2026
              </span>
            </motion.header>

            {/* Center Focal Cover Composition */}
            <div className="relative z-10 my-auto py-6 flex flex-col items-center text-center">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center gap-3 mb-5 sm:mb-6"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-[#F5F2EB]/25 bg-[#1A1815]">
                  <ResilientImage
                    src={HERO_PORTRAIT_URL}
                    alt="Shafaq Akbar portrait"
                    fallbackLabel="Shafaq Akbar"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span
                  className="text-sm sm:text-base font-medium text-[#E05A33] leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  Social Media Strategist &middot; Content &amp; Growth
                </span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.58,
                  delay: 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display font-bold text-[#F5F2EB] leading-[0.9] select-none"
                style={{
                  fontSize: 'clamp(3.3rem, 13.5vw, 10.5rem)',
                }}
              >
                Portfolio
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.52,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-5 max-w-2xl text-sm sm:text-base md:text-lg font-normal text-[#A8A298] leading-relaxed"
                style={{ textWrap: 'balance' }}
              >
                Meta Ads, Page-1 Google SEO, Conversion Copywriting, and Web
                &amp; Mobile App UI/UX for growth-focused brands.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.26,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mt-7 sm:mt-9 flex flex-col items-center gap-3"
              >
                <motion.button
                  type="button"
                  onClick={() => onEnter()}
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#D94E28] hover:bg-[#C04220] text-[#FAF7F2] font-medium tracking-wide px-8 py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#151411]"
                >
                  <span>Enter Portfolio</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </motion.button>

                <span className="text-xs text-[#A8A298]">
                  Click or scroll down to open
                </span>
              </motion.div>
            </div>

            {/* Bottom Cover Table of Contents / Quick Jump */}
            <motion.footer
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative z-10 border-t border-[#F5F2EB]/12 pt-4 sm:pt-5 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#F5F2EB]/10"
            >
              {INDEX_PREVIEWS.map((item) => (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => onEnter('projects', item.category)}
                  className="group flex items-center justify-between gap-3 text-left py-2.5 sm:py-1 sm:px-5 sm:first:pl-0 sm:last:pr-0 cursor-pointer bg-transparent border-0 text-[#A8A298] hover:text-[#F5F2EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28] rounded-md"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="text-xs font-semibold text-[#E05A33] tabular-nums shrink-0">
                      {item.num}
                    </span>
                    <span className="text-sm font-medium truncate">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 text-[#A8A298] group-hover:text-[#E05A33] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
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
