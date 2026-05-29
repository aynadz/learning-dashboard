import type { Variants, Transition } from 'framer-motion'

// ─── Spring Presets ───────────────────────────────────────────────────────────

/**
 * The "standard" spring used throughout the app.
 * Natural, snappy, no overshoot — per the spec.
 */
export const springStandard: Transition = {
  type: 'spring',
  stiffness: 300,
  damping: 20,
}

/**
 * Slower spring for larger elements (hero tile, sidebar).
 */
export const springGentle: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 22,
}

/**
 * Snappy spring for micro-interactions (nav highlight, icon bounces).
 */
export const springSnappy: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 30,
}

// ─── Page / Container Variants ────────────────────────────────────────────────

/**
 * Parent container for staggered Bento tile entrances.
 * Children animate in sequentially with a 0.07s delay between each.
 */
export const bentoContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
}

/**
 * Individual Bento tile entrance — fades in + slides up from Y.
 * IMPORTANT: Only transforms opacity and translateY — no layout properties.
 */
export const bentoTileVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ...springGentle,
    },
  },
}

// ─── Card Hover Variants ──────────────────────────────────────────────────────

/**
 * Hover state for Bento tiles.
 * Scales up ~1.5% and elevates via shadow — no layout shift.
 */
export const cardHoverVariants: Variants = {
  rest: {
    scale: 1,
    transition: springStandard,
  },
  hover: {
    scale: 1.015,
    transition: springStandard,
  },
}

// ─── Sidebar Variants ─────────────────────────────────────────────────────────

/**
 * Sidebar slide-in from left on initial mount.
 */
export const sidebarVariants: Variants = {
  hidden: {
    x: -20,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      ...springGentle,
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

/**
 * Individual sidebar nav item entrance.
 */
export const navItemVariants: Variants = {
  hidden: {
    x: -10,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: springStandard,
  },
}

// ─── Progress Bar Variants ────────────────────────────────────────────────────

/**
 * Progress bar fill — animates from scaleX(0) to scaleX(1) on mount.
 * Uses transform: scaleX rather than width to avoid layout repaints.
 */
export const progressBarVariants: Variants = {
  hidden: {
    scaleX: 0,
  },
  visible: (progress: number) => ({
    scaleX: progress / 100,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 18,
      delay: 0.3,
    },
  }),
}

// ─── Skeleton / Loading Variants ──────────────────────────────────────────────

/**
 * Fade-in for when real content replaces skeleton loaders.
 */
export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
}
