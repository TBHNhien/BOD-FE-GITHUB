import Contact from '@/views/Contact/Contact'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/contact`

  const title = 'Liên hệ | MebiFarm'
  const description = 'Liên hệ với MebiFarm để được hỗ trợ về sản phẩm, đơn hàng, hợp tác và các thông tin liên quan đến trứng sạch, nông sản và dịch vụ của chúng tôi.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'liên hệ mebifarm',
      'contact mebifarm',
      'trứng sạch',
      'nông sản sạch',
      'hỗ trợ khách hàng',
      'thông tin liên hệ',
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
          alt: 'Liên hệ MebiFarm',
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
  return <Contact />
}