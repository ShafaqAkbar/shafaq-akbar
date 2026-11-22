import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import {
  StrategyGrowthIcon,
  BrandOrbitIcon,
  ViralReachIcon,
} from './AboutAnimatedIcons';

interface AboutSectionProps {
  onOpenContact: () => void;
}

interface StatCardItem {
  id: string;
  metricTop: string;
  metricSub?: string;
  description: string;
  icon: ReactNode;
  clipPath: string;
  staggerClass: string;
}

const STAT_CARDS: StatCardItem[] = [
  {
    id: 'years',
    metricTop: '4+',
    metricSub: 'YEARS',
    description:
      'Scaling D2C, SaaS, and service brands through full-funnel creative strategy, SEO, and paid social.',
    icon: <StrategyGrowthIcon />,
    clipPath: 'polygon(48px 0, 100% 0, 100% 100%, 0 100%, 0 48px)',
    staggerClass: '',
  },
  {
    id: 'brands',
    metricTop: '50+',
    description:
      'Ambitious brands transformed with sharper messaging, conversion landing pages, and growth campaigns.',
    icon: <BrandOrbitIcon />,
    clipPath: 'polygon(0 0, 100% 0, 100% 100%, 48px 100%, 0 calc(100% - 48px))',
    staggerClass: 'md:mt-16',
  },
  {
    id: 'reach',
    metricTop: '10M+',
    description:
      'Organic impressions and qualified buyer clicks driven across Instagram, LinkedIn, and Google Search.',
    icon: <ViralReachIcon />,
    clipPath: 'polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 0 100%)',
    staggerClass: '',
  },
];

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#0A0612] px-5 sm:px-8 md:px-10 py-24 sm:py-32 md:py-40 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top 2-column editorial split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-16 sm:mb-24 md:mb-28">
          <div className="md:col-span-5">
            <FadeIn delay={0} y={32}>
              <h2
                className="hero-heading font-black uppercase leading-[0.95] tracking-tight"
                style={{ fontSize: 'clamp(2.75rem, 5.2vw, 4.75rem)' }}
              >
                ABOUT
                <br />
                ME
              </h2>
            </FadeIn>
          </div>

          <div className="md:col-span-7 md:pt-2 flex flex-col gap-5">
            <FadeIn delay={0.12} y={24}>
              <p
                className="text-[#FAF5FF]/90 font-light leading-relaxed"
                style={{ fontSize: 'clamp(0.95rem, 1.35vw, 1.18rem)' }}
              >
                Great brands don&rsquo;t just post&mdash;they capture search
                intent, win the feed, and convert cold traffic. With 4+ years
                across social strategy, performance Meta ads, SEO content, and
                UI/UX, I turn scattered marketing into predictable revenue.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} y={24}>
              <p
                className="text-[#A89BBF] font-light leading-relaxed"
                style={{ fontSize: 'clamp(0.95rem, 1.35vw, 1.18rem)' }}
              >
                Whether you need Page-1 Google rankings, scroll-stopping ad
                creatives, or a high-converting web and mobile experience, every
                deliverable is engineered for measurable ROI.
              </p>
            </FadeIn>

            <FadeIn delay={0.28} y={16} className="pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-3.5 text-sm sm:text-base font-medium text-[#FAF5FF] hover:text-[#F472B6] transition-colors duration-200 group cursor-pointer bg-transparent border-0"
              >
                <span>Work with Shafaq</span>
                <span className="w-8 h-8 border border-[#D946EF]/60 flex items-center justify-center group-hover:border-[#F472B6] group-hover:bg-[#D946EF]/20 transition-colors duration-200">
                  <ArrowUpRight className="w-4 h-4 text-[#E879F9] group-hover:text-[#F472B6] transition-colors duration-200" />
                </span>
              </button>
            </FadeIn>
          </div>
        </div>

        {/* Bottom 3 staggered chamfered dark stat cards with bespoke animated icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 items-start">
          {STAT_CARDS.map((card, index) => (
            <FadeIn
              key={card.id}
              delay={0.1 + index * 0.12}
              y={36}
              className={card.staggerClass}
            >
              <div
                className="p-[1px] bg-gradient-to-br from-[#D946EF]/55 via-[#F472B6]/20 to-[#FAF5FF]/12"
                style={{ clipPath: card.clipPath }}
              >
                <article
                  className="relative min-h-[340px] sm:min-h-[370px] bg-gradient-to-br from-[#1D1333] via-[#140D24] to-[#0D0817] p-7 sm:p-8 flex flex-col justify-end overflow-hidden"
                  style={{ clipPath: card.clipPath }}
                >
                  {/* Custom animated portfolio icon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-2 -right-2 w-[205px] h-[205px] sm:w-[225px] sm:h-[225px] z-0"
                  >
                    {card.icon}
                  </div>

                  {/* Subtle readability scrim behind lower-left copy */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0817] via-[#0D0817]/50 to-transparent z-[1]"
                  />

                  <div className="relative z-10 mt-auto pt-32">
                    <div className="mb-3">
                      <span
                        className="block font-bold uppercase tracking-tight leading-[0.95] text-[#E879F9] tabular-nums"
                        style={{ fontSize: 'clamp(2.4rem, 3.8vw, 3.35rem)' }}
                      >
                        {card.metricTop}
                      </span>
                      {card.metricSub && (
                        <span
                          className="block font-bold uppercase tracking-tight leading-[0.95] text-[#F472B6]"
                          style={{ fontSize: 'clamp(2rem, 3.2vw, 2.85rem)' }}
                        >
                          {card.metricSub}
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-[0.95rem] font-light text-[#FAF5FF]/75 leading-relaxed max-w-[260px]">
                      {card.description}
                    </p>
                  </div>
                </article>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
