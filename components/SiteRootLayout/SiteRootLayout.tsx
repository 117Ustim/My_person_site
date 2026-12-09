import type { ReactNode } from 'react'
import 'lenis/dist/lenis.css'
import GoogleAnalytics from '../GoogleAnalytics/GoogleAnalytics'
import LenisScroll from '../LenisScroll/LenisScroll'
import StructuredData from '../StructuredData/StructuredData'
import WebVitals from '../WebVitals/WebVitals'
import { I18nProvider } from '../../lib/i18n'
import { getLocaleMessages } from '../../lib/i18n-messages'
import type { Locale } from '../../lib/locale-routing'
import styles from '../../app/layout.module.css'

type SiteRootLayoutProps = {
  children: ReactNode
  locale: Locale
}

export default function SiteRootLayout({ children, locale }: SiteRootLayoutProps) {
  const localeMessages = getLocaleMessages(locale)

  return (
    <html lang={locale} className={`dark ${styles.html}`}>
      <body className={styles.body}>
        <I18nProvider {...localeMessages}>
          <LenisScroll />
          <StructuredData locale={locale} />
          {children}
          <GoogleAnalytics />
          <WebVitals />
        </I18nProvider>
      </body>
    </html>
  )
}
