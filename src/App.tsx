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
        className="min-h-screen bg-[#0A0612] text-[#FAF5FF]"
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

        <footer className="bg-[#0A0612] border-t border-[#D946EF]/20 px-6 md:px-10 py-8 text-xs uppercase tracking-widest text-[#A89BBF]">
          <FadeIn
            delay={0.05}
            y={20}
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <span>&copy; 2026 Shafaq Akbar &mdash; Growth, Content &amp; UI/UX Strategist</span>
            <div className="flex items-center gap-6">
              <a
                href="#about"
                className="hover:text-[#F472B6] transition-colors duration-200"
              >
                About
              </a>
              <a
                href="#services"
                className="hover:text-[#F472B6] transition-colors duration-200"
              >
                Services
              </a>
              <a
                href="#projects"
                className="hover:text-[#F472B6] transition-colors duration-200"
              >
                Projects
              </a>
              <a
                href="#tools"
                className="hover:text-[#F472B6] transition-colors duration-200"
              >
                Tools
              </a>
              <a
                href="#testimonials"
                className="hover:text-[#F472B6] transition-colors duration-200"
              >
                Reviews
              </a>
              <button
                type="button"
                onClick={() => handleOpenContact()}
                className="hover:text-[#F472B6] transition-colors duration-200 uppercase cursor-pointer bg-transparent border-0"
              >
                Contact
              </button>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'auto' });
                  setShowCover(true);
                }}
                className="hover:text-[#F472B6] transition-colors duration-200 uppercase cursor-pointer bg-transparent border-0"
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
