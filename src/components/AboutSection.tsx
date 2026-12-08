import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';

interface AboutSectionProps {
  onOpenContact: () => void;
}

interface StatItem {
  id: string;
  metric: string;
  label: string;
  description: string;
}

const STAT_ITEMS: StatItem[] = [
  {
    id: 'years',
    metric: '4+ Years',
    label: 'Experience',
    description:
      'Scaling D2C, SaaS, and service brands through full-funnel creative strategy, SEO, and paid social.',
  },
  {
    id: 'brands',
    metric: '50+',
    label: 'Brands Grown',
    description:
      'Ambitious teams partnered with for sharper messaging, conversion landing pages, and growth campaigns.',
  },
  {
    id: 'reach',
    metric: '10M+',
    label: 'Organic & Paid Reach',
    description:
      'Impressions and qualified buyer clicks driven across Instagram, LinkedIn, and Google Search.',
  },
];

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#11100E] px-5 sm:px-8 md:px-10 py-24 sm:py-32 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top 2-column editorial split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-16 sm:mb-20">
          <div className="md:col-span-5">
            <FadeIn delay={0} y={24}>
              <h2
                className="font-display font-bold text-[#F5F2EB] leading-[0.95]"
                style={{ fontSize: 'clamp(2.6rem, 5vw, 4.5rem)' }}
              >
                About
                <br />
                Me
              </h2>
            </FadeIn>
          </div>

          <div className="md:col-span-7 md:pt-2 flex flex-col gap-5">
            <FadeIn delay={0.1} y={20}>
              <p
                className="text-[#F5F2EB] font-normal leading-relaxed"
                style={{ fontSize: 'clamp(1rem, 1.35vw, 1.18rem)' }}
              >
                Great brands don&rsquo;t just post&mdash;they capture search
                intent, win the feed, and convert cold traffic. With 4+ years
                across social strategy, performance Meta ads, SEO content, and
                UI/UX, I turn scattered marketing into predictable revenue.
              </p>
            </FadeIn>

            <FadeIn delay={0.16} y={20}>
              <p
                className="text-[#A8A298] font-normal leading-relaxed"
                style={{ fontSize: 'clamp(0.95rem, 1.25vw, 1.1rem)' }}
              >
                Whether you need Page-1 Google rankings, scroll-stopping ad
                creatives, or a high-converting web and mobile experience, every
                deliverable is built for measurable ROI.
              </p>
            </FadeIn>

            <FadeIn delay={0.22} y={14} className="pt-2">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-3 text-sm sm:text-base font-medium text-[#F5F2EB] hover:text-[#E05A33] transition-colors duration-150 group cursor-pointer bg-transparent border-0"
              >
                <span>Work with Shafaq</span>
                <span className="w-8 h-8 rounded-md border border-[#F5F2EB]/25 flex items-center justify-center group-hover:border-[#D94E28] group-hover:bg-[#D94E28]/15 transition-colors duration-150">
                  <ArrowUpRight className="w-4 h-4 text-[#E05A33] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </FadeIn>
          </div>
        </div>

        {/* Clean hairline-divided editorial track-record strip (zero decorative cards or floating glow) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 border-t border-[#F5F2EB]/12 pt-10 sm:pt-12">
          {STAT_ITEMS.map((item, index) => (
            <FadeIn
              key={item.id}
              delay={0.08 + index * 0.08}
              y={22}
              className="flex flex-col gap-2.5"
            >
              <span className="text-xs font-medium text-[#E05A33]">
                {item.label}
              </span>
              <span
                className="font-display font-bold text-[#F5F2EB] leading-none tabular-nums"
                style={{ fontSize: 'clamp(2.35rem, 3.8vw, 3.4rem)' }}
              >
                {item.metric}
              </span>
              <p className="text-sm sm:text-[0.95rem] font-normal text-[#A8A298] leading-relaxed max-w-sm mt-1">
                {item.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
