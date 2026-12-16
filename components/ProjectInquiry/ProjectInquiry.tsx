'use client'

import dynamic from 'next/dynamic'
import { createContext, type ReactNode, useContext, useState } from 'react'

const DeferredProjectInquiryModal = dynamic(() => import('./ProjectInquiryModal'), { ssr: false })

type ProjectInquiryContextValue = {
  openInquiry: () => void
}

const ProjectInquiryContext = createContext<ProjectInquiryContextValue | null>(null)

export function ProjectInquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <ProjectInquiryContext.Provider value={{ openInquiry: () => setIsOpen(true) }}>
      {children}
      {isOpen ? <DeferredProjectInquiryModal open onClose={() => setIsOpen(false)} /> : null}
    </ProjectInquiryContext.Provider>
  )
}

export function useProjectInquiry() {
  const context = useContext(ProjectInquiryContext)
  if (!context) throw new Error('useProjectInquiry must be used inside ProjectInquiryProvider')
  return context
}
