'use client'

import { ArrowUpRight } from 'lucide-react'
import { useProjectInquiry } from '../ProjectInquiry/ProjectInquiry'
import styles from './CapabilitiesEssay.module.css'

export default function CapabilitiesEssayCta({ label }: { label: string }) {
  const { openInquiry } = useProjectInquiry()

  return (
    <button className={styles.cta} type="button" aria-haspopup="dialog" onClick={openInquiry}>
      <span className={styles.ctaLabel}>{label}</span>
      <span className={styles.ctaDial} aria-hidden="true">
        <ArrowUpRight className={styles.ctaIcon} strokeWidth={1.8} />
      </span>
    </button>
  )
}
