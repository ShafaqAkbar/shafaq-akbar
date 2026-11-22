import { FadeIn } from './FadeIn';
import { TESTIMONIALS, type TestimonialItem } from '../data/portfolio';

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="w-[310px] sm:w-[390px] md:w-[430px] shrink-0 rounded-[28px] sm:rounded-[34px] border border-[#D946EF]/25 bg-[#140D24] p-6 sm:p-7 flex flex-col justify-between gap-6">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-[#E879F9] mb-4">
          <span>{item.service}</span>
          <span aria-hidden="true" className="text-[#A89BBF]">
            &middot;
          </span>
          <span className="text-[#F472B6] tabular-nums">{item.outcome}</span>
        </div>

        <blockquote className="text-sm sm:text-base font-light text-[#FAF5FF]/90 leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="flex items-center gap-3.5 pt-4 border-t border-[#FAF5FF]/10">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-full bg-[#1D1333] border border-[#D946EF]/35 flex items-center justify-center text-xs font-semibold tracking-wider text-[#F0ABFC] shrink-0"
        >
          {getInitials(item.name)}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[#FAF5FF] tracking-tight truncate">
            {item.name}
          </div>
          <div className="text-xs text-[#A89BBF] truncate">
            {item.role} &middot; {item.company}
          </div>
        </div>
      </footer>
    </article>
  );
}

const ROW_ONE = TESTIMONIALS.slice(0, 4);
const ROW_TWO = TESTIMONIALS.slice(4, 8);

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-[#0A0612] pt-6 sm:pt-12 pb-24 sm:pb-32 relative z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 mb-12 sm:mb-16">
        <FadeIn delay={0} y={40}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="block text-xs sm:text-sm uppercase tracking-widest text-[#F472B6] mb-3">
                Verified Client Outcomes &middot; Real Growth
              </span>
              <h2
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 8.5vw, 112px)' }}
              >
                Testimonials
              </h2>
            </div>

            <p className="text-sm sm:text-base font-light text-[#A89BBF] max-w-md leading-relaxed">
              Founders, marketing leads, and product teams sharing the exact
              ROAS, ranking, and conversion wins achieved together.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Dual-row opposing infinite scrolling marquee */}
      <div className="relative flex flex-col gap-5 sm:gap-6">
        {/* Soft left & right edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 md:w-36 bg-gradient-to-r from-[#0A0612] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 md:w-36 bg-gradient-to-l from-[#0A0612] to-transparent z-20"
        />

        {/* Row 1 — scrolls left, pauses on hover */}
        <FadeIn delay={0.12} y={28}>
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track-left flex items-stretch gap-5 sm:gap-6 w-max">
              {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                <TestimonialCard key={`row1-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Row 2 — scrolls right, pauses on hover */}
        <FadeIn delay={0.22} y={28}>
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track-right flex items-stretch gap-5 sm:gap-6 w-max">
              {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                <TestimonialCard key={`row2-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
