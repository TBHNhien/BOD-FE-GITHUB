import { siteConfig } from '@/config/site'
import TrackingOrder from '@/views/TrackingOrder/TrackingOrder'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/privacy-policy`
  const title = 'Tra cứu đơn hàng'
  const description = 'Tra cứu đơn hàng của bạn tại Mebifarm'
  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'order',
      'tracking',
      'tracking-order',
      'mebifarm order',
    ],
    alternates: {
      canonical: pageUrl,
    },

    robots: {
      index: false, 
      follow: true,
    },

    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: 'website',
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: 'MebiFarm Tracking Order',
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [siteConfig.ogImage],
    },
  }
}

export default async function Home() {
  return <TrackingOrder />
}