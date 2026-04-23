import { siteConfig } from '@/config/site'
import ProductAnnouncement from '@/views/ProductAnnouncement/ProductAnnouncement'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/privacy-policy`
  const title = 'Bản công bố sản phẩm | MebiFarm'
  const description = 'Bản công bố sản phẩm của MebiFarm.'
  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Bản công bố sản phẩm',
      'cong-bo-san-pham',
      'sản phẩm Mebifarm',
    ],
    alternates: {
      canonical: pageUrl,
    },

    robots: {
      index: false, 
      follow: true,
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
          alt: 'MebiFarm Product Announcement',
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
  return <ProductAnnouncement />
}