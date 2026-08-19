import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'

import heroArrowAnimation from '../../assets/animations/hero-arrow.json'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return reduced
}

function StaticScrollArrow() {
  return (
    <svg
      className="opacity-90 w-7 h-7 text-[var(--black-text-secondary)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 5v14M19 12l-7 7-7-7" />
    </svg>
  )
}

export function LottieArrow() {
  const reducedMotion = usePrefersReducedMotion()

  if (reducedMotion) {
    return (
      <div className="lottie-animation-4" aria-hidden>
        <StaticScrollArrow />
      </div>
    )
  }

  return (
    <div className="lottie-animation-4" aria-hidden>
      <Lottie animationData={heroArrowAnimation} loop style={{ width: '100%', height: '100%' }} />
    </div>
  )
}
