import Privacy from '@/views/Privacy/Privacy'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/privacy-policy`
  const title = 'Chính sách bảo mật | MebiFarm'
  const description = 'Chính sách bảo mật của MebiFarm. Tìm hiểu cách chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của bạn khi sử dụng dịch vụ.'
  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'chính sách bảo mật',
      'privacy policy',
      'bảo mật thông tin',
      'mebifarm privacy',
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
          alt: 'MebiFarm Privacy Policy',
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
  return <Privacy />
}