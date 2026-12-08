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
          ? 'min-h-[85vh] py-4 flex items-start justify-center sticky top-24 md:top-28'
          : 'flex items-start justify-center mb-10'
      }
    >
      <motion.article
        style={{
          scale: isStacked ? scale : 1,
          top: isStacked ? `${index * 24}px` : undefined,
          transformOrigin: 'top center',
        }}
        initial={{ opacity: 0, y: isStacked ? 28 : 20 }}
        whileInView={isStacked ? { opacity: 1, y: 0 } : undefined}
        animate={!isStacked ? { opacity: 1, y: 0 } : undefined}
        viewport={
          isStacked ? { once: true, margin: '-40px', amount: 0.04 } : undefined
        }
        transition={{
          duration: isStacked ? 0.5 : 0.3,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative w-full rounded-2xl border border-[#F5F2EB]/14 bg-[#181613] p-5 sm:p-7 md:p-9 shadow-[0_-12px_36px_rgba(0,0,0,0.55)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F5F2EB]/10">
          <div className="flex items-baseline gap-4 sm:gap-6">
            <span
              className="font-display font-bold leading-none text-[#E05A33] tabular-nums"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}
            >
              {project.number}
            </span>

            <h3
              className="font-display font-semibold text-[#F5F2EB] leading-tight"
              style={{ fontSize: 'clamp(1.2rem, 2.3vw, 2rem)' }}
            >
              {project.name}
            </h3>
          </div>

          <LiveProjectButton onClick={() => onSelectProject(project, 0)} />
        </div>

        {project.brandCollections && project.brandCollections.length > 0 ? (
          <div
            className={`grid gap-5 ${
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
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px', amount: 0.05 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(brandIdx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-full rounded-xl bg-[#11100E] border border-[#F5F2EB]/10 hover:border-[#D94E28]/70 transition-colors p-3 flex flex-col gap-3 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28] text-left"
                >
                  <div
                    className={`w-full rounded-lg bg-[#1F1D19] flex items-center justify-center overflow-hidden ${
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
                          : 'object-contain rounded-md'
                      }`}
                    />
                  </div>
                  <div className="px-1 pb-0.5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm sm:text-base font-semibold tracking-tight text-[#F5F2EB] truncate">
                        {brand.brandName}
                      </span>
                      <span className="text-xs font-medium text-[#E05A33] tabular-nums shrink-0">
                        {brand.badgeLabel
                          ? brand.badgeLabel
                          : isSingleBoard
                            ? 'View Board →'
                            : `${brand.images.length} Posts →`}
                      </span>
                    </div>
                    {brand.caption && (
                      <p className="text-xs font-normal text-[#A8A298] leading-snug line-clamp-2">
                        {brand.caption}
                      </p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-4 items-stretch">
            <div className="w-full md:w-[40%] flex flex-col gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(project, 0)}
                aria-label={`View ${project.name} showcase 1`}
                className="w-full overflow-hidden rounded-xl block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28]"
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
                className="w-full overflow-hidden rounded-xl block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28]"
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
                className="w-full h-[220px] md:h-full overflow-hidden rounded-xl block cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28]"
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
      className="bg-[#11100E] border-t border-[#F5F2EB]/10 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 pb-20 sm:pb-28"
    >
      <FadeIn delay={0} y={24}>
        <h2
          className="font-display font-bold text-[#F5F2EB] text-center leading-none mb-4"
          style={{ fontSize: 'clamp(3rem, 10vw, 7.5rem)' }}
        >
          Projects
        </h2>
        <p
          className="text-sm sm:text-base font-normal text-[#A8A298] text-center max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
          style={{ textWrap: 'balance' }}
        >
          Proven growth deliverables across social media campaigns, Page-1 SEO,
          Meta ads, B2B lead funnels, WordPress, and web &amp; mobile UI/UX.
        </p>
      </FadeIn>

      <FadeIn delay={0.1} y={18}>
        <div
          role="tablist"
          aria-label="Filter projects by service category"
          className="max-w-fit mx-auto flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-xl bg-[#181613] border border-[#F5F2EB]/12 mb-12 sm:mb-14"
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
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#D94E28] text-[#FAF7F2]'
                    : 'text-[#A8A298] hover:text-[#F5F2EB]'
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
