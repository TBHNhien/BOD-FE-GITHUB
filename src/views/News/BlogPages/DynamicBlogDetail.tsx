'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { getBlogBySlug, getBlogs } from '@/actions/blog'
import { appImages } from '@/constants/appInfo'
import { UnifiedBlogItem } from '@/interface/blog'
import { getUnifiedBlogsNutrition } from '@/views/Nutrition/data'
import { useLocale, useTranslations } from 'next-intl'

import { getBlogImageUrl, getRandomBlogs } from '@/lib/helper'
import { Skeleton } from '@/components/ui/skeleton'
import NewsContainer from '@/components/news/NewsContainer'

import { getUnifiedBlogs as getUnifiedBlogsNews } from '../data'

interface DynamicBlogDetailProps {
  slug: string
  blogType?: 'News' | 'Nutrition'
  initialData?: any
}

const BlogDetailSkeleton = () => (
  <div className="w-full lg:w-[640px]">
    <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
      <Skeleton className="h-8 w-3/4 md:h-10" />
      <div className="flex gap-4">
        <Skeleton className="h-4 w-24 md:w-32" />
        <Skeleton className="h-4 w-16 md:w-24" />
      </div>
    </div>

    <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[95%]" />
        <Skeleton className="h-4 w-[90%]" />
        <Skeleton className="h-4 w-[85%]" />
      </div>
      <div className="space-y-3 pt-4">
        <Skeleton className="mb-4 h-6 w-[40%] md:w-[30%]" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[98%]" />
        <Skeleton className="h-4 w-[92%]" />
        <Skeleton className="h-4 w-[75%]" />
      </div>
      <div className="space-y-3 pt-4">
        <Skeleton className="mb-4 h-6 w-[50%] md:w-[35%]" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[96%]" />
        <Skeleton className="h-4 w-[88%]" />
      </div>
    </div>
  </div>
)

