import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

type ExperienceCardRevealProps = {
  children: ReactNode
  className?: string
}

/**
 * Scroll-scrub reveal for experience cards — dims and scales down at edges
 * (Webflow-like), instead of fading to opacity 0.
 */
export function ExperienceCardReveal({ children, className = '' }: ExperienceCardRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'end 0.08'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.5, 0.78, 1], [0.45, 1, 1, 1, 0.45])
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.5, 0.78, 1], [0.9, 1, 1, 1, 0.9])
  const y = useTransform(scrollYProgress, [0, 0.22, 0.5, 0.78, 1], [28, 0, 0, 0, 28])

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
        y,
        transformOrigin: 'center center',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </motion.div>
  )
}
