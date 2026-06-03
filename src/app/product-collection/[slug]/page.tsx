import { getProductList } from '@/actions/product'
import { getPromotionsDetail } from '@/actions/promotion'
import { siteConfig } from '@/config/site'
import ProductCollection from '@/views/ProductCollection'
import type { Metadata } from 'next'

type PageProps = {
  params: {
    slug: string
  }
}
const DEFAULT_KEYWORDS = [
  'MebiFarm',
  'Mebi',
  'Pinky Egg',
  'trứng sạch',
  'nông sản sạch',
  'collection mebifarm',
  'khuyến mãi mebifarm',
]

const formatSlug = (slug?: string) => {
  if (!slug) return 'Collection'

  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

const buildCollectionMetadata = ({
  slug,
  name,
  description,
  image,
}: {
  slug: string
  name?: string
  description?: string
  image?: string
}): Metadata => {
  const collectionName = name || formatSlug(slug)
  const title = `${collectionName} | Collection MebiFarm`
  const metaDescription =
    description ||
    `Khám phá bộ sưu tập ${collectionName} tại MebiFarm với các sản phẩm trứng sạch, nông sản chất lượng và ưu đãi hấp dẫn.`
  const pageUrl = `${siteConfig.url.base}/collection/${slug}`
  const ogImage = image || siteConfig.ogImage

  return {
    title,
    description: metaDescription,
    keywords: [...DEFAULT_KEYWORDS, collectionName, slug],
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
      description: metaDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: collectionName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metaDescription,
      images: [ogImage],
    },
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const res = await getPromotionsDetail(params.slug)
    const data = res?.data

    return buildCollectionMetadata({
      slug: params.slug,
      name: data?.name,
      description: data?.description,
      image: data?.image,
    })
  } catch {
    return buildCollectionMetadata({
      slug: params.slug,
    })
  }
}

export default async function ProductCollectionPage({ params }: PageProps) {
  const [promotionRes, productListRes] = await Promise.all([
    getPromotionsDetail(params.slug),
    getProductList(1, 10, undefined, params.slug),
  ])

  return (
    <ProductCollection
      data={promotionRes?.data}
      productList={productListRes?.data?.items || []}
    />
  )
}