import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const MotionLink = motion(Link)
const MotionA = motion.a
const MotionDiv = motion.div

interface CardProps {
  children: ReactNode
  to?: string
  href?: string
  className?: string
}

const base =
  'flex flex-col gap-4 no-underline text-inherit will-change-transform'

export function Card({ children, to, href, className = '' }: CardProps) {
  const reduceMotion = useReducedMotion()
  const hoverTap =
    reduceMotion === false
      ? {
          whileHover: { scale: 1.012, opacity: 0.94 },
          whileTap: { scale: 0.992 },
          transition: { type: 'spring', stiffness: 420, damping: 28 },
        }
      : {}

  const combined = `${base} ${className}`.trim()
  const content = <>{children}</>

  if (to) {
    return (
      <MotionLink to={to} className={combined} {...hoverTap}>
        {content}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <MotionA
        href={href}
        className={combined}
        target="_blank"
        rel="noopener noreferrer"
        {...hoverTap}
      >
        {content}
      </MotionA>
    )
  }

  return (
    <MotionDiv className={combined} {...hoverTap}>
      {content}
    </MotionDiv>
  )
}
