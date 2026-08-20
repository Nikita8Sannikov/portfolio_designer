import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

type ScrollScrubRevealProps = {
  children: ReactNode
  className?: string
  /** Webflow a-206 (.card): end when element top hits 50% viewport */
  variant?: 'card' | 'experience'
}

/**
 * Webflow SCROLLING_IN_VIEW scrub (a-24 / a-206):
 * keyframe 0 → scale 0.9 / opacity 0.1
 * keyframe 15 → scale 1 / opacity 1
 */
export function ScrollScrubReveal({
  children,
  className = '',
  variant = 'card',
}: ScrollScrubRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  // a-206: startsEntering → endOffset 50%; a-24: startsEntering → default traverse
  const { scrollYProgress } = useScroll({
    target: ref,
    offset:
      variant === 'card'
        ? (['start end', 'start 50%'] as ['start end', 'start 50%'])
        : (['start end', 'end start'] as ['start end', 'end start']),
  })

  const opacity = useTransform(scrollYProgress, [0, 0.15], [0.1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.15], [0.9, 1])

  if (reduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        opacity,
        scale,
        transformOrigin: 'center center',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  )
}
