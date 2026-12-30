'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

export function FooterContactColumn({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  if (pathname === '/about') {
    return null
  }
  return <>{children}</>
}
