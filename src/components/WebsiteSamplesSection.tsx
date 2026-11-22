import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';
import {
  WEBSITE_SAMPLES,
  type SampleCategory,
  type WebsiteSample,
} from '../data/portfolio';

interface WebsiteSamplesSectionProps {
  onSelectSample: (sample: WebsiteSample) => void;
}

const CATEGORIES: Array<'All' | SampleCategory> = [
  'All',
  'Mobile Apps',
  'Websites',
  'SaaS & Dashboards',
  'E-Commerce',
];

export function WebsiteSamplesSection({
  onSelectSample,
}: WebsiteSamplesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SampleCategory>('All');

  const filteredSamples =
    activeCategory === 'All'
      ? WEBSITE_SAMPLES
      : WEBSITE_SAMPLES.filter((item) => item.category === activeCategory);

  return (
    <section
      id="samples"
      className="bg-[#0A0612] px-5 sm:px-8 md:px-10 pt-10 sm:pt-16 md:pt-20 pb-24 sm:pb-32 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={40}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16">
            <div>
              <span className="block text-xs sm:text-sm uppercase tracking-widest text-[#F472B6] mb-3">
                Mobile Apps &middot; Websites &middot; Dashboards
              </span>
              <h2
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.75rem, 9vw, 120px)' }}
              >
                UI &amp; Product Samples
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter UI samples by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#140D24] border border-[#D946EF]/25 self-start md:self-auto"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#C026D3] text-white'
                        : 'text-[#A89BBF] hover:text-[#FAF5FF]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredSamples.map((sample, idx) => (
            <FadeIn key={sample.id} delay={idx * 0.08} y={30}>
              <article className="rounded-[32px] sm:rounded-[40px] border border-[#D946EF]/25 bg-[#140D24] overflow-hidden flex flex-col h-full group">
                <button
                  type="button"
                  onClick={() => onSelectSample(sample)}
                  aria-label={`Preview ${sample.title} UI sample`}
                  className="w-full aspect-video overflow-hidden bg-[#1D1333] block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF]"
                >
                  <ResilientImage
                    src={sample.image}
                    alt={`${sample.title} UI design preview`}
                    fallbackLabel={sample.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-6 sm:p-8 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#A89BBF] mb-2">
                      <span>{sample.category}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="tabular-nums">{sample.year}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#FAF5FF] mb-2">
                      {sample.title}
                    </h3>

                    <p className="text-sm sm:text-base font-light text-[#A89BBF] leading-relaxed">
                      {sample.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#FAF5FF]/10">
                    <div className="flex items-center gap-1.5" aria-label="Sample color palette">
                      {sample.palette.map((hex) => (
                        <span
                          key={hex}
                          className="w-3.5 h-3.5 rounded-full border border-[#FAF5FF]/25"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSample(sample)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm uppercase tracking-widest font-medium text-[#E879F9] hover:text-[#F472B6] transition-colors cursor-pointer bg-transparent border-0"
                    >
                      <span>View Sample</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
