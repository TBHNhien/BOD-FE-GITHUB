import type { Metadata } from 'next'

import { siteConfig } from '@/config/site'
import HomePage from '@/views/HomePage'

export const metadata: Metadata = {
  title: { absolute: siteConfig.name },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
}

export default async function Home() {
  return <HomePage />
}
