'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import styles from './CapabilitiesEssay.module.css'

type CapabilitiesEssayRevealProps = {
  children: ReactNode
  className: string
}

export default function CapabilitiesEssayReveal({ children, className }: CapabilitiesEssayRevealProps) {
  const essayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const essay = essayRef.current
    const elements = essay?.querySelectorAll<HTMLElement>('[data-scroll-reveal]')

    if (!essay || !elements?.length) return

    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add(styles.scrollRevealed))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return

        entry.target.classList.add(styles.scrollRevealed)
        observer.unobserve(entry.target)
      })
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.22 })

    elements.forEach(element => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return <div ref={essayRef} className={className}>{children}</div>
}
