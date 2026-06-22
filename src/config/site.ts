import { SiteConfig } from '@/types'
import { env } from '@/env.mjs'

export const siteConfig: SiteConfig = {
<<<<<<< HEAD
  name: 'MEBIPHA',
  author: 'MEBIPHA',
  description: 'MEBIPHA .',
  keywords: ['Next.js', 'React', 'Tailwind CSS', 'Radix UI', 'shadcn/ui'],
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: 'MEBIPHA',
=======
  name: 'MebiFarm',
  author: 'MebiFarm',

  description:
    'MebiFarm cung cấp trứng sạch, Pinky Egg và các sản phẩm nông sản chất lượng, an toàn cho gia đình Việt.',

  keywords: [
    'MebiFarm',
    'Mebi',
    'trứng sạch',
    'Pinky Egg',
    'nông sản sạch',
    'thực phẩm sạch',
    'nông nghiệp',
    'mua trứng online',
  ],

  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: env.NEXT_PUBLIC_APP_URL,
>>>>>>> origin/develop
  },

  ogImage:'https://mebifarm.vn/wp-content/uploads/2025/08/cropped-favicon-192x192.png'
}