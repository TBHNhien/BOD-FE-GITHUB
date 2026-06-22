import type { Metadata } from 'next'
import News from '@/views/News/News'

import { siteConfig } from '@/config/site'

type Props = {
  params: { locale: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/${params.locale}/news`

  const title = 'Truyền Thông'
  const description =
    'Cập nhật tin tức, kiến thức về trứng sạch, nông sản và xu hướng thực phẩm tại MebiFarm. Khám phá thông tin hữu ích cho sức khỏe và cuộc sống hàng ngày.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'tin tức mebifarm',
      'blog mebifarm',
      'tin tức nông nghiệp',
      'dinh dưỡng',
      'media',
      'nutrition',
      'trứng sạch',
      'nông sản sạch',
      'thực phẩm sạch',
      'kiến thức dinh dưỡng',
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
          alt: 'Tin tức MebiFarm',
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
  return <News />
}
