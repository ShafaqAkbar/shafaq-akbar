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
    <article className="w-[310px] sm:w-[390px] md:w-[430px] shrink-0 rounded-xl border border-[#F5F2EB]/12 bg-[#181613] p-6 sm:p-7 flex flex-col justify-between gap-6">
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#A8A298] mb-4">
          <span>{item.service}</span>
          <span aria-hidden="true">&middot;</span>
          <span className="text-[#E05A33] tabular-nums">{item.outcome}</span>
        </div>

        <blockquote className="text-sm sm:text-base font-normal text-[#F5F2EB]/90 leading-relaxed">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <footer className="flex items-center gap-3.5 pt-4 border-t border-[#F5F2EB]/10">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-lg bg-[#221F1B] border border-[#F5F2EB]/15 flex items-center justify-center text-xs font-semibold tracking-wider text-[#F5F2EB] shrink-0"
        >
          {getInitials(item.name)}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-[#F5F2EB] tracking-tight truncate">
            {item.name}
          </div>
          <div className="text-xs text-[#A8A298] truncate">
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
      className="bg-[#11100E] border-t border-[#F5F2EB]/10 pt-20 sm:pt-28 pb-24 sm:pb-32 relative z-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10 mb-12 sm:mb-14">
        <FadeIn delay={0} y={24}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="font-display font-bold text-[#F5F2EB] leading-none"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)' }}
            >
              Testimonials
            </h2>

            <p className="text-sm sm:text-base font-normal text-[#A8A298] max-w-md leading-relaxed">
              Founders, marketing leads, and product teams sharing the exact
              ROAS, ranking, and conversion wins achieved together.
            </p>
          </div>
        </FadeIn>
      </div>

      <div className="relative flex flex-col gap-5 sm:gap-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 md:w-36 bg-gradient-to-r from-[#11100E] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 md:w-36 bg-gradient-to-l from-[#11100E] to-transparent z-20"
        />

        <FadeIn delay={0.1} y={22}>
          <div className="marquee-row overflow-hidden">
            <div className="marquee-track-left flex items-stretch gap-5 sm:gap-6 w-max">
              {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                <TestimonialCard key={`row1-${item.id}-${idx}`} item={item} />
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.18} y={22}>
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
