'use client'

import AboutHeader from '@/components/layout/aboutHeader'
import Footer from '@/components/layout/footer'
import PageContainer from '@/components/layout/page-container'
import { useAppWebView } from '@/hook/useAppWebView'
import Script from 'next/script'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { isAppWebView } = useAppWebView()
  const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
  return (
    <div className="min-h-screen flex flex-col">
      <Script
        src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`}
        strategy="afterInteractive"
      />
      <AboutHeader />
      <main className="w-full flex-1">
        <PageContainer>
          {children}
          </PageContainer>
      </main>
      {!isAppWebView && <Footer />}
    </div>
  )
}
