import { motion } from 'motion/react';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export function ContactButton({
  onClick,
  className = '',
  label = 'Contact Me',
}: ContactButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-full text-white font-semibold uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base whitespace-nowrap shrink-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F0ABFC] ${className}`}
      style={{
        background:
          'linear-gradient(123deg, #7E22CE 0%, #C026D3 50%, #F43F5E 100%)',
        boxShadow:
          '0px 8px 28px rgba(192, 38, 211, 0.42), 0px 2px 10px rgba(244, 114, 182, 0.3) inset',
        outline: '1.5px solid rgba(250, 245, 255, 0.45)',
        outlineOffset: '-3px',
      }}
    >
      {label}
    </motion.button>
  );
}
