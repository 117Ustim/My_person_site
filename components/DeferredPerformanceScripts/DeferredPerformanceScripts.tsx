'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const DeferredLenisScroll = dynamic(() => import('../LenisScroll/LenisScroll'), { ssr: false })
const DeferredGoogleAnalytics = dynamic(() => import('../GoogleAnalytics/GoogleAnalytics'), { ssr: false })
const DeferredWebVitals = dynamic(() => import('../WebVitals/WebVitals'), { ssr: false })

const FALLBACK_LOAD_DELAY = 12_000

export default function DeferredPerformanceScripts() {
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    let isScheduled = false

    const loadEnhancements = () => {
      if (isScheduled) return

      isScheduled = true
      setShouldLoad(true)
    }

    window.addEventListener('pointerdown', loadEnhancements, { once: true, passive: true })
    window.addEventListener('keydown', loadEnhancements, { once: true })
    window.addEventListener('scroll', loadEnhancements, { once: true, passive: true })

    const fallbackTimer = window.setTimeout(loadEnhancements, FALLBACK_LOAD_DELAY)

    return () => {
      window.removeEventListener('pointerdown', loadEnhancements)
      window.removeEventListener('keydown', loadEnhancements)
      window.removeEventListener('scroll', loadEnhancements)
      window.clearTimeout(fallbackTimer)
    }
  }, [])

  if (!shouldLoad) return null

  return (
    <>
      <DeferredLenisScroll />
      <DeferredGoogleAnalytics />
      <DeferredWebVitals />
    </>
  )
}
