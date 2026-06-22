import { cache } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getBlogBySlug } from '@/actions/blog'
import DynamicBlogDetail from '@/views/News/BlogPages/DynamicBlogDetail'

import { siteConfig } from '@/config/site'
import { getBlogImageUrl } from '@/lib/helper'
import ArticleGestureBack from '@/components/ArticleGestureBack/ArticleGestureBack'

type PageProps = {
  params: {
    locale: string
    slug: string
  }
}

const getBlogBySlugCached = cache(async (slug: string) => {
  return await getBlogBySlug(slug)
})

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  try {
    const res = await getBlogBySlugCached(params.slug)
    if (res) {
      const title = res.seo?.metaTitle
      const description = res.seo?.metaDescription
      const image = getBlogImageUrl(res.blogUrl, siteConfig.ogImage)
      const keywords = res.seo?.metaKeywords || []

      const pageUrl = `${siteConfig.url.base}/${params.locale}/nutrition/${params.slug}`
      const isIndexed = res.seo?.isIndexed !== false

      return {
        title,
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
          index: isIndexed,
          follow: true,
          googleBot: {
            index: isIndexed,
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
  } catch (err) {
    console.error(err)
  }

  return {
    title: 'Dinh dưỡng',
    description: 'Dinh dưỡng và bài viết mới nhất từ MebiFarm.',
    robots: {
      index: false,
      follow: false,
    },
  }
}

export default async function NutritionDetail({ params }: PageProps) {
  let blogDetail = null
  try {
    blogDetail = await getBlogBySlugCached(params.slug)
  } catch (err) {
    console.error(err)
  }

  if (!blogDetail) {
    notFound()
  }

  return (
    <ArticleGestureBack>
      <DynamicBlogDetail
        initialData={blogDetail}
        slug={params.slug}
        blogType="Nutrition"
      />
    </ArticleGestureBack>
  )
}
