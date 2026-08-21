import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

type ExperienceCardRevealProps = {
  children: ReactNode
  className?: string
}

/**
 * Experience rows: fade on enter/leave-up, no scale (comment #11).
 */
export function ExperienceCardReveal({ children, className = '' }: ExperienceCardRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.72, 1], [0.2, 1, 1, 0.25])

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
        willChange: 'opacity',
      }}
    >
      {children}
    </motion.div>
  )
}
