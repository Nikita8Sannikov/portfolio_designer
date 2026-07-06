import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

export type ScrollRevealVariant = 'fade' | 'slide-up'

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  variant?: ScrollRevealVariant
  /** Delay before this block’s motion starts (seconds). */
  delay?: number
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
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -6% 0px', amount: 0.12 })
  const reduceMotion = useReducedMotion()

  const hidden = variant === 'slide-up' ? { opacity: 0, y: 28 } : { opacity: 0 }
  const visible = { opacity: 1, y: 0 }
  const show = Boolean(reduceMotion || isInView)

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : hidden}
      animate={show ? visible : hidden}
      transition={{
        duration: reduceMotion ? 0 : 0.55,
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
