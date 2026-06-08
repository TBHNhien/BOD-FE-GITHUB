import Privacy from '@/views/Privacy/Privacy'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import TermsOfService from '@/views/TermsOfService/TermsOfService'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/terms-of-service`
  const title = 'Điều khoản dịch vụ'
  const description = 'Điều khoản dịch vụ của MebiFarm. Tìm hiểu các điều khoản và điều kiện khi sử dụng dịch vụ của chúng tôi.'
  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'điều khoản dịch vụ',
      'terms of service',
      'điều kiện sử dụng',
      'mebifarm terms of service',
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
          alt: 'MebiFarm Terms of Service',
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
  return <TermsOfService />
}