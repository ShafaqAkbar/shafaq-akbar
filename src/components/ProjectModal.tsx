import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectItem, ServiceCategory } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { ContactButton } from './ContactButton';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialImageIndex?: number;
  onClose: () => void;
  onInquire: (projectName: string, serviceCategory?: ServiceCategory) => void;
}

export function ProjectModal({
  project,
  initialImageIndex = 0,
  onClose,
  onInquire,
}: ProjectModalProps) {
  const brandCollections = project?.brandCollections;
  const hasBrandCollections = Boolean(brandCollections && brandCollections.length > 0);

  const [activeBrandIndex, setActiveBrandIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(initialImageIndex);

  const activeBrand = hasBrandCollections
    ? brandCollections![Math.min(activeBrandIndex, brandCollections!.length - 1)]
    : null;

  const images = project
    ? activeBrand
      ? activeBrand.images
      : project.galleryImages && project.galleryImages.length > 0
        ? project.galleryImages
        : [project.col1Images[0], project.col1Images[1], project.col2Image]
    : [];

  useEffect(() => {
    if (!project) return;
    if (project.brandCollections && project.brandCollections.length > 0) {
      const clampedBrand = Math.min(
        initialImageIndex,
        project.brandCollections.length - 1
      );
      setActiveBrandIndex(Math.max(0, clampedBrand));
      setActiveIndex(0);
    } else {
      setActiveBrandIndex(0);
      setActiveIndex(
        images.length > 0 ? Math.min(initialImageIndex, images.length - 1) : 0
      );
    }
  }, [project, initialImageIndex]);

  useEffect(() => {
    if (!project || images.length === 0) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, images.length]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-[32px] sm:rounded-[48px] border-2 border-[#D946EF]/45 bg-[#0A0612] p-5 sm:p-8 text-[#FAF5FF] relative max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="flex items-center gap-3 text-xs sm:text-sm uppercase tracking-widest text-[#E879F9] mb-1">
                  <span className="tabular-nums">{project.number}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeBrand ? activeBrand.brandName : project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#FAF5FF]"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-full border border-[#D946EF]/40 flex items-center justify-center text-[#FAF5FF] hover:bg-[#D946EF]/20 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {hasBrandCollections && brandCollections && (
              <div
                role="tablist"
                aria-label="Select brand campaign"
                className="flex flex-wrap items-center gap-2 mb-5"
              >
                {brandCollections.map((brand, bIdx) => {
                  const isActive = bIdx === activeBrandIndex;
                  return (
                    <button
                      key={brand.brandName}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveBrandIndex(bIdx);
                        setActiveIndex(0);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#C026D3] text-white'
                          : 'bg-[#140D24] text-[#A89BBF] hover:text-[#FAF5FF] border border-[#D946EF]/20'
                      }`}
                    >
                      {brand.images.length > 1
                        ? `${brand.brandName} (${brand.images.length})`
                        : brand.brandName}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#140D24] mb-5 h-[300px] sm:h-[460px] md:h-[540px] p-3 sm:p-4 flex items-center justify-center">
              <ResilientImage
                src={images[activeIndex]}
                alt={`${activeBrand ? activeBrand.brandName : project.name} gallery image ${activeIndex + 1}`}
                fallbackLabel={project.name}
                className="w-full h-full object-contain rounded-2xl"
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    aria-label="Previous image"
                    className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-[#D946EF]/40 flex items-center justify-center text-[#FAF5FF] hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 border border-[#D946EF]/40 flex items-center justify-center text-[#FAF5FF] hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div
                className={`grid gap-3 mb-6 ${
                  images.length >= 10
                    ? 'grid-cols-4 sm:grid-cols-6'
                    : images.length > 6
                      ? 'grid-cols-4'
                      : images.length > 3
                        ? 'grid-cols-3 sm:grid-cols-6'
                        : 'grid-cols-3'
                }`}
              >
                {images.map((src, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`h-16 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer bg-[#140D24] p-1 ${
                      activeIndex === idx
                        ? 'border-[#D946EF] opacity-100'
                        : 'border-transparent opacity-55 hover:opacity-85'
                    }`}
                  >
                    <ResilientImage
                      src={src}
                      alt={`${project.name} thumbnail ${idx + 1}`}
                      className="w-full h-full object-contain rounded-xl"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-[#D946EF]/20 pt-5">
              <div>
                <p className="text-sm sm:text-base font-light text-[#FAF5FF]/85 max-w-xl leading-relaxed mb-3">
                  {activeBrand?.caption ?? project.summary}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[#A89BBF]">
                  {project.deliverables.map((item, idx) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">&middot;</span>}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <ContactButton
                onClick={() => {
                  onClose();
                  onInquire(
                    `Interested in a project similar to ${project.name}.`,
                    project.category
                  );
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
