'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades and rises into place the first time it scrolls into view */
export function Reveal({ children, delay = 0, y = 28, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A list whose children (use `<RevealItem>`) arrive one after another */
export function RevealList({ children, className, stagger = 0.07 }: { children: ReactNode; className?: string; stagger?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ staggerChildren: stagger }}
    >
      {children}
    </motion.ul>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.li
      className={className}
      variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
    >
      {children}
    </motion.li>
  );
}

/** A headline whose lines slide up out of a mask */
export function MaskLines({ lines, className, delay = 0 }: { lines: ReactNode[]; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <>
      {lines.map((line, index) => (
        <span key={index} className={`block overflow-hidden pb-[0.08em] ${className ?? ''}`}>
          <motion.span
            className="block"
            initial={reduce ? false : { y: '110%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: delay + index * 0.12, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  );
}
