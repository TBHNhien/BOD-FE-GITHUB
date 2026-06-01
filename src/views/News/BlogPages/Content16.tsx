'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content16 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_17')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 16)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog16.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 lg:gap-6 lg:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] lg:text-[32px] lg:leading-10">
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

      <div className="flex flex-col gap-4 p-4 text-justify shadow-sm lg:gap-8 lg:p-8">
        <div className="w-full border-l-4 border-[#EB5E25] pl-4 md:pl-6">
          <p className="text-lg font-bold leading-7 text-[#EB5E25] lg:text-[20px] lg:leading-8">
            {t('quote_1')}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-4">
          <div className="flex flex-1 flex-col gap-2 text-center md:gap-4">
            <Image src={appImages.image6Blog16} alt="DAT solar project" />
            <p className="text-xs font-normal leading-4 md:text-sm md:leading-5">
              {t('caption_1')}
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 lg:text-base lg:leading-6">
              {t('p_1')}
            </p>
            <p className="text-sm leading-5 lg:text-base lg:leading-6">
              {t('p_2')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Image src={appImages.image1Blog16} alt="DAT Solar 1" />
          <Image src={appImages.image2Blog16} alt="DAT Solar 2" />
          <Image src={appImages.image3Blog16} alt="DAT Solar 3" />
          <Image src={appImages.image4Blog16} alt="DAT Solar 4" />
        </div>

        <div className="flex flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
          <p>{t('p_3')}</p>
          <p>{t('p_4')}</p>
        </div>

        <div className="border-l-2 border-[#EB5E25] p-4 text-base font-bold leading-6 text-[#EB5E25] md:px-8 md:text-2xl md:leading-8">
          <p>{t('quote_2')}</p>
        </div>

        <div>
          <Image src={appImages.image5Blog16} alt="DAT Solar 5" />
        </div>
        <div className="gap4 flex flex-col gap-2 md:gap-4">
          <p className="text-sm leading-5 lg:text-base lg:leading-6">
            {t('p_5')}
          </p>
          <p className="text-sm leading-5 lg:text-base lg:leading-6">
            {t('p_6')}
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content16
