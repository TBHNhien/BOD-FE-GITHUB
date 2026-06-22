import About from '@/views/About/About'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/about`

  const title = 'Giới thiệu MebiFarm | Nông trại trứng sạch và nông sản chất lượng'
  const description = 'Tìm hiểu về MebiFarm - nông trại cung cấp trứng sạch, Pinky Egg và các sản phẩm nông sản chất lượng, an toàn cho sức khỏe gia đình Việt.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'giới thiệu mebifarm',
      'về chúng tôi',
      'nông trại mebifarm',
      'trứng sạch',
      'pinky egg',
      'nông sản sạch',
      'thực phẩm sạch',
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
          alt: 'Giới thiệu MebiFarm',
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
  return <About />
}