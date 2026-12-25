'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './InsightReveal.module.css'

type InsightRevealProps = {
  children: ReactNode
}

export default function InsightReveal({ children }: InsightRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  useEffect(() => {
    const element = elementRef.current

    if (!element) return

    if (!('IntersectionObserver' in window)) {
      setIsRevealed(true)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return

      setIsRevealed(true)
      observer.disconnect()
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.22 })

    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div className={`${styles.reveal} ${isRevealed ? styles.isRevealed : ''}`} ref={elementRef}>
      {children}
    </div>
  )
}
