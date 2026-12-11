'use client'

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

/** True when 3D background may animate (IntersectionObserver still gates off-screen pause). */
export function useBackgroundMotionAllowed(): boolean {
  const prefersReducedMotion = usePrefersReducedMotion()

  if (typeof window === 'undefined') return false

  return !prefersReducedMotion
}
