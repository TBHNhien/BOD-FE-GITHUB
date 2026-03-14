'use client'

import AboutHeader from '@/components/layout/aboutHeader'
import Footer from '@/components/layout/footer'
import PageContainer from '@/components/layout/page-container'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <AboutHeader />
      <main className="w-full flex-1">
        <PageContainer>
          {children}
          </PageContainer>
      </main>
      <Footer />
    </div>
  )
}
