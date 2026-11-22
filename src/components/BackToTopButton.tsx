import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  hidden?: boolean;
}

export function BackToTopButton({ hidden = false }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 420);
      setScrollRatio(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - scrollRatio);

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 w-12 h-12 rounded-full bg-[#140D24]/92 backdrop-blur-md text-[#FAF5FF] hover:text-[#F0ABFC] shadow-[0_10px_28px_rgba(0,0,0,0.65)] flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D946EF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0612] group"
        >
          <svg
            viewBox="0 0 48 48"
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="rgba(217, 70, 239, 0.22)"
              strokeWidth="2"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#E879F9"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
          <ArrowUp
            className="w-4 h-4 relative z-10 transition-transform duration-150 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
