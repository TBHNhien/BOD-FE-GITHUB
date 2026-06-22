import Affiliate from '@/views/LandingPageAffiliate/Affiliate'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/affiliate-program`

  const title = 'Chương trình tiếp thị liên kết | MebiFarm'
  const description = 'Tham gia chương trình tiếp thị liên kết của MebiFarm để giới thiệu sản phẩm trứng sạch, nông sản chất lượng và nhận hoa hồng hấp dẫn cùng nhiều cơ hội hợp tác lâu dài.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'affiliate',
      'affiliate marketing',
      'tiếp thị liên kết',
      'chương trình tiếp thị liên kết',
      'cộng tác viên mebifarm',
      'đối tác mebifarm',
      'kiếm tiền online',
      'hoa hồng bán hàng',
      'trứng sạch',
      'nông sản sạch',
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
          alt: 'Chương trình tiếp thị liên kết MebiFarm',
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

export default function AffiliatePage() {
  return <Affiliate />
}