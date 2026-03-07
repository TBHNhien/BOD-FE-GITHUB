'use client'

import HeaderNavigationWrapper from '@/components/HeaderNavigationWrapper'
import PageContainer from '@/components/layout/page-container'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen overflow-y-hidden">
      <main className="w-full flex-1">
        <HeaderNavigationWrapper>
          <PageContainer>{children}</PageContainer>
        </HeaderNavigationWrapper>
      </main>
    </div>
  )
}
