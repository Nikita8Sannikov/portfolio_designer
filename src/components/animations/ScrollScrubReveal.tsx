import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

type ScrollScrubRevealProps = {
  children: ReactNode
  className?: string
  /** Webflow a-206 (.card) vs experience items (opacity exit, no shrink) */
  variant?: 'card' | 'experience'
}

/**
 * card (a-206): keyframe 0→15 scale 0.9/opacity 0.1 → 1/1
 * experience: softer enter; on leave-up opacity fades, scale stays 1
 */
export function ScrollScrubReveal({
  children,
  className = '',
  variant = 'card',
}: ScrollScrubRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset:
      variant === 'card'
        ? (['start end', 'start 50%'] as ['start end', 'start 50%'])
        : (['start end', 'end start'] as ['start end', 'end start']),
  })

  const cardOpacity = useTransform(scrollYProgress, [0, 0.15], [0.1, 1])
  const cardScale = useTransform(scrollYProgress, [0, 0.15], [0.9, 1])

  // Softer enter; leave top → transparent; never shrink on exit
  const expOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.72, 1],
    [0.2, 1, 1, 0.25]
  )

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  if (variant === 'experience') {
    return (
      <motion.div
        ref={ref}
        className={className}
        style={{
          opacity: expOpacity,
          willChange: 'opacity',
        }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        opacity: cardOpacity,
        scale: cardScale,
        transformOrigin: 'center center',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  )
}
