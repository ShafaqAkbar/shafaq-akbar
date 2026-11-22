import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';
import { ResilientImage } from './ResilientImage';
import {
  PROJECTS,
  SERVICES,
  type ProjectItem,
  type ServiceCategory,
} from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  isStacked: boolean;
  onSelectProject: (project: ProjectItem, initialImageIndex?: number) => void;
}

function ProjectCard({
  project,
  index,
  totalCards,
  progress,
  isStacked,
  onSelectProject,
}: ProjectCardProps) {
  const targetScale = isStacked ? 1 - (totalCards - 1 - index) * 0.025 : 1;
  const start = index * (1 / Math.max(1, totalCards));
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div
      className={
        isStacked
          ? 'min-h-[85vh] py-4 flex items-start justify-center sticky top-24 md:top-32'
          : 'flex items-start justify-center mb-10'
      }
    >
      <motion.article
        style={{
          scale: isStacked ? scale : 1,
          top: isStacked ? `${index * 24}px` : undefined,
          transformOrigin: 'top center',
        }}
        initial={{ opacity: 0, y: isStacked ? 36 : 24 }}
        whileInView={isStacked ? { opacity: 1, y: 0 } : undefined}
        animate={!isStacked ? { opacity: 1, y: 0 } : undefined}
        viewport={
          isStacked ? { once: true, margin: '-40px', amount: 0.04 } : undefined
        }
        transition={{
          duration: isStacked ? 0.58 : 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D946EF]/45 bg-[#140D24] p-4 sm:p-6 md:p-8 shadow-[0_-12px_40px_rgba(0,0,0,0.7)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4 sm:mb-6 px-2 sm:px-3">
          <div className="flex items-center gap-4 sm:gap-7 md:gap-10">
            <span
              className="font-black leading-none text-[#E879F9] tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 96px)' }}
            >
              {project.number}
            </span>

            <h3
              className="font-medium uppercase text-[#FAF5FF] leading-tight"
              style={{ fontSize: 'clamp(1.05rem, 2.2vw, 2.1rem)' }}
            >
              {project.name}
            </h3>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project, 0)} />
        </div>

        {project.brandCollections && project.brandCollections.length > 0 ? (
          <div
            className={`grid gap-4 ${
              project.brandCollections.length === 1
                ? 'grid-cols-1'
                : project.brandCollections.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
            }`}
          >
            {project.brandCollections.map((brand, brandIdx) => {
              const isSingleBoard = brand.images.length === 1;
              const useWidescreenFrame = Boolean(brand.isWidescreen) || isSingleBoard;
              return (
                <motion.button
                  key={brand.brandName}
                  type="button"
                  onClick={() => onSelectProject(project, brandIdx)}
                  aria-label={`View ${brand.brandName} (${brand.images.length} ${isSingleBoard ? 'board' : 'designs'})`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px', amount: 0.05 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(brandIdx * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#0D0818] border border-[#D946EF]/25 hover:border-[#D946EF]/65 transition-colors p-3 flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF] text-left"
                >
                  <div
                    className={`w-full rounded-[20px] sm:rounded-[24px] bg-[#140D24] flex items-center justify-center overflow-hidden ${
                      useWidescreenFrame ? 'p-0' : 'p-2'
                    } ${
                      project.brandCollections!.length === 1
                        ? 'h-[240px] sm:h-[380px] md:h-[470px]'
                        : useWidescreenFrame
                          ? 'aspect-video'
                          : 'h-[200px] sm:h-[220px] md:h-[230px]'
                    }`}
                  >
                    <ResilientImage
                      src={brand.coverImage}
                      alt={`${brand.brandName} featured showcase`}
                      fallbackLabel={brand.brandName}
                      className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        useWidescreenFrame
                          ? 'object-cover object-center'
                          : 'object-contain rounded-[14px]'
                      }`}
                    />
                  </div>
                  <div className="px-2 pb-1 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-semibold tracking-tight text-[#FAF5FF] truncate">
                        {brand.brandName}
                      </span>
                      <span className="text-xs uppercase tracking-wider text-[#E879F9] tabular-nums shrink-0">
                        {brand.badgeLabel
                          ? brand.badgeLabel
                          : isSingleBoard
                            ? 'View Board →'
                            : `${brand.images.length} Posts →`}
                      </span>
                    </div>
                    {brand.caption && (
                      <p className="text-xs font-light text-[#A89BBF] leading-snug line-clamp-2">
                        {brand.caption}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-stretch">
            <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(project, 0)}
                aria-label={`View ${project.name} showcase 1`}
                className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF]"
                style={{ height: 'clamp(130px, 16vw, 230px)' }}
              >
                <ResilientImage
                  src={project.col1Images[0]}
                  alt={`${project.name} preview 1`}
                  fallbackLabel={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectProject(project, 1)}
                aria-label={`View ${project.name} showcase 2`}
                className="w-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF]"
                style={{ height: 'clamp(160px, 22vw, 340px)' }}
              >
                <ResilientImage
                  src={project.col1Images[1]}
                  alt={`${project.name} preview 2`}
                  fallbackLabel={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            </div>

            <div className="w-full md:w-[60%]">
              <button
                type="button"
                onClick={() => onSelectProject(project, 2)}
                aria-label={`View ${project.name} featured showcase`}
                className="w-full h-[220px] md:h-full overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF]"
              >
                <ResilientImage
                  src={project.col2Image}
                  alt={`${project.name} featured showcase`}
                  fallbackLabel={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            </div>
          </div>
        )}
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  activeCategory: 'All' | ServiceCategory;
  onChangeCategory: (category: 'All' | ServiceCategory) => void;
  onSelectProject: (project: ProjectItem, initialImageIndex?: number) => void;
}

const FILTER_TABS: Array<{ value: 'All' | ServiceCategory; shortLabel: string }> = [
  { value: 'All', shortLabel: 'All Projects' },
  { value: SERVICES[0].name, shortLabel: 'Social Strategy' },
  { value: SERVICES[1].name, shortLabel: 'Content & SEO' },
  { value: SERVICES[2].name, shortLabel: 'Copywriting' },
  { value: SERVICES[3].name, shortLabel: 'Meta & Creative Ads' },
  { value: SERVICES[4].name, shortLabel: 'B2B Lead Gen' },
  { value: SERVICES[5].name, shortLabel: 'WordPress' },
  { value: SERVICES[6].name, shortLabel: 'UI/UX Web & Apps' },
];

export function ProjectsSection({
  activeCategory,
  onChangeCategory,
  onSelectProject,
}: ProjectsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const isStacked = visibleProjects.length > 1;

  return (
    <section
      id="projects"
      className="bg-[#0A0612] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
        <p className="text-sm sm:text-base font-light text-[#A89BBF] text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          Proven growth deliverables across social media campaigns, Page-1 SEO,
          Meta ads, B2B lead funnels, WordPress, and web &amp; mobile UI/UX.
        </p>
      </FadeIn>

      <FadeIn delay={0.12} y={24}>
        {/* Interactive category filter synced with Services arrows */}
        <div
          role="tablist"
          aria-label="Filter projects by service category"
          className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-[#140D24] border border-[#D946EF]/25 mb-12 sm:mb-16"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeCategory(tab.value)}
                className={`px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#C026D3] text-white'
                    : 'text-[#A89BBF] hover:text-[#FAF5FF]'
                }`}
              >
                {tab.shortLabel}
              </button>
            );
          })}
        </div>
      </FadeIn>

      <div ref={containerRef} className="max-w-6xl mx-auto relative">
        {visibleProjects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={visibleProjects.length}
            progress={scrollYProgress}
            isStacked={isStacked}
            onSelectProject={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
