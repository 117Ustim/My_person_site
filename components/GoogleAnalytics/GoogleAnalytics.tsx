'use client'

import { GoogleAnalytics as NextGoogleAnalytics } from '@next/third-parties/google'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ANALYTICS_READY_EVENT, markAnalyticsReady } from '../../lib/analytics'

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
  cancelIdleCallback?: (id: number) => void
}

export default function GoogleAnalytics() {
  const pathname = usePathname()
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const isPreview = process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview'
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!pathname || !gaId || isPreview) return

    const browserWindow = window as IdleWindow
    let idleId: number | null = null
    let timeoutId: number | null = null
    let analyticsScheduled = false
    const scheduleAnalytics = () => {
      if (analyticsScheduled) return

      analyticsScheduled = true

      if (browserWindow.requestIdleCallback) {
        idleId = browserWindow.requestIdleCallback(() => setIsReady(true), { timeout: 1500 })
        return
      }

      idleId = window.setTimeout(() => setIsReady(true), 250)
    }

    window.addEventListener('pointerdown', scheduleAnalytics, { once: true, passive: true })
    window.addEventListener('keydown', scheduleAnalytics, { once: true })
    window.addEventListener('scroll', scheduleAnalytics, { once: true, passive: true })

    // GA подключается после первого экрана и простоя, а не конкурирует с гидрацией.
    timeoutId = window.setTimeout(scheduleAnalytics, 6000)

    return () => {
      window.removeEventListener('pointerdown', scheduleAnalytics)
      window.removeEventListener('keydown', scheduleAnalytics)
      window.removeEventListener('scroll', scheduleAnalytics)
      if (idleId !== null) browserWindow.cancelIdleCallback?.(idleId)
      if (timeoutId !== null) window.clearTimeout(timeoutId)
    }
  }, [gaId, isPreview, pathname])

  useEffect(() => {
    if (!isReady) return

    const frameId = window.requestAnimationFrame(() => {
      markAnalyticsReady()
      window.dispatchEvent(new Event(ANALYTICS_READY_EVENT))
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [isReady])

  if (!pathname || !gaId || isPreview || !isReady) {
    return null
  }

  return <NextGoogleAnalytics gaId={gaId} />
}
