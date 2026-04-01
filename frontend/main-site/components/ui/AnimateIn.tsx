'use client';

import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimateInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  once?: boolean;
}

const variants = {
  hidden: {
    up: { opacity: 0, y: 32 },
    left: { opacity: 0, x: -32 },
    right: { opacity: 0, x: 32 },
    none: { opacity: 0 },
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
  },
};

export default function AnimateIn({
  children,
  className,
  delay = 0,
  direction = 'up',
  once = true,
}: AnimateInProps) {
  const { ref, inView } = useInView({ triggerOnce: once, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={variants.hidden[direction]}
      animate={inView ? variants.visible : variants.hidden[direction]}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
