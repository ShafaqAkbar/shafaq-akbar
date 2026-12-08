import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SERVICES, type ServiceCategory } from '../data/portfolio';

interface ServicesSectionProps {
  onSelectService?: (serviceName: ServiceCategory) => void;
}

function ServiceGlyph({
  index,
  isActive,
}: {
  index: number;
  isActive: boolean;
}) {
  const stroke = isActive ? '#E05A33' : '#D94E28';
  const strokeSoft = isActive ? '#F5F2EB' : '#57534E';

  if (index === 0) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="14" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="20" cy="20" r="8" stroke={strokeSoft} strokeWidth="1.5" />
        <circle cx="20" cy="20" r="2.8" fill={stroke} />
      </svg>
    );
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
        <circle cx="17.5" cy="17.5" r="9.5" stroke={stroke} strokeWidth="1.6" />
        <line x1="24.5" y1="24.5" x2="33" y2="33" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M13 20 L16.5 16.5 L19.5 18.5 L23 14" stroke={strokeSoft} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (index === 2) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
        <path
          d="M20 7 L28.5 18.5 L23.5 32 H16.5 L11.5 18.5 Z"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line x1="20" y1="7" x2="20" y2="19.5" stroke={strokeSoft} strokeWidth="1.4" />
        <circle cx="20" cy="21" r="2" fill={stroke} />
      </svg>
    );
  }

  if (index === 3) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
        <circle cx="20" cy="20" r="11.5" stroke={stroke} strokeWidth="1.6" />
        <circle cx="20" cy="20" r="5.5" stroke={strokeSoft} strokeWidth="1.5" />
        <circle cx="20" cy="20" r="2" fill={stroke} />
      </svg>
    );
  }

  if (index === 4) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
        <path
          d="M7.5 9.5 H32.5 L23.5 21.5 V31 L16.5 27.5 V21.5 Z"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="14" r="2" fill={strokeSoft} />
      </svg>
    );
  }

  if (index === 5) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
        <rect x="6.5" y="8.5" width="27" height="23" rx="3.5" stroke={stroke} strokeWidth="1.6" />
        <line x1="6.5" y1="15" x2="33.5" y2="15" stroke={strokeSoft} strokeWidth="1.4" />
        <path d="M13 21 L10.5 23.5 L13 26" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 21 L21.5 23.5 L19 26" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" aria-hidden="true">
      <rect x="6.5" y="7.5" width="27" height="25" rx="3.5" stroke={stroke} strokeWidth="1.6" />
      <line x1="6.5" y1="14" x2="33.5" y2="14" stroke={strokeSoft} strokeWidth="1.4" />
      <path d="M12.5 26.5 L18 21 L22 23.5 L28 17.5" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="bg-[#F7F4EE] text-[#141210] border-t border-[#141210]/10 pt-20 sm:pt-28 pb-24 sm:pb-32 relative z-0 overflow-hidden"
    >
      <div className="px-5 sm:px-8 md:px-10">
        <FadeIn delay={0} y={24}>
          <div className="max-w-5xl mx-auto text-center mb-14 sm:mb-20">
            <h2
              className="font-display font-bold text-[#141210] leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 7.5rem)' }}
            >
              Services
            </h2>
            <p
              className="mt-5 text-base sm:text-xl font-normal text-[#4A4640] max-w-2xl mx-auto leading-snug"
              style={{ textWrap: 'balance' }}
            >
              Your competitors are guessing. Let&rsquo;s build the social
              strategy, Page-1 SEO, Meta ads, and UI/UX funnels that make your
              brand{' '}
              <span className="text-[#D94E28] font-semibold">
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px', amount: 0.05 }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredIndex(i)}
                className="relative"
              >
                {i === 0 && (
                  <div
                    aria-hidden="true"
                    className="h-[1px] w-full bg-[#141210]/15"
                  />
                )}

                <button
                  type="button"
                  onClick={() => onSelectService?.(service.name)}
                  onFocus={() => setHoveredIndex(i)}
                  className="relative w-full text-left my-1.5 py-6 sm:py-8 px-4 sm:px-7 cursor-pointer bg-transparent border-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28] rounded-xl"
                >
                  {isActive && (
                    <motion.div
                      layoutId="serviceRowHighlight"
                      aria-hidden="true"
                      className="absolute inset-0 rounded-xl bg-[#141210] z-0"
                      transition={{
                        duration: 0.18,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    />
                  )}

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-8">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 md:gap-12 flex-1">
                      <span
                        className={`font-display font-bold leading-none tabular-nums shrink-0 sm:w-[110px] md:w-[140px] transition-colors duration-150 ${
                          isActive ? 'text-[#E05A33]' : 'text-[#D94E28]'
                        }`}
                        style={{ fontSize: 'clamp(2.25rem, 6vw, 5.25rem)' }}
                      >
                        {service.number}
                      </span>

                      <div className="flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <ServiceGlyph index={i} isActive={isActive} />
                          <h3
                            className={`font-semibold tracking-tight transition-colors duration-150 ${
                              isActive ? 'text-[#F5F2EB]' : 'text-[#141210]'
                            }`}
                            style={{ fontSize: 'clamp(1.1rem, 2vw, 1.75rem)' }}
                          >
                            {service.name}
                          </h3>
                        </div>

                        <p
                          className={`font-normal leading-relaxed max-w-xl transition-colors duration-150 ${
                            isActive ? 'text-[#A8A298]' : 'text-[#4A4640]'
                          }`}
                          style={{
                            fontSize: 'clamp(0.9rem, 1.3vw, 1.05rem)',
                          }}
                        >
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 self-end sm:self-center transition-colors duration-150 ${
                        isActive
                          ? 'border-[#D94E28] bg-[#D94E28] text-[#FAF7F2]'
                          : 'border-[#141210]/20 bg-transparent text-[#141210]'
                      }`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>
                </button>

                <div
                  aria-hidden="true"
                  className="h-[1px] w-full bg-[#141210]/15"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
