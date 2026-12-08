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
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-lg bg-[#D94E28] hover:bg-[#C04220] text-[#FAF7F2] font-medium tracking-wide px-7 py-3 sm:px-8 sm:py-3.5 text-sm sm:text-base whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A33] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11100E] ${className}`}
    >
      {label}
    </motion.button>
  );
}
