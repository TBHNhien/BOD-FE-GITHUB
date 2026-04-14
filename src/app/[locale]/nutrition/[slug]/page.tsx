import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { siteConfig } from '@/config/site'
import ArticleGestureBack from '@/components/ArticleGestureBack/ArticleGestureBack'
import Content1 from '@/views/Nutrition/NutritionPages/Content1'

type PageProps = {
  params: {
    slug: string
  }
}

type RouteItem = {
  component: (props: any) => JSX.Element
  seo: {
    title: string
    description: string
    keywords?: string[]
    image?: string
  }
}

const routeConfig: Record<string, RouteItem> = {
  'test1': {
    component: Content1,
    seo: {
      title: 'VCCI Đồng bằng sông Cửu Long thăm và làm việc tại MebiFarm',
      description:
        'Thông tin về chuyến thăm và làm việc của VCCI Đồng bằng sông Cửu Long tại MebiFarm, cùng định hướng phát triển nông nghiệp bền vững.',
      keywords: ['MebiFarm', 'VCCI', 'đồng bằng sông cửu long', 'tin tức mebifarm', 'nông nghiệp bền vững'],
    },
  },
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const config = routeConfig[params.slug]

  if (!config) {
    return {
      title: 'Dinh dưỡng | MebiFarm',
      description: 'Dinh dưỡng và bài viết mới nhất từ MebiFarm.',
      robots: {
        index: false,
        follow: false,
      },
    }
  }

  const pageUrl = `${siteConfig.url.base}/news/${params.slug}`
  const { title, description, keywords = [], image = siteConfig.ogImage } = config.seo

  return {
    title: `${title} | MebiFarm`,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'dinh dưỡng mebifarm',
      'bài viết mebifarm',
      'trứng sạch',
      'nông sản sạch',
      ...keywords,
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
      title: `${title} | MebiFarm`,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: 'article',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | MebiFarm`,
      description,
      images: [image],
    },
  }
}

export default async function MediaNews({ params }: PageProps) {
  const config = routeConfig[params.slug]

  if (!config) {
    notFound()
  }

  const Component = config.component

  return (
    <ArticleGestureBack>
      <Component />
    </ArticleGestureBack>
  )
}