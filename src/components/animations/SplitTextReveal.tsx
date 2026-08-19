import { motion, useInView, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { useRef } from 'react'

const easeOut = [0.22, 1, 0.36, 1] as const

type SplitTextRevealProps = {
  text: string
  className?: string
  as?: 'h1' | 'h2' | 'h3'
  delay?: number
  once?: boolean
  amount?: number
} & Pick<HTMLMotionProps<'h1'>, 'id'>

export function SplitTextReveal({
  text,
  className = '',
  as: Tag = 'h1',
  delay = 0,
  once = true,
  amount = 0.12,
  id,
}: SplitTextRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const isInView = useInView(ref, { once, margin: '-8% 0px -8% 0px', amount })
  const reduceMotion = useReducedMotion()
  const words = text.split(/\s+/).filter(Boolean)
  const show = Boolean(reduceMotion || isInView)

  if (Tag === 'h2') {
    return (
      <motion.h2 ref={ref} id={id} className={className} aria-label={text}>
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="split-text-word"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              delay: reduceMotion ? 0 : delay + i * 0.035,
              ease: easeOut,
            }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        ))}
      </motion.h2>
    )
  }

  if (Tag === 'h3') {
    return (
      <motion.h3 ref={ref} id={id} className={className} aria-label={text}>
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="split-text-word"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              delay: reduceMotion ? 0 : delay + i * 0.035,
              ease: easeOut,
            }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        ))}
      </motion.h3>
    )
  }

  return (
    <motion.h1 ref={ref} id={id} className={className} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="split-text-word"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{
            duration: reduceMotion ? 0 : 0.35,
            delay: reduceMotion ? 0 : delay + i * 0.035,
            ease: easeOut,
          }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </motion.h1>
  )
}
