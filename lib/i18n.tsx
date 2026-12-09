'use client'

import { usePathname, useRouter } from 'next/navigation'
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo } from 'react'
import { getLocaleFromPathname, localeLabels, localizePath, locales, stripLocalePrefix, type Locale } from './locale-routing'
import type { MessageDictionary } from './i18n-messages'

export { localeLabels, locales }
export type { Locale }

type I18nContextValue = {
  locale: Locale
  setLocale: (nextLocale: Locale) => void
  t: (key: string, variables?: Record<string, string>) => string
  localize: (source: string) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

const fallbackMessagesByLocale: Record<Locale, MessageDictionary> = {
  uk: {
    'error.title': 'Щось пішло не так',
    'error.copy': 'Сторінку не вдалося завантажити. Спробуйте ще раз.',
    'error.retry': 'Спробувати ще раз',
    'notFound.copy': 'Такої сторінки не існує.',
    'notFound.backHome': 'Повернутися на головну',
    loading: 'Завантаження…',
  },
  ru: {
    'error.title': 'Что-то пошло не так',
    'error.copy': 'Страницу не удалось загрузить. Попробуйте ещё раз.',
    'error.retry': 'Попробовать ещё раз',
    'notFound.copy': 'Такой страницы не существует.',
    'notFound.backHome': 'Вернуться на главную',
    loading: 'Загрузка…',
  },
  en: {
    'error.title': 'Something went wrong',
    'error.copy': 'The page could not be loaded. Please try again.',
    'error.retry': 'Try again',
    'notFound.copy': 'This page does not exist.',
    'notFound.backHome': 'Back to home',
    loading: 'Loading…',
  },
}

type I18nProviderProps = {
  children: ReactNode
  messages?: MessageDictionary
  contentMessages?: MessageDictionary
  fallbackMessages?: MessageDictionary
}

export function I18nProvider({ children, messages: initialMessages, contentMessages: initialContentMessages, fallbackMessages: initialFallbackMessages }: I18nProviderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const locale = getLocaleFromPathname(pathname)
  const pagePath = stripLocalePrefix(pathname)
  const currentMessages = initialMessages ?? fallbackMessagesByLocale[locale]
  const currentContentMessages = initialContentMessages ?? {}
  const currentFallbackMessages = initialFallbackMessages ?? fallbackMessagesByLocale.en

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((nextLocale: Locale) => {
    const nextPath = localizePath(nextLocale, pagePath)
    router.push(nextPath)
  }, [pagePath, router])

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    setLocale,
    t: (key, variables) => {
      let message = currentMessages[key] ?? currentFallbackMessages[key] ?? key
      Object.entries(variables ?? {}).forEach(([name, replacement]) => {
        message = message.replace(`{${name}}`, replacement)
      })
      return message
    },
    localize: source => currentContentMessages[source] ?? source,
  }), [currentContentMessages, currentFallbackMessages, currentMessages, locale, setLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used inside I18nProvider')
  return context
}
