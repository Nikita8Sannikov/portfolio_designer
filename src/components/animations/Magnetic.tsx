import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion'
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { Link, type LinkProps } from 'react-router-dom'

/** Webflow a-47: ±10px; smoothing ~95 */
const MAGNET_PX = 4
const SPRING = { stiffness: 280, damping: 50, mass: 1 }
const DESKTOP_MQ = '(min-width: 992px)'

function useIsDesktopMagnetic() {
  const [ok, setOk] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_MQ).matches : false
  )
  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_MQ)
    const onChange = () => setOk(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])
  return ok
}

export function useMagnetic(strength = MAGNET_PX) {
  const ref = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()
  const desktop = useIsDesktopMagnetic()
  const enabled = !reduceMotion && desktop

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, SPRING)
  const springY = useSpring(y, SPRING)

  const onMouseMove = useCallback(
    (e: ReactMouseEvent<HTMLElement>) => {
      if (!enabled || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      x.set((px - 0.2) * 2 * strength)
      y.set((py - 0.2) * 2 * strength)
    },
    [enabled, strength, x, y]
  )

  const onMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return {
    ref: ref as Ref<HTMLElement>,
    enabled,
    style: enabled ? { x: springX, y: springY } : undefined,
    onMouseMove: enabled ? onMouseMove : undefined,
    onMouseLeave: enabled ? onMouseLeave : undefined,
  }
}

type MagneticAnchorProps = HTMLMotionProps<'a'> & {
  children: ReactNode
  magnetStrength?: number
}

/** Magnetic `<a>` (mailto, external, etc.) */
export function MagneticA({
  children,
  magnetStrength = MAGNET_PX,
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticAnchorProps) {
  const mag = useMagnetic(magnetStrength)
  return (
    <motion.a
      {...rest}
      ref={mag.ref as Ref<HTMLAnchorElement>}
      style={{ ...style, ...mag.style }}
      onMouseMove={(e) => {
        mag.onMouseMove?.(e)
        onMouseMove?.(e)
      }}
      onMouseLeave={(e) => {
        mag.onMouseLeave?.()
        onMouseLeave?.(e)
      }}
    >
      {children}
    </motion.a>
  )
}

const MotionLink = motion(Link)
/** Avoid LinkProps ↔ MotionProps clashes (onAnimationStart, onDrag*, …) */
type MagneticLinkProps = {
  children: ReactNode
  magnetStrength?: number
  to: LinkProps['to']
  className?: string
  replace?: LinkProps['replace']
  state?: LinkProps['state']
  reloadDocument?: LinkProps['reloadDocument']
  preventScrollReset?: LinkProps['preventScrollReset']
  relative?: LinkProps['relative']
} & Pick<
  HTMLMotionProps<'a'>,
  | 'style'
  | 'initial'
  | 'animate'
  | 'exit'
  | 'transition'
  | 'whileHover'
  | 'whileTap'
  | 'whileFocus'
  | 'onMouseMove'
  | 'onMouseLeave'
>
export function MagneticLink({
  children,
  magnetStrength = MAGNET_PX,
  style,
  onMouseMove,
  onMouseLeave,
  ...rest
}: MagneticLinkProps) {
  const mag = useMagnetic(magnetStrength)
  return (
    <MotionLink
      {...rest}
      ref={mag.ref as Ref<HTMLAnchorElement>}
      style={{ ...style, ...mag.style }}
      onMouseMove={(e) => {
        mag.onMouseMove?.(e)
        onMouseMove?.(e)
      }}
      onMouseLeave={(e) => {
        mag.onMouseLeave?.()
        onMouseLeave?.(e)
      }}
    >
      {children}
    </MotionLink>
  )
}
