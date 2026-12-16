'use client'

import { usePathname } from 'next/navigation'
import { type ComponentType, useEffect, useState } from 'react'
import { ANALYTICS_READY_EVENT, markAnalyticsReady } from '../../lib/analytics'

type GoogleAnalyticsComponent = ComponentType<{ gaId: string }>

export default function GoogleAnalytics() {
  const pathname = usePathname()
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const isPreview = process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview'
  const [isReady, setIsReady] = useState(false)
  const [AnalyticsComponent, setAnalyticsComponent] = useState<GoogleAnalyticsComponent | null>(null)

  useEffect(() => {
    if (!pathname || !gaId || isPreview) return

    const browserWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    let isCurrent = true
    let idleId: number | null = null
    let timeoutId: number | null = null

    const prepareAnalytics = () => {
      if (browserWindow.requestIdleCallback) {
        idleId = browserWindow.requestIdleCallback(() => {
          if (isCurrent) setIsReady(true)
        }, { timeout: 1500 })
      } else {
        timeoutId = window.setTimeout(() => {
          if (isCurrent) setIsReady(true)
        }, 250)
      }
    }

    // Аналитика загружается после отложенного монтирования и свободного кадра.
    prepareAnalytics()

    return () => {
      isCurrent = false
      if (idleId !== null) browserWindow.cancelIdleCallback?.(idleId)
      if (timeoutId !== null) window.clearTimeout(timeoutId)
    }
  }, [gaId, isPreview, pathname])

  useEffect(() => {
    if (!isReady || !gaId || isPreview) return

    let isCurrent = true

    void import('@next/third-parties/google')
      .then(({ GoogleAnalytics: NextGoogleAnalytics }) => {
        if (isCurrent) setAnalyticsComponent(() => NextGoogleAnalytics)
      })
      .catch(() => undefined)

    return () => {
      isCurrent = false
    }
  }, [gaId, isPreview, isReady])

  useEffect(() => {
    if (!isReady || !AnalyticsComponent) return

    const frameId = window.requestAnimationFrame(() => {
      markAnalyticsReady()
      window.dispatchEvent(new Event(ANALYTICS_READY_EVENT))
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [AnalyticsComponent, isReady])

  if (!pathname || !gaId || isPreview || !isReady || !AnalyticsComponent) {
    return null
  }

  return <AnalyticsComponent gaId={gaId} />
}
