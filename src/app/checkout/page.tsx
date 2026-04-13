import Checkout from '@/views/Checkout/Checkout'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/checkout`

  const title = 'Thanh toán | MebiFarm'
  const description = 'Hoàn tất đơn hàng tại MebiFarm với quy trình thanh toán nhanh chóng, an toàn và thuận tiện.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'checkout',
      'thanh toán',
      'giỏ hàng',
      'đặt hàng',
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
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
          alt: 'Checkout MebiFarm',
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
  return <Checkout />
}