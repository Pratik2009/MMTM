'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

const ARROW_VARIANTS = {
  yellow: 'bg-[#FFDA55] text-[#0072BC] hover:bg-[#FFC400]',
  pink: 'bg-[#f32685] text-white hover:bg-[#d81b73]',
  blue: 'bg-[#236eb2] text-white hover:bg-[#19568f]',
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/**
 * Reusable accessible horizontal scroll-snap carousel.
 * Auto-scrolls smoothly by default and pauses on hover/focus or manual interaction.
 */
export default function HorizontalCarousel({
  ariaLabel,
  itemCount = 0,
  autoPlay = true,
  autoPlayInterval = 4500,
  scrollDuration = 650,
  arrowVariant = 'yellow',
  arrowTopClass = 'top-1/2 -translate-y-1/2',
  prevLabel = 'Previous slide',
  nextLabel = 'Next slide',
  trackClassName = 'flex',
  className = '',
  backdrop = null,
  leftAddon = null,
  rightAddon = null,
  children,
}) {
  const trackRef = useRef(null)
  const isPausedRef = useRef(false)
  const animFrameRef = useRef(null)
  const [statusMessage, setStatusMessage] = useState('')
  const [currentSlide, setCurrentSlide] = useState(0)

  const cancelAnimation = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current)
      animFrameRef.current = null
      const track = trackRef.current
      if (track) {
        track.style.scrollSnapType = ''
      }
    }
  }, [])

  const getSlides = useCallback(() => {
    const track = trackRef.current
    if (!track) return []
    return Array.from(track.querySelectorAll('[data-carousel-slide="true"]'))
  }, [])

  const findNearestSlideIndex = useCallback(() => {
    const track = trackRef.current
    const slides = getSlides()
    if (!track || slides.length === 0) return 0

    const trackLeft = track.scrollLeft
    let bestIdx = 0
    let bestDist = Infinity
    slides.forEach((slide, idx) => {
      const dist = Math.abs(slide.offsetLeft - trackLeft)
      if (dist < bestDist) {
        bestDist = dist
        bestIdx = idx
      }
    })
    return bestIdx
  }, [getSlides])

  const smoothScrollTo = useCallback(
    (targetLeft) => {
      const track = trackRef.current
      if (!track) return

      cancelAnimation()

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth)
      const clampedTarget = Math.min(Math.max(0, targetLeft), maxScroll)
      const startLeft = track.scrollLeft
      const distance = clampedTarget - startLeft

      if (Math.abs(distance) < 1) return

      if (reducedMotion || scrollDuration <= 0) {
        track.scrollTo({ left: clampedTarget, behavior: 'auto' })
        return
      }

      // Suspend scroll-snap during scripted glide so browser snapping doesn't jerk mid-scroll
      track.style.scrollSnapType = 'none'
      const startTime = performance.now()

      const step = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / scrollDuration, 1)
        const eased = easeInOutCubic(progress)
        track.scrollLeft = startLeft + distance * eased

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(step)
        } else {
          animFrameRef.current = null
          track.style.scrollSnapType = ''
        }
      }

      animFrameRef.current = requestAnimationFrame(step)
    },
    [cancelAnimation, scrollDuration]
  )

  const scrollToSlideIndex = useCallback(
    (targetIdx, { announce = true } = {}) => {
      const slides = getSlides()
      if (slides.length === 0) return

      const wrapped =
        ((targetIdx % slides.length) + slides.length) % slides.length
      const slide = slides[wrapped]
      if (!slide) return

      smoothScrollTo(slide.offsetLeft)
      setCurrentSlide(wrapped)
      if (announce) {
        setStatusMessage(`Slide ${wrapped + 1} of ${slides.length}`)
      }
    },
    [getSlides, smoothScrollTo]
  )

  const advanceNext = useCallback(
    ({ announce = true } = {}) => {
      const track = trackRef.current
      const slides = getSlides()
      if (!track || slides.length === 0) return

      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - 8
      if (atEnd) {
        scrollToSlideIndex(0, { announce })
        return
      }

      const current = findNearestSlideIndex()
      scrollToSlideIndex(current + 1, { announce })
    },
    [findNearestSlideIndex, getSlides, scrollToSlideIndex]
  )

  const handlePrev = () => {
    const track = trackRef.current
    const slides = getSlides()
    if (!track || slides.length === 0) return

    const atStart = track.scrollLeft <= 8
    if (atStart) {
      const maxScrollLeft = track.scrollWidth - track.clientWidth
      let lastVisibleStart = slides.length - 1
      for (let i = 0; i < slides.length; i++) {
        if (slides[i].offsetLeft >= maxScrollLeft - 8) {
          lastVisibleStart = i
          break
        }
      }
      scrollToSlideIndex(lastVisibleStart)
      return
    }

    const current = findNearestSlideIndex()
    scrollToSlideIndex(current - 1)
  }

  const handleNext = () => {
    advanceNext({ announce: true })
  }

  useEffect(() => {
    return () => cancelAnimation()
  }, [cancelAnimation])

  useEffect(() => {
    if (!autoPlay || itemCount <= 1) return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const timer = setInterval(() => {
      if (!isPausedRef.current) {
        advanceNext({ announce: false })
      }
    }, autoPlayInterval)

    return () => clearInterval(timer)
  }, [autoPlay, autoPlayInterval, advanceNext, itemCount])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let settleTimer = null
    const onSettled = () => {
      const slides = getSlides()
      if (slides.length === 0) return
      const idx = findNearestSlideIndex()
      if (idx !== currentSlide) {
        setCurrentSlide(idx)
      }
    }

    const onScroll = () => {
      if ('onscrollend' in window) return
      clearTimeout(settleTimer)
      settleTimer = setTimeout(onSettled, 150)
    }

    const onUserInterrupt = () => {
      cancelAnimation()
    }

    track.addEventListener('scrollend', onSettled)
    track.addEventListener('scroll', onScroll, { passive: true })
    track.addEventListener('wheel', onUserInterrupt, { passive: true })
    track.addEventListener('touchstart', onUserInterrupt, { passive: true })

    return () => {
      clearTimeout(settleTimer)
      track.removeEventListener('scrollend', onSettled)
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('wheel', onUserInterrupt)
      track.removeEventListener('touchstart', onUserInterrupt)
    }
  }, [cancelAnimation, currentSlide, findNearestSlideIndex, getSlides])

  const arrowColors = ARROW_VARIANTS[arrowVariant] || ARROW_VARIANTS.yellow

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        isPausedRef.current = true
      }}
      onMouseLeave={() => {
        isPausedRef.current = false
      }}
      onFocus={() => {
        isPausedRef.current = true
      }}
      onBlur={() => {
        isPausedRef.current = false
      }}
      className={`relative ${className}`}
    >
      {/* Stationary Background Layer */}
      {backdrop}

      {/* Controls positioned before the track in DOM order */}
      <div
        className={`pointer-events-none absolute inset-x-0 z-30 flex items-center justify-between ${arrowTopClass}`}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label={prevLabel}
          className={`pointer-events-auto flex h-[34px] w-[34px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full shadow-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35017C] touch-manipulation ${arrowColors}`}
        >
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={nextLabel}
          className={`pointer-events-auto flex h-[34px] w-[34px] translate-x-1/2 cursor-pointer items-center justify-center rounded-full shadow-md transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35017C] touch-manipulation ${arrowColors}`}
        >
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {leftAddon}
      {rightAddon}

      {/* Native Scrollable Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label={`${ariaLabel} slides`}
        className={`carousel-track scrollbar-hide relative z-10 overflow-x-auto touch-manipulation ${trackClassName}`}
      >
        {children}
      </div>

      {/* Live Region Status for Assistive Tech */}
      <p className="sr-only" role="status" aria-live="polite">
        {itemCount > 0 ? statusMessage : ''}
      </p>
    </div>
  )
}
