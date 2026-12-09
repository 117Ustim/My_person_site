'use client'

import Image from 'next/image'
import styles from './EarthGlobe.module.css'

export function GlobePosterImage() {
  return (
    <Image
      src="/assets/globe-poster.webp"
      alt=""
      fill
      sizes="(max-width: 820px) 44vw, min(44vw, 640px)"
      loading="eager"
      unoptimized
      className={styles.poster}
      aria-hidden="true"
    />
  )
}

export default function GlobePoster({ label }: { label: string }) {
  return (
    <div className={styles.globe} role="img" aria-label={label}>
      <GlobePosterImage />
    </div>
  )
}
