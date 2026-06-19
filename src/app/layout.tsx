import { siteConfig } from '@/config/site'
import { LoadingProvider } from '@/context/LoadingContext'
import { cn } from '@/lib/utils'
import '@/styles/globals.css'
import '@cyntler/react-doc-viewer/dist/index.css'
import type { Metadata, Viewport } from 'next'
import { CookiesProvider } from 'next-client-cookies/server'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import dynamic from 'next/dynamic'
import NextTopLoader from 'nextjs-toploader'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Providers from './providers'
import { Suspense } from 'react'

const CookieScript = dynamic(() => import('@/components/cookieConsent/CookieScript'), { ssr: false })

import IOSInputZoom from '@/components/common/IOSInputZoom'
import CookieConsent from '@/components/cookieConsent/CookieConsent'
import { default as _document, default as DocumentScripts } from '@/components/document/document'
import AnalyticsProvider from '@/components/provider/AnalyticsProvider'
import GoogleAnalytics from '@/components/provider/GoogleAnalytics'
import GlobalPopup from '@/components/modal/GlobalPopup'
import { ToastProvider } from '@/components/toast/ToastProvider'
import AuthManager from '@/redux/auth/authManager'
import AppWatcher from '@/redux/auth/authWatcher'
import FirebaseProvider from '@/components/provider/FirebaseProvider'


interface RootLayoutProps {
  children: React.ReactNode
  params: { locale: string }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url.base),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [
    {
      name: siteConfig.author,
      url: siteConfig.url.author,
    },
  ],
  creator: siteConfig.author,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url.base,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@_rdev7',
  },
  icons: {
    icon: "/favicon.ico",
  },
}
export default async function RootLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  const messages = await getMessages({ locale })
  const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

  return (
    <html lang={locale} suppressHydrationWarning>
      <head />
      <body
        className={cn(`min-h-screen bg-background font-poppins antialiased`)}
      >
        <DocumentScripts />
        <GoogleAnalytics />
        <ToastContainer />
        <IOSInputZoom />
        <NextIntlClientProvider messages={messages} locale={locale} key={locale}>
          <LoadingProvider>
            <NextTopLoader color="#EB5E25" height={2} />
            <Providers>
              <CookiesProvider>
                {/* <AppWatcher /> */}
                <FirebaseProvider />
                <AnalyticsProvider />
                <AppWatcher />
                <AuthManager />
                <ToastProvider />
                <CookieScript />
                <CookieConsent />
                <Suspense fallback={null}>
                  <GlobalPopup />
                </Suspense>
                {children}
              </CookiesProvider>
            </Providers>
          </LoadingProvider>
        </NextIntlClientProvider>
        <_document />
      </body>
    </html>
  )
}
