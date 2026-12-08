import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { CurvedHeroCarousel } from './CurvedHeroCarousel';

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="min-h-screen flex flex-col justify-between relative bg-[#11100E]"
      style={{ overflowX: 'clip' }}
    >
      {/* Clean 3-zone top navigation bar */}
      <FadeIn as="header" delay={0} y={-16} immediate className="relative z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 pt-6 md:pt-7 pb-4 border-b border-[#F5F2EB]/10 flex items-center justify-between gap-8">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg sm:text-xl font-semibold text-[#F5F2EB] whitespace-nowrap shrink-0 hover:text-[#E05A33] transition-colors duration-150"
          >
            Shafaq Akbar
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden sm:flex items-center gap-7 text-sm font-medium text-[#A8A298]"
          >
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="hover:text-[#F5F2EB] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="hover:text-[#F5F2EB] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="hover:text-[#F5F2EB] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#tools"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('tools');
              }}
              className="hover:text-[#F5F2EB] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Tools
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="rounded-lg border border-[#F5F2EB]/25 hover:border-[#D94E28] hover:text-[#FAF7F2] text-[#F5F2EB] text-xs sm:text-sm font-medium px-4 py-2 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer bg-transparent"
            >
              Contact
            </button>
          </div>
        </div>
      </FadeIn>

      {/* Editorial hero headline & clear positioning */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
        <FadeIn delay={0.08} y={24} immediate>
          <h1
            className="font-display font-bold text-[#F5F2EB] leading-[0.95] max-w-4xl select-none"
            style={{
              fontSize: 'clamp(2.65rem, 6.4vw, 5.4rem)',
              textWrap: 'balance',
            }}
          >
            Make Them Stop
            <br />
            the Scroll.
          </h1>
        </FadeIn>

        <FadeIn delay={0.18} y={18} immediate>
          <p
            className="mt-5 sm:mt-6 max-w-2xl text-[#A8A298] font-normal leading-relaxed"
            style={{
              fontSize: 'clamp(0.95rem, 1.28vw, 1.12rem)',
              textWrap: 'balance',
            }}
          >
            <strong className="text-[#F5F2EB] font-semibold">
              Shafaq Akbar &mdash; Social Media &amp; Growth Strategist
            </strong>{' '}
            helping D2C, SaaS, and B2B brands turn attention into pipeline
            through high-ROAS Meta ads, Page-1 SEO, conversion copy, and UI/UX.
          </p>
        </FadeIn>

        <FadeIn delay={0.26} y={16} immediate className="mt-7 sm:mt-8">
          <ContactButton onClick={onOpenContact} label="Start a Project" />
        </FadeIn>
      </div>

      {/* Curved 3D showcase of campaign & UI work */}
      <FadeIn delay={0.32} y={24} immediate className="relative z-10 w-full mt-auto">
        <CurvedHeroCarousel />
      </FadeIn>
    </section>
  );
}
