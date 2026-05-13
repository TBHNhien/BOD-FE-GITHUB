import { siteConfig } from '@/config/site'
import NutritionPages from '@/views/Nutrition/Nutrition'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const pageUrl = `${siteConfig.url.base}/privacy-policy`
  const title = 'Dinh Dưỡng'
  const description = 'Dinh dường từ Mebifarm'
  return {
    title,
    description,
  }
}

export default async function Nutrition() {
  return <NutritionPages />
}