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
    const loadAnalytics = () => setIsReady(true)
    const scheduleAnalytics = () => {
      if (browserWindow.requestIdleCallback) {
        idleId = browserWindow.requestIdleCallback(loadAnalytics, { timeout: 1000 })
        return
      }

      loadAnalytics()
    }

    window.addEventListener('pointerdown', loadAnalytics, { once: true, passive: true })
    window.addEventListener('keydown', loadAnalytics, { once: true })
    window.addEventListener('scroll', loadAnalytics, { once: true, passive: true })

    // GA не должен конкурировать с первым экраном и гидрацией за основной поток.
    timeoutId = window.setTimeout(scheduleAnalytics, 3500)

    return () => {
      window.removeEventListener('pointerdown', loadAnalytics)
      window.removeEventListener('keydown', loadAnalytics)
      window.removeEventListener('scroll', loadAnalytics)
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
