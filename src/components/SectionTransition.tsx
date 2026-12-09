import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_PREMIUM, MOTION_DURATION, REVEAL_OFFSET_Y, VIEWPORT_ONCE } from '@/lib/motion';

interface SectionDividerProps {
  variant?: 'cream-to-cream' | 'cream-to-sand' | 'sand-to-cream' | 'cream-to-white' | 'white-to-sky';
}

const VARIANT_BG: Record<NonNullable<SectionDividerProps['variant']>, string> = {
  'cream-to-cream': 'bg-gradient-to-b from-[#FAF8F5] via-[#F3EFEA]/60 to-[#FAF8F5]',
  'cream-to-sand': 'bg-gradient-to-b from-[#FAF8F5] via-[#EFECE6]/50 to-[#EFECE6]/75',
  'sand-to-cream': 'bg-gradient-to-b from-[#EFECE6]/75 via-[#F4F1EC] to-[#FAF8F5]',
  'cream-to-white': 'bg-gradient-to-b from-[#FAF8F5] via-[#FCFBF9] to-white',
  'white-to-sky': 'bg-gradient-to-b from-white via-[#F4F9FD] to-[#EBF4FA]',
};

/**
 * Minimalist Nordic section divider with a crisp one-time subtle reveal.
 * Never blinks or retriggers when scrolling back up.
 */
export function SectionDivider({ variant = 'cream-to-cream' }: SectionDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`relative w-full py-2.5 sm:py-3.5 -my-px overflow-hidden select-none ${VARIANT_BG[variant]}`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 flex items-center justify-center gap-4">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.42, ease: EASE_PREMIUM }}
          className="h-px flex-1 origin-right bg-gradient-to-r from-transparent via-[#004B87]/18 to-[#B47B2B]/35"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.34, ease: EASE_PREMIUM }}
          className="flex items-center gap-2 shrink-0"
        >
          <span className="w-1 h-1 rounded-full bg-[#004B87]/30" />
          <span className="w-2 h-2 rotate-45 rounded-[2px] border border-[#B47B2B]/55 bg-white" />
          <span className="w-1 h-1 rounded-full bg-[#004B87]/30" />
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.6 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.42, ease: EASE_PREMIUM }}
          className="h-px flex-1 origin-left bg-gradient-to-l from-transparent via-[#004B87]/18 to-[#B47B2B]/35"
        />
      </div>
    </div>
  );
}

interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Clean, calm one-time fade + subtle rise (~12px) for content blocks.
 */
export function SectionReveal({
  children,
  className = '',
  delay = 0,
  yOffset = REVEAL_OFFSET_Y,
}: SectionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay,
        ease: EASE_PREMIUM,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
