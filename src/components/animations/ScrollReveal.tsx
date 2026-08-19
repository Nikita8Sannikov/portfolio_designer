import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

export type ScrollRevealVariant = 'fade' | 'slide-up' | 'slide-up-scale'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  variant?: ScrollRevealVariant
  /** Delay before this block’s motion starts (seconds). */
  delay?: number
  /** If false, replays when scrolling back into view (Webflow-like). Default: true */
  once?: boolean
  /** Fraction of element that must be visible to trigger (0–1). Default: 0.12 */
  amount?: number | 'some' | 'all'
}

const easeOut = [0.22, 1, 0.36, 1] as const

/**
 * Fade / slide-up when the block enters the viewport (useInView + motion).
 * Uses transform + opacity only to avoid layout shift.
 */
export function ScrollReveal({
  children,
  className = '',
  variant = 'slide-up',
  delay = 0,
  once = true,
  amount = 0.12,
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin: '-8% 0px -8% 0px', amount })
  const reduceMotion = useReducedMotion()

  const hidden =
    variant === 'slide-up-scale'
      ? { opacity: 0, y: 32, scale: 0.8 }
      : variant === 'slide-up'
        ? { opacity: 0, y: 32 }
        : { opacity: 0 }
  const visible =
    variant === 'slide-up-scale' ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: 0 }
  const show = Boolean(reduceMotion || isInView)

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : hidden}
      animate={show ? visible : hidden}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : delay,
        ease: easeOut,
      }}
    >
      {children}
    </motion.div>
  )
}

type ScrollRevealStaggerProps = {
  children: ReactNode
  className?: string
  staggerDelay?: number
  delayChildren?: number
}

/**
 * Parent for lists: staggerChildren when the container enters the viewport.
 * Wrap each row/card with {@link ScrollRevealStaggerItem} (often `className="contents"` for grids).
 */
export function ScrollRevealStagger({
  children,
  className = '',
  staggerDelay = 0.09,
  delayChildren = 0,
}: ScrollRevealStaggerProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-8% 0px -4% 0px', amount: 0.08 })
  const reduceMotion = useReducedMotion()
  const active = Boolean(reduceMotion || isInView)

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={active ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : staggerDelay,
            delayChildren: reduceMotion ? 0 : delayChildren,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

type ScrollRevealStaggerItemProps = {
  children: ReactNode
  className?: string
}

/** Child of {@link ScrollRevealStagger}; uses inherited variant animation. */
export function ScrollRevealStaggerItem({ children, className = '' }: ScrollRevealStaggerItemProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduceMotion ? 0 : 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reduceMotion ? 0 : 0.45, ease: easeOut },
        },
      }}
    >
      {children}
    </motion.div>
  )
}
