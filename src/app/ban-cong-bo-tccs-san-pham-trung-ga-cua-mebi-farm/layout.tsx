'use client'
import { useSearchParams } from 'next/navigation'
import AboutHeader from '@/components/layout/aboutHeader'
import Footer from '@/components/layout/footer'
import PageContainer from '@/components/layout/page-container'
import { usePreventInspect } from '@/hook/usePreventInspect'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const searchParams = useSearchParams()

  const fromApp = searchParams.get('from_app') === '1'
  const platform = searchParams.get('platform')

  const isAppWebView = fromApp && (platform === 'android' || platform === 'ios')
  usePreventInspect()
  return (
    <div className="min-h-screen flex flex-col">
      {!isAppWebView && <AboutHeader />}
      <main className="w-full flex-1">
        <PageContainer>{children}</PageContainer>
      </main>

      {!isAppWebView && <Footer />}
    </div>
  )
}