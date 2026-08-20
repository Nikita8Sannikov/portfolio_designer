import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'

type WidgetsScrollContainerProps = {
  className?: string
  children: ReactNode
}

/**
 * Webflow PAGE_SCROLL on `.widgets-container-1/2`:
 * a-68  keyframe 0→14: opacity 1 → 0.2
 * a-114 keyframe 0→20: scale 1 → 0.9, y 0 → -4rem
 */
export function WidgetsScrollContainer({ className = '', children }: WidgetsScrollContainerProps) {
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const opacity = useTransform(scrollYProgress, [0, 0.14], [1, 0.2])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9])
  const y = useTransform(scrollYProgress, [0, 0.2], ['0rem', '-4rem'])

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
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
