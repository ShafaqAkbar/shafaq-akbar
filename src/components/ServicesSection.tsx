import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SERVICES, type ServiceCategory } from '../data/portfolio';

interface ServicesSectionProps {
  onSelectService?: (serviceName: ServiceCategory) => void;
}

const MARQUEE_ITEMS = [
  'Digital & Social Strategy',
  'Content Strategy & SEO',
  'Copywriting & Brand Messaging',
  'Meta Ads & Creative Ads',
  'B2B Lead Generation',
  'WordPress & Content',
  'UI/UX Web & Mobile Apps',
];

function ServiceKineticGlyph({
  index,
  isActive,
}: {
  index: number;
  isActive: boolean;
}) {
  const stroke = isActive ? '#F472B6' : '#C026D3';
  const strokeSoft = isActive ? '#E879F9' : '#7E22CE';

  if (index === 0) {
    // Digital & Social Media Marketing Strategy — broadcast signal / growth rings
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        animate={{ scale: isActive ? 1.08 : 1, rotate: isActive ? 12 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="17" stroke={stroke} strokeWidth="1.6" strokeDasharray="5 4" />
        <circle cx="24" cy="24" r="10" stroke={strokeSoft} strokeWidth="1.5" />
        <circle cx="24" cy="24" r="3.5" fill={stroke} />
        <circle cx="38" cy="14" r="2.5" fill={strokeSoft} />
      </motion.svg>
    );
  }

  if (index === 1) {
    // Content Strategy & SEO — search lens + rising rank bars
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        animate={{ rotate: isActive ? -10 : 0, scale: isActive ? 1.08 : 1 }}
        transition={{ type: 'spring', stiffness: 250, damping: 20 }}
        aria-hidden="true"
      >
        <circle cx="21" cy="21" r="11" stroke={stroke} strokeWidth="1.8" />
        <line x1="29.5" y1="29.5" x2="39" y2="39" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M16 24 L20 20 L23 22 L27 17" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    );
  }

  if (index === 2) {
    // Copywriting & Brand Messaging — editorial pen nib & spark
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        animate={{ rotate: isActive ? -12 : 0, y: isActive ? -2 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        aria-hidden="true"
      >
        <path
          d="M24 8 L34 22 L28 38 L20 38 L14 22 Z"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <line x1="24" y1="8" x2="24" y2="23" stroke={strokeSoft} strokeWidth="1.5" />
        <circle cx="24" cy="25" r="2.5" fill={stroke} />
      </motion.svg>
    );
  }

  if (index === 3) {
    // Meta Ads & Creative Ads — precision ad target + creative spark
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        animate={{ scale: isActive ? 1.1 : 1, rotate: isActive ? 8 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="14" stroke={stroke} strokeWidth="1.75" />
        <circle cx="24" cy="24" r="7" stroke={strokeSoft} strokeWidth="1.5" />
        <circle cx="24" cy="24" r="2.2" fill={stroke} />
        <line x1="24" y1="5" x2="24" y2="11" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="24" y1="37" x2="24" y2="43" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="5" y1="24" x2="11" y2="24" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="37" y1="24" x2="43" y2="24" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" />
      </motion.svg>
    );
  }

  if (index === 4) {
    // B2B Content Marketing & Lead Generation — conversion funnel nodes
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        animate={{ scale: isActive ? 1.08 : 1, y: isActive ? 2 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        aria-hidden="true"
      >
        <path
          d="M9 11 H39 L28 26 V37 L20 33 V26 Z"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="16" r="2" fill={strokeSoft} />
        <circle cx="24" cy="16" r="2" fill={stroke} />
        <circle cx="31" cy="16" r="2" fill={strokeSoft} />
      </motion.svg>
    );
  }

  if (index === 5) {
    // WordPress Development & Content Writing — browser + editorial lines
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
        animate={{ scale: isActive ? 1.08 : 1, rotate: isActive ? 6 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        aria-hidden="true"
      >
        <rect x="8" y="10" width="32" height="28" rx="5" stroke={stroke} strokeWidth="1.75" />
        <line x1="8" y1="18" x2="40" y2="18" stroke={strokeSoft} strokeWidth="1.4" />
        <path d="M16 25 L13 28 L16 31" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 25 L26 28 L23 31" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="30" y1="26" x2="35" y2="26" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="30" y1="30" x2="34" y2="30" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" />
      </motion.svg>
    );
  }

  // UI/UX Design & App Optimization — layout frame + conversion lift arrow
  return (
    <motion.svg
      viewBox="0 0 48 48"
      fill="none"
      className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
      animate={{ scale: isActive ? 1.08 : 1, rotate: isActive ? -6 : 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      aria-hidden="true"
    >
      <rect x="8" y="9" width="32" height="30" rx="5" stroke={stroke} strokeWidth="1.75" />
      <line x1="8" y1="17" x2="40" y2="17" stroke={strokeSoft} strokeWidth="1.4" />
      <path d="M15 32 L22 25 L27 28 L34 21" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29 21 H34 V26" stroke={strokeSoft} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </motion.svg>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="bg-[#FAF5FF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] pt-10 sm:pt-14 md:pt-16 pb-28 sm:pb-36 md:pb-44 relative z-0 overflow-hidden"
    >
      {/* Kinetic editorial marquee divider */}
      <FadeIn delay={0} y={16}>
        <div
          aria-hidden="true"
          className="w-full overflow-hidden border-y border-[#0A0612]/10 py-3.5 mb-14 sm:mb-20 select-none"
        >
          <motion.div
            className="flex items-center gap-10 whitespace-nowrap w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-10 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#0A0612]/55"
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 rotate-45 bg-[#C026D3]/70 inline-block" />
              </span>
            ))}
          </motion.div>
        </div>
      </FadeIn>

      <div className="px-5 sm:px-8 md:px-10">
        <FadeIn delay={0} y={40}>
          <div className="max-w-5xl mx-auto text-center mb-14 sm:mb-20 md:mb-24">
            <h2
              className="text-[#0A0612] font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              Services
            </h2>
            <p className="mt-5 text-base sm:text-xl font-medium text-[#0A0612]/80 max-w-2xl mx-auto leading-snug">
              Your competitors are guessing. Let&rsquo;s build the social
              strategy, Page-1 SEO, Meta ads, and UI/UX funnels that make your
              brand{' '}
              <span className="text-[#C026D3] font-semibold">
                impossible to ignore
              </span>{' '}
              and effortless to buy from.
            </p>
          </div>
        </FadeIn>

        <div
          className="max-w-5xl mx-auto flex flex-col"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {SERVICES.map((service, i) => {
            const isActive = hoveredIndex === i;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px', amount: 0.05 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                className="relative"
              >
                {/* Animated hairline top divider on first item */}
                {i === 0 && (
                  <motion.div
                    aria-hidden="true"
                    className="h-[1px] w-full bg-[#0A0612]/15 origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => onSelectService?.(service.name)}
                  onFocus={() => setHoveredIndex(i)}
                  className="relative w-full text-left py-7 sm:py-9 md:py-11 px-4 sm:px-7 md:px-9 cursor-pointer bg-transparent border-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C026D3] rounded-3xl"
                >
                  {/* Shared-layout sliding dark spotlight backdrop */}
                  {isActive && (
                    <motion.div
                      layoutId="serviceRowHighlight"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-3xl bg-[#0A0612] shadow-[0_20px_50px_rgba(10,6,18,0.22)] z-0"
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 32,
                      }}
                    />
                  )}

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 md:gap-12 flex-1">
                      {/* Animated editorial number */}
                      <motion.span
                        className="font-black leading-none tabular-nums shrink-0 sm:w-[140px] md:w-[190px] transition-colors duration-200"
                        animate={{
                          x: isActive ? 8 : 0,
                          color: isActive ? '#E879F9' : '#C026D3',
                        }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        style={{ fontSize: 'clamp(2.8rem, 8.5vw, 120px)' }}
                      >
                        {service.number}
                      </motion.span>

                      <div className="flex flex-col flex-1">
                        <div className="flex items-center gap-3.5 mb-2 sm:mb-2.5">
                          <ServiceKineticGlyph index={i} isActive={isActive} />
                          <h3
                            className={`font-semibold uppercase tracking-tight transition-colors duration-200 ${
                              isActive ? 'text-[#FAF5FF]' : 'text-[#0A0612]'
                            }`}
                            style={{ fontSize: 'clamp(1.1rem, 2.2vw, 2.05rem)' }}
                          >
                            {service.name}
                          </h3>
                        </div>

                        <p
                          className={`font-light leading-relaxed max-w-xl transition-colors duration-200 ${
                            isActive ? 'text-[#A89BBF]' : 'text-[#0A0612]/70'
                          }`}
                          style={{
                            fontSize: 'clamp(0.88rem, 1.45vw, 1.12rem)',
                          }}
                        >
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Kinetic action arrow */}
                    <motion.span
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full border flex items-center justify-center shrink-0 self-end sm:self-center transition-colors duration-200 ${
                        isActive
                          ? 'border-[#F472B6] bg-[#C026D3] text-white'
                          : 'border-[#0A0612]/20 bg-transparent text-[#0A0612]'
                      }`}
                      animate={{
                        scale: isActive ? 1.08 : 1,
                        rotate: isActive ? 12 : 0,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 20,
                      }}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </motion.span>
                  </div>
                </button>

                {/* Animated hairline bottom divider */}
                <motion.div
                  aria-hidden="true"
                  className="h-[1px] w-full bg-[#0A0612]/15 origin-left"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.08 + i * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
