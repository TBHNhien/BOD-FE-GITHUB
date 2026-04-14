import Privacy from '@/views/Privacy/Privacy'
import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/privacy-policy`
  const title = 'Dinh Dưỡng | MebiFarm'
  const description = 'Dinh dường từ Mebifarm'
  return {
    title,
    description,
  }
}

export default async function Nutrition() {
  return <Privacy />
}