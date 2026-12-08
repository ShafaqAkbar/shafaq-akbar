import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { FadeIn } from './components/FadeIn';
import { HeroSection } from './components/HeroSection';
import { TrustedBySection } from './components/TrustedBySection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { MyToolsSection } from './components/MyToolsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { BackToTopButton } from './components/BackToTopButton';
import { PortfolioCover } from './components/PortfolioCover';
import type { ProjectItem, ServiceCategory } from './data/portfolio';

export default function App() {
  const [showCover, setShowCover] = useState(true);
  const [contactDefaultSubject, setContactDefaultSubject] = useState('');
  const [contactDefaultService, setContactDefaultService] = useState<
    ServiceCategory | undefined
  >(undefined);
  const [contactFocusTrigger, setContactFocusTrigger] = useState(0);
  const [selectedProjectCategory, setSelectedProjectCategory] = useState<
    'All' | ServiceCategory
  >('All');
  const [activeProject, setActiveProject] = useState<{
    project: ProjectItem;
    initialIndex: number;
  } | null>(null);

  const handleOpenContact = (
    subject = '',
    service?: ServiceCategory
  ) => {
    if (subject) {
      setContactDefaultSubject(subject);
    }
    if (service) {
      setContactDefaultService(service);
    }
    setContactFocusTrigger((prev) => prev + 1);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDriveToProjects = (category: ServiceCategory) => {
    setSelectedProjectCategory(category);
    const projectsEl = document.getElementById('projects');
    if (projectsEl) {
      projectsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnterPortfolio = (
    targetSectionId?: string,
    category?: ServiceCategory
  ) => {
    setShowCover(false);
    if (category) {
      setSelectedProjectCategory(category);
    }
    if (targetSectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(targetSectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 280);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="min-h-screen bg-[#11100E] text-[#F5F2EB]"
        style={{ overflowX: 'clip' }}
      >
        <PortfolioCover isOpen={showCover} onEnter={handleEnterPortfolio} />
        <ScrollProgressBar />

        <main>
          <HeroSection onOpenContact={() => handleOpenContact()} />
          <TrustedBySection />
          <AboutSection onOpenContact={() => handleOpenContact()} />
          <ServicesSection onSelectService={handleDriveToProjects} />
          <ProjectsSection
            activeCategory={selectedProjectCategory}
            onChangeCategory={setSelectedProjectCategory}
            onSelectProject={(project, initialIndex = 0) =>
              setActiveProject({ project, initialIndex })
            }
          />
          <MyToolsSection />
          <TestimonialsSection />
          <ContactSection
            defaultSubject={contactDefaultSubject}
            defaultService={contactDefaultService}
            focusTrigger={contactFocusTrigger}
          />
        </main>

        <footer className="bg-[#11100E] border-t border-[#F5F2EB]/10 px-6 md:px-10 py-8 text-xs font-medium text-[#A8A298]">
          <FadeIn
            delay={0.05}
            y={16}
            className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left"
          >
            <span>&copy; 2026 Shafaq Akbar &mdash; Social Media Strategist &middot; Content &amp; Growth</span>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href="#about"
                className="hover:text-[#F5F2EB] transition-colors duration-150"
              >
                About
              </a>
              <a
                href="#services"
                className="hover:text-[#F5F2EB] transition-colors duration-150"
              >
                Services
              </a>
              <a
                href="#projects"
                className="hover:text-[#F5F2EB] transition-colors duration-150"
              >
                Projects
              </a>
              <a
                href="#tools"
                className="hover:text-[#F5F2EB] transition-colors duration-150"
              >
                Tools
              </a>
              <a
                href="#testimonials"
                className="hover:text-[#F5F2EB] transition-colors duration-150"
              >
                Reviews
              </a>
              <button
                type="button"
                onClick={() => handleOpenContact()}
                className="hover:text-[#F5F2EB] transition-colors duration-150 cursor-pointer bg-transparent border-0"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'auto' });
                  setShowCover(true);
                }}
                className="hover:text-[#E05A33] transition-colors duration-150 cursor-pointer bg-transparent border-0"
              >
                Cover
              </button>
            </div>
          </FadeIn>
        </footer>

        <BackToTopButton hidden={showCover || Boolean(activeProject)} />

        <ProjectModal
          project={activeProject?.project ?? null}
          initialImageIndex={activeProject?.initialIndex ?? 0}
          onClose={() => setActiveProject(null)}
          onInquire={(subject, service) => handleOpenContact(subject, service)}
        />
      </div>
    </MotionConfig>
  );
}
