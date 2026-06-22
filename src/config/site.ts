import { SiteConfig } from '@/types'

import { env } from '@/env.mjs'

export const siteConfig: SiteConfig = {
  name: 'MEBIPHA',
  author: 'MEBIPHA',
  description: 'MEBIPHA .',
  keywords: ['Next.js', 'React', 'Tailwind CSS', 'Radix UI', 'shadcn/ui'],
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: 'MEBIPHA',
  },
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og.jpg`,
}
