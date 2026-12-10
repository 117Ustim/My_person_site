'use client'

import { getImageProps } from 'next/image'
import { useEffect, useRef, useState, type RefObject } from 'react'
import type { PortfolioImageSection } from '../../lib/page-data'
import baseStyles from './PortfolioCarousel.module.css'
import navigationStyles from './PortfolioCarouselNavigation.module.css'

const styles = { ...baseStyles, ...navigationStyles }

type LazyPortfolioImageProps = {
  section: PortfolioImageSection
  alt: string
  sizes: string
  rootRef: RefObject<HTMLDivElement | null>
}

export function LazyPortfolioImage({ section, alt, sizes, rootRef }: LazyPortfolioImageProps) {
  const slotRef = useRef<HTMLDivElement>(null)
  const [isReady, setIsReady] = useState(false)
  const fallbackSrc = section.src.replace(/\.webp$/i, '.jpg')

  useEffect(() => {
    const slot = slotRef.current

    if (!slot || typeof IntersectionObserver === 'undefined') {
      setIsReady(true)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setIsReady(true)
          observer.disconnect()
        }
      },
      { root: rootRef.current, rootMargin: '600px 0px' },
    )

    observer.observe(slot)

    return () => observer.disconnect()
  }, [rootRef])

  return (
    <div
      ref={slotRef}
      className={styles.scrollableImageSlot}
      style={{ aspectRatio: `${section.width} / ${section.height}` }}
    >
      {isReady ? (
        <picture className={styles.scrollableImagePicture}>
          <source media="(min-width: 761px)" type="image/webp" srcSet={section.src} sizes={sizes} />
          <img
            className={styles.scrollableImage}
            src={fallbackSrc}
            alt={alt}
            width={section.width}
            height={section.height}
            loading="eager"
            decoding="async"
          />
        </picture>
      ) : (
        <span className={styles.scrollableImagePlaceholder} aria-hidden="true" />
      )}
    </div>
  )
}

type ResponsivePreviewImageProps = {
  desktopSrc: string
  mobileSrc?: string
  className: string
  sizes: string
}

export function ResponsivePreviewImage({ desktopSrc, mobileSrc, className, sizes }: ResponsivePreviewImageProps) {
  const desktopImage = getImageProps({
    src: desktopSrc,
    alt: '',
    width: 800,
    height: 540,
    unoptimized: true,
    loading: 'lazy',
    quality: 60,
    sizes,
  })
  return (
    <picture className={styles.previewPicture}>
      {mobileSrc ? <source media="(max-width: 760px)" srcSet={mobileSrc} sizes="34vw" /> : null}
      <img {...desktopImage.props} className={className} />
    </picture>
  )
}
