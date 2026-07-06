import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const MotionLink = motion(Link)
const MotionA = motion.a
const MotionButton = motion.button

interface ButtonProps {
  children: ReactNode
  href?: string
  to?: string
  variant?: 'primary' | 'secondary'
  className?: string
  external?: boolean
}

export function Button({
  children,
  href,
  to,
  variant = 'primary',
  className = '',
  external = false,
}: ButtonProps) {
  const reduceMotion = useReducedMotion()
  const buttonMotion =
    reduceMotion === false
      ? {
          whileHover: { scale: 1.02, opacity: 0.95 },
          whileTap: { scale: 0.985 },
          transition: { type: 'spring', stiffness: 450, damping: 30 },
        }
      : {}

  const base =
    'inline-flex items-center justify-center gap-2 rounded-[1.5rem] px-8 py-4 text-lg font-semibold no-underline will-change-transform'

  const variants = {
    primary:
      'bg-[#222] text-[var(--white-text)] shadow-[0_8px_17px_rgba(0,0,0,0.15),0_31px_31px_rgba(0,0,0,0.13),0_69px_41px_rgba(0,0,0,0.08)]',
    secondary:
      'bg-white/5 border border-white/5 text-[var(--white-text)]',
  }

  const variantClass = variant === 'primary' ? variants.primary : variants.secondary
  const classes = `${base} ${variantClass} ${className}`

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...buttonMotion}>
        {children}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <MotionA
        href={href}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...buttonMotion}
      >
        {children}
      </MotionA>
    )
  }

  return (
    <MotionButton type="button" className={classes} {...buttonMotion}>
      {children}
    </MotionButton>
  )
}
