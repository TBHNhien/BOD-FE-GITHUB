'use client'

// Mark as a Client Component
import { usePathname } from 'next/navigation'

import { isExportPage } from '@/lib/utils'
import Footer from '@/components/layout/footer'
import Header from '@/components/layout/header'

export default function HeaderNavigationWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const shouldHide = isExportPage(pathname)

  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}
