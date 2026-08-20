import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'

type ProjectsBlockScrollProps = {
  children: ReactNode
  className?: string
}

/**
 * Webflow a-67 PAGE_SCROLL "(Desktop) Projects block-Scroll Animation":
 * keyframe 0 → y: 0; keyframe 14 → y: -10rem
 * Pulls the black projects block up over the white hero while scrolling.
 */
export function ProjectsBlockScroll({ children, className = '' }: ProjectsBlockScrollProps) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 0.14], ['0rem', '-10rem'])

  if (reduceMotion) {
    return <section className={className}>{children}</section>
  }

  return (
    <motion.section
      className={className}
      style={{ y, willChange: 'transform' }}
    >
      {children}
    </motion.section>
  )
}
