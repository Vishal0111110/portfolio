'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {}
) {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (triggerOnce) {
            setHasAnimated(true)
            observer.unobserve(element)
          }
        } else if (!triggerOnce) {
          setIsInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [threshold, rootMargin, triggerOnce])

  const shouldAnimate = triggerOnce ? isInView || hasAnimated : isInView

  return { ref, isInView: shouldAnimate }
}

// Hook for staggered animations on lists
export function useStaggerAnimation(itemCount: number, baseDelay: number = 100) {
  const getDelay = useCallback(
    (index: number) => `${index * baseDelay}ms`,
    [baseDelay]
  )

  return { getDelay }
}

// Hook for parallax effect
export function useParallax(speed: number = 0.5) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0

    const updateTransform = () => {
      raf = 0
      if (!ref.current) return
      ref.current.style.transform = speed
        ? `translate3d(0, ${window.scrollY * speed * -1}px, 0)`
        : 'none'
    }

    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateTransform)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    updateTransform()

    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [speed])

  return { ref }
}

// Performance-optimized throttle function
function throttle<T extends (...args: unknown[]) => void>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function useThrottledScroll(callback: () => void, delay: number = 16) {
  useEffect(() => {
    const throttledCallback = throttle(callback, delay)
    window.addEventListener('scroll', throttledCallback, { passive: true })
    return () => window.removeEventListener('scroll', throttledCallback)
  }, [callback, delay])
}
