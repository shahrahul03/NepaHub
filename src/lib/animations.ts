import type { Variants, Transition } from 'framer-motion'

/* ============================================
   NEPAHUB ANIMATION PRESETS
   ============================================ */

export const transitions = {
  spring: { type: 'spring', stiffness: 300, damping: 30 } as Transition,
  springGentle: { type: 'spring', stiffness: 200, damping: 25 } as Transition,
  springSnap: { type: 'spring', stiffness: 400, damping: 20 } as Transition,
  smooth: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] } as Transition,
  smoothIn: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } as Transition,
  smoothOut: { duration: 0.25, ease: [0.4, 0, 1, 1] } as Transition,
  slow: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } as Transition,
  linear: { duration: 0.3, ease: 'linear' } as Transition,
} as const

/* ── Fade ── */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitions.smooth },
}

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: transitions.smooth },
}

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: transitions.smooth },
}

/* ── Scale ── */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: transitions.springGentle },
}

export const scaleOut: Variants = {
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95, transition: transitions.smoothOut },
}

/* ── Slide ── */
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: transitions.smoothIn },
}

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: { opacity: 1, y: 0, transition: transitions.smoothIn },
}

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: transitions.smoothIn },
  exit: { opacity: 0, x: -40, transition: transitions.smoothOut },
}

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: transitions.smoothIn },
}

/* ── Stagger ── */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.smooth },
}

export const staggerItemFast: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] } },
}

/* ── Page Transition ── */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: transitions.smooth },
  exit: { opacity: 0, y: -12, transition: transitions.smoothOut },
}

/* ── Modal / Drawer ── */
export const overlayVariant: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: transitions.smoothOut },
}

export const modalVariant: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: transitions.springGentle },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: transitions.smoothOut },
}

export const drawerRight: Variants = {
  hidden: { x: '100%' },
  visible: { x: 0, transition: transitions.smoothIn },
  exit: { x: '100%', transition: transitions.smoothOut },
}

/* ── Count / Number Animation ── */
export const countUp = (to: number, duration = 2) => ({
  hidden: { count: 0 },
  visible: { count: to, transition: { duration, ease: [0.16, 1, 0.3, 1] } },
})

/* ── Hover Presets ── */
export const hoverScale = {
  whileHover: { scale: 1.02, transition: transitions.springSnap },
  whileTap: { scale: 0.98 },
}

export const hoverLift = {
  whileHover: { y: -4, transition: transitions.springSnap },
  whileTap: { scale: 0.98 },
}

/* ── Card Hover ── */
export const cardHover = {
  initial: { y: 0, boxShadow: '0 1px 2px 0 rgba(15, 23, 42, 0.05)' },
  whileHover: {
    y: -4,
    boxShadow: '0 12px 24px -8px rgba(15, 23, 42, 0.12)',
    transition: transitions.springSnap,
  },
}
