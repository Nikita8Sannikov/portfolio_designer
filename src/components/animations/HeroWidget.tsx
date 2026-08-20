import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { MagneticA } from './Magnetic'

/** Webflow IX2 `outBack` approximation */
const OUT_BACK = [0.34, 1.56, 0.64, 1] as const

const MotionLink = motion(Link)
const MotionA = motion.a

type Entrance = {
  delay: number
  y: number | string
  x?: number | string
  scale?: number
  rotate?: number
}

type SharedProps = {
  className: string
  children: ReactNode
  entrance: Entrance
}

type HeroWidgetProps =
  | (SharedProps & { to: string; href?: never; target?: never; rel?: never })
  | (SharedProps & {
      href: string
      to?: never
      target?: string
      rel?: string
    })

/**
 * Hero card: Webflow entrance (jump from below + outBack) and hover lift/scale.
 */
export function HeroWidget({ className, children, entrance, ...rest }: HeroWidgetProps) {
  const reduceMotion = useReducedMotion()
  const rotate = entrance.rotate ?? 0
  const scale = entrance.scale ?? 0.8

  const motionProps = {
    className,
    draggable: false as const,
    initial: reduceMotion
      ? false
      : {
          y: entrance.y,
          x: entrance.x ?? 0,
          scale,
          rotate,
        },
    animate: {
      y: 0,
      x: 0,
      scale: 1,
      rotate,
    },
    transition: {
      delay: reduceMotion ? 0 : entrance.delay,
      duration: reduceMotion ? 0 : 0.5,
      ease: OUT_BACK,
    },
    whileHover: reduceMotion
      ? undefined
      : {
          y: -20,
          scale: 1.08,
          rotate,
          transition: { duration: 0.5, ease: OUT_BACK },
        },
  }

  if ('to' in rest && rest.to) {
    return (
      <MotionLink to={rest.to} {...motionProps}>
        {children}
      </MotionLink>
    )
  }

  const { href, target, rel } = rest as { href: string; target?: string; rel?: string }
  return (
    <MotionA href={href} target={target} rel={rel} {...motionProps}>
      {children}
    </MotionA>
  )
}

type HeroMainButtonProps = {
  href: string
  children: ReactNode
  className?: string
  target?: string
  rel?: string
}

/** Main CTA: entrance + a-47 magnetic + hover scale/bg (a-6) */
export function HeroMainButton({
  children,
  className = '',
  href,
  target,
  rel,
}: HeroMainButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <MagneticA
      href={href}
      target={target}
      rel={rel}
      className={`main-button-webflow ${className}`.trim()}
      initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: reduceMotion ? 0 : 0.8,
        duration: reduceMotion ? 0 : 0.5,
        ease: OUT_BACK,
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              scale: 1.05,
              backgroundColor: 'rgb(73, 73, 73)',
              transition: { duration: 0.35, ease: OUT_BACK },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
    >
      {children}
    </MagneticA>
  )
}
