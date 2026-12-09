'use client'

import Lenis from 'lenis'
import { useEffect } from 'react'

export default function LenisScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      // Запускаем кадры только во время фактической прокрутки, а не постоянно в фоне.
      autoRaf: false,
      anchors: false,
      lerp: 0.12,
      smoothWheel: true,
      stopInertiaOnNavigate: true,
      wheelMultiplier: 0.7,
      prevent: node => Boolean(node.closest('[data-lenis-prevent]')),
    })

    let frameId: number | null = null

    const runFrame = (time: number) => {
      frameId = null
      lenis.raf(time)
      if (lenis.isSmooth) scheduleFrame()
    }

    function scheduleFrame() {
      if (frameId !== null) return
      frameId = window.requestAnimationFrame(runFrame)
    }

    const unsubscribeVirtualScroll = lenis.on('virtual-scroll', scheduleFrame)
    const unsubscribeScroll = lenis.on('scroll', scheduleFrame)

    return () => {
      unsubscribeVirtualScroll()
      unsubscribeScroll()
      if (frameId !== null) window.cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  return null
}
