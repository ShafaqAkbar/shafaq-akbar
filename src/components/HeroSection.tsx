import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { CurvedHeroCarousel } from './CurvedHeroCarousel';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const STAR_FIELD = [
  { top: '8%', left: '12%', size: 1.5, opacity: 0.45 },
  { top: '14%', left: '28%', size: 1, opacity: 0.3 },
  { top: '11%', left: '46%', size: 1.5, opacity: 0.35 },
  { top: '9%', left: '68%', size: 1, opacity: 0.4 },
  { top: '16%', left: '84%', size: 2, opacity: 0.45 },
  { top: '24%', left: '7%', size: 1.5, opacity: 0.35 },
  { top: '29%', left: '19%', size: 1, opacity: 0.25 },
  { top: '22%', left: '77%', size: 1.5, opacity: 0.35 },
  { top: '31%', left: '92%', size: 1.5, opacity: 0.4 },
  { top: '38%', left: '14%', size: 1, opacity: 0.3 },
  { top: '42%', left: '34%', size: 1, opacity: 0.25 },
  { top: '36%', left: '63%', size: 1, opacity: 0.25 },
  { top: '44%', left: '86%', size: 1.5, opacity: 0.35 },
  { top: '52%', left: '6%', size: 1.5, opacity: 0.3 },
  { top: '49%', left: '24%', size: 1, opacity: 0.25 },
  { top: '53%', left: '74%', size: 1, opacity: 0.3 },
  { top: '56%', left: '94%', size: 1.5, opacity: 0.35 },
];

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="min-h-screen flex flex-col justify-between relative bg-[#0A0612]"
      style={{
        overflowX: 'clip',
        backgroundImage:
          'radial-gradient(ellipse 78% 52% at 50% 40%, rgba(192, 38, 211, 0.22) 0%, rgba(244, 63, 94, 0.08) 38%, rgba(10, 6, 18, 0.97) 68%, #0A0612 100%)',
      }}
    >
      {/* Subtle dark starfield backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {STAR_FIELD.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#F0ABFC]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      {/* Existing 4-link top navigation menu preserved */}
      <FadeIn as="header" delay={0} y={-20} immediate className="relative z-20">
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8"
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="text-[#FAF5FF] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[#F0ABFC] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            About
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('services');
            }}
            className="text-[#FAF5FF] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[#F0ABFC] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('projects');
            }}
            className="text-[#FAF5FF] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[#F0ABFC] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="text-[#FAF5FF] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:text-[#F0ABFC] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer bg-transparent border-0"
          >
            Contact
          </button>
        </nav>
      </FadeIn>

      {/* Centered glowing bold headline & subtitle */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-10 sm:pt-14 md:pt-16 pb-6 sm:pb-8">
        <FadeIn delay={0.1} y={32} immediate>
          <h1
            className="text-[#FAF5FF] font-black uppercase tracking-tight leading-[0.93] max-w-5xl select-none"
            style={{
              fontSize: 'clamp(2.5rem, 6.4vw, 5.6rem)',
              textShadow: '0 0 42px rgba(217, 70, 239, 0.4)',
              textWrap: 'balance',
            }}
          >
            MAKE THEM STOP
            <br />
            THE SCROLL.
          </h1>
        </FadeIn>

        <FadeIn delay={0.22} y={20} immediate>
          <p
            className="mt-5 sm:mt-6 max-w-2xl text-[#A89BBF] font-light leading-relaxed"
            style={{ fontSize: 'clamp(0.9rem, 1.28vw, 1.1rem)' }}
          >
            <strong className="text-[#F472B6] font-semibold">
              Shafaq Akbar &mdash; Growth &amp; Social Media Strategist
            </strong>{' '}
            helping D2C, SaaS, and B2B brands turn attention into pipeline
            through high-ROAS Meta ads, Page-1 SEO, conversion copy, and UI/UX.
          </p>
        </FadeIn>

        <FadeIn delay={0.3} y={20} immediate className="mt-6 sm:mt-8">
          <ContactButton onClick={onOpenContact} label="Start a Project" />
        </FadeIn>
      </div>

      {/* Curved 3D auto-scrolling showcase of social media samples */}
      <FadeIn delay={0.36} y={30} immediate className="relative z-10 w-full mt-auto">
        <CurvedHeroCarousel />
      </FadeIn>
    </section>
  );
}
