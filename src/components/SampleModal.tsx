import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Monitor, Smartphone } from 'lucide-react';
import type { WebsiteSample } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';
import { ContactButton } from './ContactButton';

interface SampleModalProps {
  sample: WebsiteSample | null;
  onClose: () => void;
  onInquire: (subject: string) => void;
}

export function SampleModal({ sample, onClose, onInquire }: SampleModalProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewportMode('desktop');
  }, [sample]);

  useEffect(() => {
    if (!sample) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sample, onClose]);

  return (
    <AnimatePresence>
      {sample && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sample-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-[32px] sm:rounded-[48px] border-2 border-[#D946EF]/45 bg-[#0A0612] p-5 sm:p-8 text-[#FAF5FF] relative max-h-[92vh] overflow-y-auto"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs sm:text-sm uppercase tracking-widest text-[#E879F9] mb-1">
                  <span>{sample.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="tabular-nums">{sample.year}</span>
                </div>
                <h3
                  id="sample-modal-title"
                  className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#FAF5FF]"
                >
                  {sample.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#140D24] border border-[#D946EF]/25">
                  <button
                    type="button"
                    onClick={() => setViewportMode('desktop')}
                    aria-label="Desktop preview frame"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      viewportMode === 'desktop'
                        ? 'bg-[#C026D3] text-white'
                        : 'text-[#A89BBF] hover:text-[#FAF5FF]'
                    }`}
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewportMode('mobile')}
                    aria-label="Mobile crop preview frame"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      viewportMode === 'mobile'
                        ? 'bg-[#C026D3] text-white'
                        : 'text-[#A89BBF] hover:text-[#FAF5FF]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close sample preview"
                  className="w-10 h-10 rounded-full border border-[#D946EF]/40 flex items-center justify-center text-[#FAF5FF] hover:bg-[#D946EF]/20 transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex justify-center bg-[#140D24] rounded-[24px] sm:rounded-[32px] p-3 sm:p-5 mb-6 border border-[#D946EF]/20">
              <div
                className={`overflow-hidden rounded-2xl transition-all duration-300 ${
                  viewportMode === 'mobile'
                    ? 'w-[280px] sm:w-[320px] aspect-[9/14]'
                    : 'w-full aspect-video'
                }`}
              >
                <ResilientImage
                  src={sample.image}
                  alt={`${sample.title} preview`}
                  fallbackLabel={sample.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-[#D946EF]/20 pt-5">
              <div>
                <p className="text-sm sm:text-base font-light text-[#FAF5FF]/80 max-w-xl leading-relaxed mb-3">
                  {sample.description}
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-[#A89BBF]">
                  {sample.highlights.map((item, idx) => (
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
                  onInquire(`Interested in a UI/UX project like ${sample.title}.`);
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
