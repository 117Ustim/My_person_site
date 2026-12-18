'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const DeferredLenisScroll = dynamic(() => import('../LenisScroll/LenisScroll'), { ssr: false })
const DeferredGoogleAnalytics = dynamic(() => import('../GoogleAnalytics/GoogleAnalytics'), { ssr: false })
const DeferredWebVitals = dynamic(() => import('../WebVitals/WebVitals'), { ssr: false })

const FALLBACK_LOAD_DELAY = 30_000
const ANALYTICS_AFTER_INTERACTION_DELAY = 15_000
const ENHANCEMENT_IDLE_TIMEOUT = 2_000

export default function DeferredPerformanceScripts() {
  const [shouldLoadEnhancements, setShouldLoadEnhancements] = useState(false)
  const [shouldLoadAnalytics, setShouldLoadAnalytics] = useState(false)

  useEffect(() => {
    let enhancementsScheduled = false
    let enhancementIdleId: number | null = null
    let enhancementTimeoutId: number | null = null
    let analyticsTimer: number | null = null
    const browserWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    const scheduleEnhancements = () => {
      if (enhancementsScheduled) return

      enhancementsScheduled = true

      if (browserWindow.requestIdleCallback) {
        enhancementIdleId = browserWindow.requestIdleCallback(() => {
          setShouldLoadEnhancements(true)
        }, { timeout: ENHANCEMENT_IDLE_TIMEOUT })
      } else {
        enhancementTimeoutId = window.setTimeout(() => {
          setShouldLoadEnhancements(true)
        }, 1200)
      }

      analyticsTimer = window.setTimeout(() => {
        setShouldLoadAnalytics(true)
      }, ANALYTICS_AFTER_INTERACTION_DELAY)
    }

    const loadAll = () => {
      scheduleEnhancements()
      setShouldLoadAnalytics(true)
    }

    window.addEventListener('pointerdown', scheduleEnhancements, { once: true, passive: true })
    window.addEventListener('keydown', scheduleEnhancements, { once: true })
    window.addEventListener('scroll', scheduleEnhancements, { once: true, passive: true })

    const fallbackTimer = window.setTimeout(loadAll, FALLBACK_LOAD_DELAY)

    return () => {
      window.removeEventListener('pointerdown', scheduleEnhancements)
      window.removeEventListener('keydown', scheduleEnhancements)
      window.removeEventListener('scroll', scheduleEnhancements)
      window.clearTimeout(fallbackTimer)
      if (enhancementIdleId !== null) browserWindow.cancelIdleCallback?.(enhancementIdleId)
      if (enhancementTimeoutId !== null) window.clearTimeout(enhancementTimeoutId)
      if (analyticsTimer !== null) window.clearTimeout(analyticsTimer)
    }
  }, [])

  if (!shouldLoadEnhancements && !shouldLoadAnalytics) return null

  return (
    <>
      {shouldLoadEnhancements ? (
        <>
          <DeferredLenisScroll />
          <DeferredWebVitals />
        </>
      ) : null}
      {shouldLoadAnalytics ? <DeferredGoogleAnalytics /> : null}
    </>
  )
}
