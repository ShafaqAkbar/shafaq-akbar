import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
    >
      <motion.div
        className="h-full w-full bg-[#D94E28]"
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          willChange: 'transform',
        }}
      />
    </div>
  );
}
