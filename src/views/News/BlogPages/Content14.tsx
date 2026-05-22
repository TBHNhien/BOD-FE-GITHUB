'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content14 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_15')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 14)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog14.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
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

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="w-full border-l-4 border-[#EB5E25] pl-6">
            <p className="text-lg font-bold leading-7 text-[#EB5E25]">
              {t('quote_1')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p>{t('p_1')}</p>
            <p>{t('p_2')}</p>
            <p>{t('p_3')}</p>
          </div>

          <div className="aspect-video overflow-hidden md:w-full">
            <iframe
              className="h-full w-full rounded-lg"
              src="https://www.youtube.com/embed/ypR3F5Mwj_Y?si=tiA8d05sl8AMG1xG"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          <div className="border-y-2 border-[#EB5E25] p-[30px] text-center text-lg font-bold leading-7 text-[#EB5E25] md:px-9 md:py-10 md:text-[30px] md:leading-9">
            <p>{t('quote_2')}</p>
          </div>

          <div className="flex flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-7">
            <p>{t('p_4')}</p>
            <p>{t('p_5')}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content14
