import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { ResilientImage } from './ResilientImage';

const REALWORD_AI_URL = 'https://realword.ai';
const REALWORD_MAIN_IMAGE = '/src/assets/images/realword_ai_main.png';
const REALWORD_LOGO_IMAGE = '/src/assets/images/realword_logo_dark.png';

const TOOL_HIGHLIGHTS = [
  'Content Ideas: find the high-intent topics your site is missing',
  'Sourced, human-sounding articles with images built to rank on Google',
  'Engineered for AI citations across ChatGPT, Perplexity & Gemini',
];

export function MyToolsSection() {
  return (
    <section
      id="tools"
      aria-label="My Tools"
      className="bg-[#11100E] border-t border-[#F5F2EB]/10 px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={24}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <h2
              className="font-display font-bold text-[#F5F2EB] leading-none"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)' }}
            >
              My Tools
            </h2>

            <p className="text-sm sm:text-base font-normal text-[#A8A298] max-w-md leading-relaxed">
              The content engine I built for Google and AI Search&mdash;helping
              brands rank organically and get cited without AI slop.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={22}>
          <article className="rounded-2xl border border-[#F5F2EB]/12 bg-[#181613] p-5 sm:p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left column: Realword AI official branding, highlights & direct link */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="text-xs font-medium text-[#E05A33]">
                Content Engine
              </div>

              <div className="flex items-center gap-3.5">
                <img
                  src={REALWORD_LOGO_IMAGE}
                  alt="Realword AI"
                  referrerPolicy="no-referrer"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
                <span className="sr-only">Realword AI</span>
              </div>

              <p className="text-sm sm:text-base font-normal text-[#A8A298] leading-relaxed">
                Get your brand into ChatGPT without the AI slop. Realword finds
                the topics your site is missing and writes sourced,
                human-sounding articles built for Google and AI search.
              </p>

              <ul className="flex flex-col gap-2.5 border-t border-[#F5F2EB]/10 pt-4 text-xs sm:text-sm font-normal text-[#F5F2EB]/90">
                {TOOL_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#E05A33] font-semibold leading-5"
                    >
                      &mdash;
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href={REALWORD_AI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#D94E28] hover:bg-[#C04220] text-[#FAF7F2] font-medium tracking-wide px-6 py-3 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A33]"
                >
                  <span>Visit realword.ai</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right column: Official Realword AI main showcase image */}
            <div className="lg:col-span-7">
              <a
                href={REALWORD_AI_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Realword AI at https://realword.ai"
                className="block w-full aspect-[1200/630] rounded-xl overflow-hidden border border-[#F5F2EB]/15 hover:border-[#D94E28]/70 transition-colors bg-[#FEF7FF] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28]"
              >
                <ResilientImage
                  src={REALWORD_MAIN_IMAGE}
                  alt="Realword AI — Get your brand into ChatGPT without the AI slop"
                  fallbackLabel="Realword AI"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </a>
            </div>
          </article>
        </FadeIn>
      </div>
    </section>
  );
}
