import { sendGAEvent } from '@next/third-parties/google'

type AnalyticsEventParams = Record<string, string | number | boolean>
type PendingAnalyticsEvent = {
  eventName: string
  params?: AnalyticsEventParams
}

export const ANALYTICS_READY_EVENT = 'au:analytics-ready'

let analyticsReady = false
const pendingEvents: PendingAnalyticsEvent[] = []

function dispatchEvent({ eventName, params }: PendingAnalyticsEvent) {
  if (params) {
    sendGAEvent('event', eventName, params)
    return
  }

  sendGAEvent('event', eventName)
}

export function markAnalyticsReady() {
  if (typeof window === 'undefined') return

  analyticsReady = true

  const queuedEvents = pendingEvents.splice(0)
  queuedEvents.forEach(dispatchEvent)
}

export function isAnalyticsReady() {
  return analyticsReady
}

export function trackEvent(eventName: string, params?: AnalyticsEventParams) {
  if (typeof window === 'undefined' || !process.env.NEXT_PUBLIC_GA_ID || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview') return

  if (!analyticsReady) {
    pendingEvents.push({ eventName, params })
    return
  }

  dispatchEvent({ eventName, params })
}
