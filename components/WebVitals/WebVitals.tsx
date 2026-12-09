'use client'

import { useEffect, useRef } from 'react'
import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from 'web-vitals'
import { ANALYTICS_READY_EVENT, isAnalyticsReady, trackEvent } from '../../lib/analytics'
import { usePathname } from 'next/navigation'

export default function WebVitals() {
  const pathname = usePathname()
  const isPreview = process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview'
  const pathnameRef = useRef(pathname)
  const reportedMetrics = useRef(new Set<string>())
  const registered = useRef(false)

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  useEffect(() => {
    const gaId = process.env.NEXT_PUBLIC_GA_ID

    if (!pathname || !gaId || isPreview) {
      return
    }

    const registerMetrics = () => {
      if (registered.current) return

      registered.current = true

      const reportMetric = (metric: Metric) => {
        if (reportedMetrics.current.has(metric.name)) {
          return
        }

        const currentPath = pathnameRef.current
        if (!currentPath) return

        reportedMetrics.current.add(metric.name)
        trackEvent('web_vitals', {
          metric_name: metric.name,
          metric_value: Number(metric.value.toFixed(2)),
          metric_id: metric.id,
          metric_rating: metric.rating,
          page_path: currentPath,
          navigation_type: metric.navigationType,
        })
      }

      onCLS(reportMetric)
      onFCP(reportMetric)
      onINP(reportMetric)
      onLCP(reportMetric)
      onTTFB(reportMetric)
    }

    window.addEventListener(ANALYTICS_READY_EVENT, registerMetrics)
    if (isAnalyticsReady()) registerMetrics()

    return () => window.removeEventListener(ANALYTICS_READY_EVENT, registerMetrics)
  }, [isPreview, pathname])

  return null
}
