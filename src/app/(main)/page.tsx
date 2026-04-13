import HomePage from '@/views/HomePage'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = siteConfig.url.base

  const title = 'MebiFarm | Trứng sạch, nông sản chất lượng cho gia đình'
  const description = 'MebiFarm cung cấp trứng sạch, Pinky Egg và các sản phẩm nông sản chất lượng, an toàn, tiện lợi cho bữa ăn gia đình Việt.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'Pinky Egg',
      'trứng sạch',
      'trứng gà',
      'nông sản sạch',
      'thực phẩm sạch',
      'nông nghiệp',
      'mua trứng online',
      'sản phẩm mebifarm',
    ],
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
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
          alt: 'MebiFarm',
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
  return <HomePage />
}