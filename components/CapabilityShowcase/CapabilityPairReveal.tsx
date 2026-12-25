'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './CapabilityShowcase.module.css'

type CardKey = 'top' | 'bottom'

export default function CapabilityPairReveal({ children }: { children: ReactNode }) {
  const pairRef = useRef<HTMLDivElement>(null)
  const [isPairInView, setIsPairInView] = useState(false)

  useEffect(() => {
    const pair = pairRef.current
    const topCard = pair?.querySelector<HTMLElement>('[data-capability-position="top"]')
    const bottomCard = pair?.querySelector<HTMLElement>('[data-capability-position="bottom"]')

    if (!pair || !topCard || !bottomCard) return

    if (window.matchMedia('(max-width: 900px)').matches) {
      const revealThreshold = 0.05
      const revealRange = 0.45
      const hiddenOffset = 170
      const hiddenBrightness = 0.18
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const cardProgress: Record<CardKey, number> = { top: 0, bottom: 0 }
      let animationFrame: number | null = null

      const setCardProgress = (card: HTMLElement, progress: number, direction: 'left' | 'right') => {
        const offset = direction === 'left' ? -hiddenOffset * (1 - progress) : hiddenOffset * (1 - progress)
        const brightness = hiddenBrightness + (1 - hiddenBrightness) * progress
        const shadeOpacity = 1 - progress

        card.style.setProperty('--mobile-card-x', `${offset}px`)
        card.style.setProperty('--mobile-card-brightness', brightness.toFixed(3))
        card.style.setProperty('--mobile-card-shade-opacity', shadeOpacity.toFixed(3))
      }

      const getCardProgress = (card: HTMLElement, cardKey: CardKey) => {
        const rect = card.getBoundingClientRect()
        const visibleHeight = Math.max(0, Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0))
        const visibilityRatio = Math.min(1, visibleHeight / Math.max(rect.height, 1))
        const currentProgress = cardProgress[cardKey]

        if (visibilityRatio === 0) {
          cardProgress[cardKey] = 0
          return 0
        }

        if (currentProgress >= 1 || visibilityRatio < revealThreshold) return currentProgress

        const nextProgress = Math.min(1, Math.max(0, (visibilityRatio - revealThreshold) / revealRange))
        cardProgress[cardKey] = Math.max(currentProgress, nextProgress)

        return cardProgress[cardKey]
      }

      const updateCardProgress = () => {
        animationFrame = null

        if (reducedMotion) {
          setCardProgress(topCard, 1, 'left')
          setCardProgress(bottomCard, 1, 'right')
          return
        }

        setCardProgress(topCard, getCardProgress(topCard, 'top'), 'left')
        setCardProgress(bottomCard, getCardProgress(bottomCard, 'bottom'), 'right')
      }

      const scheduleCardProgress = () => {
        if (animationFrame !== null) return
        animationFrame = window.requestAnimationFrame(updateCardProgress)
      }

      scheduleCardProgress()

      if (reducedMotion) {
        return () => {
          if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
        }
      }

      window.addEventListener('scroll', scheduleCardProgress, { passive: true })
      window.addEventListener('resize', scheduleCardProgress)

      return () => {
        window.removeEventListener('scroll', scheduleCardProgress)
        window.removeEventListener('resize', scheduleCardProgress)
        if (animationFrame !== null) window.cancelAnimationFrame(animationFrame)
      }
    }

    if (!('IntersectionObserver' in window)) {
      setIsPairInView(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsPairInView(entry.isIntersecting)
    }, { threshold: 0.14 })

    observer.observe(pair)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={pairRef} className={`${styles.pair} ${isPairInView ? styles.isEntered : ''}`}>
      {children}
    </div>
  )
}
