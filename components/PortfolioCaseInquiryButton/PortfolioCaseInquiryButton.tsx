'use client'

import type { ReactNode } from 'react'
import { useProjectInquiry } from '../ProjectInquiry/ProjectInquiry'

type PortfolioCaseInquiryButtonProps = {
  children: ReactNode
  className: string
}

export default function PortfolioCaseInquiryButton({ children, className }: PortfolioCaseInquiryButtonProps) {
  const { openInquiry } = useProjectInquiry()

  return (
    <button className={className} type="button" aria-haspopup="dialog" onClick={openInquiry}>
      {children}
    </button>
  )
}
