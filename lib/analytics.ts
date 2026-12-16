type AnalyticsEventParams = Record<string, string | number | boolean>
type PendingAnalyticsEvent = {
  eventName: string
  params?: AnalyticsEventParams
}

export const ANALYTICS_READY_EVENT = 'au:analytics-ready'

let analyticsReady = false
const pendingEvents: PendingAnalyticsEvent[] = []
let sendGAEventPromise: Promise<typeof import('@next/third-parties/google').sendGAEvent> | null = null

function loadSendGAEvent() {
  if (!sendGAEventPromise) {
    sendGAEventPromise = import('@next/third-parties/google').then(({ sendGAEvent }) => sendGAEvent)
  }

  return sendGAEventPromise
}

async function dispatchEvent({ eventName, params }: PendingAnalyticsEvent) {
  try {
    const sendGAEvent = await loadSendGAEvent()

    if (params) {
      sendGAEvent('event', eventName, params)
      return
    }

    sendGAEvent('event', eventName)
  } catch {
    // Недоступность аналитики не должна влиять на работу интерфейса.
  }
}

export function markAnalyticsReady() {
  if (typeof window === 'undefined') return

  analyticsReady = true

  const queuedEvents = pendingEvents.splice(0)
  queuedEvents.forEach(event => { void dispatchEvent(event) })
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

  void dispatchEvent({ eventName, params })
}
