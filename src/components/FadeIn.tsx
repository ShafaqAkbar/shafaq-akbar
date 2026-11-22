import type { ReactNode } from 'react';
import { motion } from 'motion/react';

type SupportedTag =
  | 'div'
  | 'section'
  | 'header'
  | 'footer'
  | 'nav'
  | 'h1'
  | 'h2'
  | 'p'
  | 'article';

const motionTags = {
  div: motion.create('div'),
  section: motion.create('section'),
  header: motion.create('header'),
  footer: motion.create('footer'),
  nav: motion.create('nav'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  p: motion.create('p'),
  article: motion.create('article'),
} as const;

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedTag;
  immediate?: boolean;
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  x = 0,
  y = 28,
  as = 'div',
  immediate = false,
}: FadeInProps) {
  const Component = motionTags[as];

  if (immediate) {
    return (
      <Component
        initial={{ opacity: 0, x, y }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={className}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-40px', amount: 0.05 }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}
