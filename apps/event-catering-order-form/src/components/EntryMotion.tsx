import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

export const entryEase = [0.22, 1, 0.36, 1] as const;

export const entryVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease: entryEase },
  },
};

export const entryStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.04 } },
};

export function EntryGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      data-entry-reveal
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={entryStagger}
    >
      {children}
    </motion.div>
  );
}

export function EntryReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      data-entry-reveal
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={entryVariants}
    >
      {children}
    </motion.div>
  );
}