const DynamicBlogDetail = ({
  slug,
  blogType = 'News',
  initialData,
}: DynamicBlogDetailProps) => {
  const locale = useLocale()
  const isVi = locale === 'vi'
  const tMonths = useTranslations('months')

  const [apiData, setApiData] = useState<any>(null)
  const [blogDetail, setBlogDetail] = useState<any>(initialData)
  const [isLoading, setIsLoading] = useState(!initialData)

  const [suggestedBlogs, setSuggestedBlogs] = useState<UnifiedBlogItem[]>([])

  useEffect(() => {
    const fetchBlogDetailAndSuggestions = async () => {
      if (!slug) return
      const needsDetailFetch = !initialData || initialData.slug !== slug
      if (needsDetailFetch) {
        setIsLoading(true)
      }
      try {
        const [detailRes, blogsRes] = await Promise.all([
          needsDetailFetch ? getBlogBySlug(slug) : Promise.resolve(initialData),
          getBlogs({
            BlogStatus: 'Published',
            BlogType: blogType,
            IsActive: true,
          }),
        ])
        setBlogDetail(detailRes)
        setApiData(blogsRes)
      } catch (err) {
        console.error(err)
      } finally {
        setIsLoading(false)
      }
    }
    fetchBlogDetailAndSuggestions()
  }, [slug, blogType, initialData])

  useEffect(() => {
    const unified =
      blogType === 'Nutrition'
        ? getUnifiedBlogsNutrition(apiData?.items || [], locale)
        : getUnifiedBlogsNews(apiData?.items || [], locale)
    const currentId = blogDetail?.id || 0
    const randomData = getRandomBlogs(unified, currentId) as UnifiedBlogItem[]
    setSuggestedBlogs(randomData)
  }, [apiData, locale, blogDetail, blogType])

  if (isLoading) {
    return (
      <NewsContainer
        bannerImage={appImages.logoMebiFarm.src}
        bannerTitle=""
        bannerTime=""
        bannerRole=""
        data={suggestedBlogs}
      >
        <BlogDetailSkeleton />
      </NewsContainer>
    )
  }

  const blog = blogDetail

  if (!blog) {
    return (
      <div className="flex h-[300px] w-full items-center justify-center text-[#737373]">
        Không tìm thấy bài viết.
      </div>
    )
  }

  const title = isVi ? blog.name : blog.nameEn || blog.name
  const content = isVi ? blog.content : blog.contentEn || blog.content
  const author = blog.createdByName || 'Admin'

  const displayDate = blog.publishTime
    ? (() => {
        const d = new Date(blog.publishTime)
        const day = d.getDate()
        const monthKey = `m${d.getMonth() + 1}`
        const year = d.getFullYear()
        const monthName = tMonths(monthKey)
        if (locale === 'vi') {
          return `${day} ${monthName}, ${year}`
        } else {
          return `${monthName} ${day}, ${year}`
        }
      })()
    : ''

  const bannerImageUrl = getBlogImageUrl(
    blog.blogUrl,
    appImages.logoMebiFarm.src
  )

  return (
    <NewsContainer
      bannerImage={bannerImageUrl}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            {title}
          </h1>

          <div className="flex items-center gap-2 md:gap-4">
            {displayDate && (
              <div className="flex items-center gap-1">
                <Image
                  src={appImages.iconCalendarDays}
                  alt="time"
                  width={20}
                  height={20}
                  className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
                />
                <span
                  className="text-xs text-[#737373] md:text-sm"
                  suppressHydrationWarning
                >
                  {displayDate}
                </span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">
                {author}
              </span>
            </div>
          </div>
        </div>

        <div
          className="[&_li::marker]:font-inherit p-4 text-justify text-sm leading-[1.7] text-[#0f172a] md:p-8 md:text-base
                     md:leading-[1.7]
                     [&>*:first-child]:mt-0
                     [&>*:last-child]:mb-0 [&_.table]:my-6 [&_.table]:w-full [&_.table]:!max-w-full [&_.table]:overflow-x-auto [&_.table]:rounded-xl [&_.table]:border [&_.table]:border-[#e5e5e5] [&_.table]:shadow-sm [&_blockquote]:mb-[14px]
                     [&_blockquote]:ml-0 [&_blockquote]:mr-0 [&_blockquote]:mt-[14px] [&_blockquote]:rounded-[4px] [&_blockquote]:border-l-[4px] [&_blockquote]:border-l-[#eb5e25] [&_blockquote]:bg-[#fff8f5] [&_blockquote]:px-[14px] [&_blockquote]:py-[10px] [&_blockquote]:italic
                     [&_blockquote]:text-[#374151] [&_figure]:!mx-auto [&_h2]:mb-[12px] [&_h2]:ml-0 [&_h2]:mr-0
                     [&_h2]:mt-0 [&_h2]:text-[18px] [&_h2]:font-bold [&_h2]:leading-[1.35] [&_h2]:text-[#0f172a] md:[&_h2]:text-2xl md:[&_h2]:leading-8
                     [&_h2_strong]:font-bold [&_h3]:mb-[8px] [&_h3]:ml-0 [&_h3]:mr-0 [&_h3]:mt-[18px] [&_h3]:text-[16px] [&_h3]:font-bold [&_h3]:leading-[1.4] [&_h3]:text-[#0f172a] md:[&_h3]:text-xl md:[&_h3]:leading-7 [&_h3_strong]:font-bold [&_img]:!mx-auto [&_img]:!my-4 [&_img]:block
                     [&_img]:h-auto [&_img]:!w-full [&_img]:max-w-[576px]
                     [&_img]:overflow-hidden [&_img]:rounded-lg [&_li::marker]:text-[1em]
                     [&_li::marker]:text-current [&_li]:mx-0 [&_li]:pl-[2px] [&_li_p]:m-0 [&_ol]:mb-[8px] [&_ol]:ml-0 [&_ol]:mr-0 [&_ol]:mt-0 [&_ol]:list-outside [&_ol]:list-decimal [&_ol]:pl-[22px] [&_p]:mb-[10px]
                     [&_p]:ml-0 [&_p]:mr-0
                     [&_p]:mt-0 [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-sm [&_table]:leading-normal [&_td]:!border-b [&_td]:!border-[#f1f1f1]
                     [&_td]:!p-3.5 [&_td]:text-[#334155] [&_th]:!border-b [&_th]:!border-[#e5e5e5] [&_th]:!p-3.5
                     [&_th]:font-bold [&_th]:text-[#1e293b]
                     [&_thead]:bg-[#FAF8F6] [&_thead]:text-[#0f172a] [&_tr:hover]:bg-[#FAF8F6]/80 [&_tr:nth-child(even)]:bg-[#FAF8F6]/40 [&_ul]:mb-[12px]
                     [&_ul]:ml-0 [&_ul]:mr-0 [&_ul]:mt-0 [&_ul]:list-outside
                     [&_ul]:list-disc [&_ul]:pl-[22px]"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </NewsContainer>
  )
}

export default DynamicBlogDetail
