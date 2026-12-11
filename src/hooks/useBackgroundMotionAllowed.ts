'use client'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** True when 3D background may animate (IntersectionObserver still gates off-screen pause). */
export function useBackgroundMotionAllowed(): boolean {
  const prefersReducedMotion = usePrefersReducedMotion()

  if (typeof window === 'undefined') return false

  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const compactViewport = window.matchMedia('(max-width: 767px)').matches

  return !prefersReducedMotion && !coarsePointer && !compactViewport
}
