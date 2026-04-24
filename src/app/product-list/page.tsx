import ProductList from '@/views/ProductList/ProductList'
import { siteConfig } from '@/config/site'
import type { Metadata } from 'next'

type PageProps = {
  searchParams?: {
    category?: string
    kw?: string
  }
}

const formatCategoryLabel = (categoryParam?: string) => {
  if (!categoryParam?.trim()) return 'Danh sách sản phẩm'

  const labels = categoryParam
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) =>
      decodeURIComponent(value)
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase())
    )

  if (labels.length === 0) return 'Danh sách sản phẩm'
  return labels.join(', ')
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const categoryParam = searchParams?.category
  const keywordParam = searchParams?.kw
  const categoryLabel = formatCategoryLabel(categoryParam)
  const keywordLabel = keywordParam?.trim() ? decodeURIComponent(keywordParam) : undefined
  const metadataLabel = keywordLabel ? `${keywordLabel}` : categoryLabel
  const query = new URLSearchParams()
  if (categoryParam) query.set('category', categoryParam)
  if (keywordParam) query.set('kw', keywordParam)
  const pageUrl = query.toString()
    ? `${siteConfig.url.base}/product-list?${query.toString()}`
    : `${siteConfig.url.base}/product-list`

  // const title = `${metadataLabel} | Trứng sạch, nông sản chất lượng từ MebiFarm`
  const title = `Danh sách sản phẩm | Trứng sạch, nông sản chất lượng từ MebiFarm`
  const description = `Khám phá danh sách sản phẩm ${metadataLabel} tại MebiFarm. Chuyên cung cấp trứng sạch, Pinky Egg, thực phẩm nông nghiệp chất lượng, an toàn và tiện lợi cho gia đình bạn.`

  const keywords = [
    'MebiFarm',
    'Mebi',
    'Pinky Egg',
    'trứng sạch',
    'trứng gà',
    'nông nghiệp',
    'nông sản sạch',
    'thực phẩm sạch',
    'mua trứng online',
    'sản phẩm nông nghiệp',
    'mebifarm product list',
    `MebiFarm ${categoryParam ?? 'tat-ca'}`,
    keywordLabel ?? '',
    categoryLabel,
  ]

  return {
    title,
    description,
    keywords,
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
          alt: `${metadataLabel} - ${siteConfig.name}`,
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

export default async function Home({ searchParams }: PageProps) {
  return <ProductList categoryParam={searchParams?.category} keywordParam={searchParams?.kw} />
}