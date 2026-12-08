import { motion } from 'motion/react';

interface LiveProjectButtonProps {
  onClick?: () => void;
  className?: string;
}

export function LiveProjectButton({ onClick, className = '' }: LiveProjectButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-lg border border-[#F5F2EB]/25 hover:border-[#D94E28] hover:bg-[#D94E28]/10 text-[#F5F2EB] font-medium tracking-wide px-5 py-2.5 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D94E28] ${className}`}
    >
      Explore Work
    </motion.button>
  );
}
