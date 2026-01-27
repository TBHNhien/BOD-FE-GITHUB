import { SiteConfig } from '@/types'

import { env } from '@/env.mjs'

export const siteConfig: SiteConfig = {
  name: 'TRIPMEGO',
  author: 'TRIPMEGO',
  description: 'TRIPMEGO .',
  keywords: ['Next.js', 'React', 'Tailwind CSS', 'Radix UI', 'shadcn/ui'],
  url: {
    base: env.NEXT_PUBLIC_APP_URL,
    author: 'TRIPMEGO',
  },
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og.jpg`,
}
