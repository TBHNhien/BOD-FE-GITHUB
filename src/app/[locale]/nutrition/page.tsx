import { siteConfig } from '@/config/site'
import NutritionPages from '@/views/Nutrition/Nutrition'
import type { Metadata } from 'next'

type Props = {
  params: { locale: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/${params.locale}/nutrition`

  const title = 'Dinh Dưỡng'
  const description = 'Cập nhật các kiến thức dinh dưỡng bổ ích, chế độ ăn uống khoa học và thông tin sức khỏe từ MebiFarm.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'dinh dưỡng mebifarm',
      'kiến thức dinh dưỡng',
      'sức khỏe',
      'chế độ ăn uống',
      'trứng sạch',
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
          alt: 'Dinh dưỡng MebiFarm',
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

export default async function Nutrition() {
  return <NutritionPages />
}