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
      className="bg-[#0A0612] border-t border-[#D946EF]/15 px-5 sm:px-8 md:px-10 py-20 sm:py-28 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={36}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <span className="block text-xs sm:text-sm uppercase tracking-widest text-[#F472B6] mb-3">
                Built for Google &amp; AI Search
              </span>
              <h2
                className="hero-heading font-black uppercase leading-none tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 8.5vw, 112px)' }}
              >
                My Tools
              </h2>
            </div>

            <p className="text-sm sm:text-base font-light text-[#A89BBF] max-w-md leading-relaxed">
              The content engine I built for Google and AI Search&mdash;helping
              brands rank organically and get cited without AI slop.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.12} y={32}>
          <article className="rounded-[34px] sm:rounded-[46px] border border-[#D946EF]/35 bg-[#140D24] p-5 sm:p-8 md:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.45)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left column: Realword AI official branding, highlights & direct link */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E879F9]">
                <span>Content Engine</span>
                <span aria-hidden="true" className="text-[#A89BBF]/60">
                  &middot;
                </span>
                <span className="text-[#F472B6]">realword.ai</span>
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

              <p className="text-sm sm:text-base font-light text-[#A89BBF] leading-relaxed">
                Get your brand into ChatGPT without the AI slop. Realword finds
                the topics your site is missing and writes sourced,
                human-sounding articles built for Google and AI search.
              </p>

              <ul className="flex flex-col gap-2.5 border-t border-[#FAF5FF]/10 pt-4 text-xs sm:text-sm font-light text-[#FAF5FF]/85">
                {TOOL_HIGHLIGHTS.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#E879F9] font-semibold leading-5"
                    >
                      &mdash;
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={REALWORD_AI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full text-white font-semibold uppercase tracking-widest px-7 py-3.5 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0ABFC]"
                  style={{
                    background:
                      'linear-gradient(123deg, #7E22CE 0%, #C026D3 50%, #F43F5E 100%)',
                    boxShadow:
                      '0px 8px 28px rgba(192, 38, 211, 0.42), 0px 2px 10px rgba(244, 114, 182, 0.3) inset',
                    outline: '1.5px solid rgba(250, 245, 255, 0.45)',
                    outlineOffset: '-3px',
                  }}
                >
                  <span>Visit Realword AI</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={REALWORD_AI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-[#A89BBF] hover:text-[#F472B6] transition-colors underline underline-offset-4 whitespace-nowrap"
                >
                  https://realword.ai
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
                className="block w-full aspect-[1200/630] rounded-[24px] sm:rounded-[30px] overflow-hidden border border-[#D946EF]/30 hover:border-[#E879F9]/75 transition-colors bg-[#FEF7FF] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF]"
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
