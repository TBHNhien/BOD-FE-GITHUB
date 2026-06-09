import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import FrequentlyAskedQuestions from '@/views/FrequentlyAskedQuestions/FrequentlyAskedQuestions'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/faq`

  const title = 'Câu hỏi thường gặp'
  const description =
    'Tổng hợp các câu hỏi thường gặp về MebiFarm, sản phẩm trứng sạch, nông sản sạch, đơn hàng, thanh toán, giao hàng, đổi trả và hỗ trợ khách hàng.'

  return {
    title,
    description,
    keywords: [
      'MebiFarm',
      'Mebi',
      'câu hỏi thường gặp',
      'faq mebifarm',
      'hỏi đáp mebifarm',
      'trứng sạch',
      'nông sản sạch',
      'đơn hàng mebifarm',
      'giao hàng mebifarm',
      'thanh toán mebifarm',
      'đổi trả sản phẩm',
      'hỗ trợ khách hàng',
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
          alt: 'Câu hỏi thường gặp MebiFarm',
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

export default async function FAQPage() {
  return <FrequentlyAskedQuestions />
}