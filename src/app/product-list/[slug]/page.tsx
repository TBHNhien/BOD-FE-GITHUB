import ProductList from '@/views/ProductList/ProductList'
import { siteConfig } from '@/config/site'
import type { Metadata } from 'next'

type PageProps = {
  params: {
    slug: string
  }
}

const formatSlug = (slug: string) => {
  if (!slug) return 'Product List'

  return decodeURIComponent(slug)
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const slugLabel = formatSlug(params.slug)
  const pageUrl = `${siteConfig.url.base}/product-list/${params.slug}`

  const title = `${slugLabel} | Trứng sạch, nông sản chất lượng từ MebiFarm`
  const description = `Khám phá danh sách sản phẩm ${slugLabel} tại MebiFarm. Chuyên cung cấp trứng sạch, Pinky Egg, thực phẩm nông nghiệp chất lượng, an toàn và tiện lợi cho gia đình bạn.`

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
    `MebiFarm ${params.slug}`,
    slugLabel,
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
          alt: `${slugLabel} - ${siteConfig.name}`,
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

export default async function Home({ params }: PageProps) {
  return <ProductList slug={params.slug} />
}