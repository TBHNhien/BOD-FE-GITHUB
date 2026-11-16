import { SiteConfig } from '@/types'

import { env } from '@/env.mjs'

export const siteConfig: SiteConfig = {
  name: 'Mebisoft',
  author: 'Mebisoft',
  description: 'Mebisoft',
  keywords: ['Mebisoft', 'Next.js', 'React', 'Tailwind CSS', 'Radix UI', 'shadcn/ui'],
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: env.NEXT_PUBLIC_APP_URL,
  },
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og.jpg`,
}
