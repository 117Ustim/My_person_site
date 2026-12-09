'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useI18n } from '../../lib/i18n'
import GlobePoster from './GlobePoster'

const EarthGlobe = dynamic(() => import('./EarthGlobe'), {
  ssr: false,
  loading: () => <GlobeFallback />,
})

function GlobeFallback() {
  const { t } = useI18n()

  return <GlobePoster label={t('globe.label')} />
}

export default function DeferredEarthGlobe() {
  const { t } = useI18n()
  const [shouldLoadGlobe, setShouldLoadGlobe] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    setShouldLoadGlobe(true)
  }, [])

  return shouldLoadGlobe ? <EarthGlobe /> : <GlobePoster label={t('globe.label')} />
}
