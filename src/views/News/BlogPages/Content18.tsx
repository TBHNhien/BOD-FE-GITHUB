'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content18 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_19')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 18)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.blog18Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[32px] md:leading-10">
          {t('title')}
        </h1>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={20}
              height={20}
              className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
            />
            <span className="text-xs text-[#737373] md:text-sm">
              {tMonths('m8')} 27, 2025
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconUser}
              alt="role"
              width={20}
              height={20}
              className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
            />
            <span className="text-xs text-[#737373] md:text-sm">Admin</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
        <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:max-h-[196px] md:pl-6">
          <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-[20px] md:leading-7">
            {t('quote_1')}
          </p>
        </div>

        {/* container 1 */}
        <div className="flex flex-col gap-4">
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog18Container1.src}
              alt="Mebi Farm opening ceremony"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
          </div>

          <p className="text-sm leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_1')}
          </p>
        </div>

        <div className="w-full overflow-hidden border-l-2 border-[#EB5E25] p-4 md:px-8">
          <p className="text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
            {t('quote_2')}
          </p>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
          <Image
            src={appImages.blog18Container2}
            alt="Mebi Farm facilities"
            fill
            priority
          />
        </div>
        <div className="flex flex-col gap-2 md:gap-4 md:border-b-4 md:border-[#EB5E25] md:pb-8">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_2')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_3')}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container3}
                alt="Mebi Farm opening event"
                fill
                priority
              />
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container4}
                alt="Mebi Farm ribbon cutting"
                fill
                priority
              />
            </div>
          </div>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container5}
                alt="Mebi Farm poultry farm machinery"
                fill
                priority
              />
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog18Container6}
                alt="Mebi Farm compost system"
                fill
                priority
              />
            </div>
          </div>
        </div>
        <div>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_4')}
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content18
