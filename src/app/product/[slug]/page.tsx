import { cache } from 'react'
import type { Metadata } from 'next'
import { getProductDetail } from '@/actions/product'
import ProductDetail from '@/views/ProductDetail/ProductDetail'
import { siteConfig } from '@/config/site'
import { getImageUrl } from '@/lib/helper'
import { Image } from '@/interface/product'

type PageProps = {
  params: {
    slug: string
  }
}

const getProductDetailCached = cache(async (slug: string) => {
  return await getProductDetail(slug)
})

const getProductDetailWithRetry = async (slug: string, retries = 1) => {
  let lastError: unknown

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await getProductDetailCached(slug)
    } catch (error) {
      lastError = error
    }
  }

  throw lastError
}

const formatText = (value?: string | null) => value?.trim() || ''

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slug = params.slug
  const pageUrl = `${siteConfig.url.base}/product/${slug}`

  try {
    const res = await getProductDetailWithRetry(slug)
    const data = res?.data

    const productName = formatText(data?.basicInfo?.name)
    const productDescription = formatText(data?.basicInfo?.shortDescription) || formatText(data?.basicInfo?.description) || (productName ? `Khám phá ${productName} tại MebiFarm. Sản phẩm trứng sạch, nông sản chất lượng, an toàn và phù hợp cho gia đình bạn.` : 'Khám phá sản phẩm chất lượng tại MebiFarm.')

    const defaultImage = data?.basicInfo?.images?.find((img: Image) => img.isDefault) || data?.basicInfo?.images?.[0]
    const productImage = getImageUrl(defaultImage?.desktopUrl) || siteConfig.ogImage

    const title = productName ? `${productName}` : 'Sản phẩm'

    return {
      title,
      description: productDescription,
      keywords: [
        'MebiFarm',
        'Mebi',
        'Pinky Egg',
        'trứng sạch',
        'nông sản sạch',
        'sản phẩm mebifarm',
        'mua hàng mebifarm',
        'product detail',
        productName || slug,
        slug,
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
        description: productDescription,
        url: pageUrl,
        siteName: siteConfig.name,
        type: 'website',
        images: [
          {
            url: productImage,
            width: 1200,
            height: 630,
            alt: productName || 'MebiFarm Product',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description: productDescription,
        images: [productImage],
      },
    }
  } catch {
    return {
      title: 'Sản phẩm',
      description: 'Khám phá sản phẩm chất lượng tại MebiFarm.',
      keywords: [
        'MebiFarm',
        'Mebi',
        'Pinky Egg',
        'trứng sạch',
        'nông sản sạch',
        slug,
      ],
      alternates: {
        canonical: pageUrl,
      },
      robots: {
        index: true,
        follow: true,
      },
      openGraph: {
        title: 'Sản phẩm | MebiFarm',
        description: 'Khám phá sản phẩm chất lượng tại MebiFarm.',
        url: pageUrl,
        siteName: siteConfig.name,
        type: 'website',
        images: [
          {
            url: siteConfig.ogImage,
            width: 1200,
            height: 630,
            alt: 'MebiFarm Product',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Sản phẩm | MebiFarm',
        description: 'Khám phá sản phẩm chất lượng tại MebiFarm.',
        images: [siteConfig.ogImage],
      },
    }
  }
}

export default async function Home({ params }: PageProps) {
  const res = await getProductDetailWithRetry(params.slug)
  const data = res.data

  return <ProductDetail data={data} />
}