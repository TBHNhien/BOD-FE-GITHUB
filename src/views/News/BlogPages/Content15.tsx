'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content15 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_16')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 15)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.blog15Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div>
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
          {/* container 1 */}
          <div className="w-full border-l-4 border-[#EB5E25] pl-4 md:max-h-[196px] md:pl-6">
            <p className="text-lg font-bold leading-7 text-[#EB5E25] ">
              {t('quote_1')}
            </p>
          </div>

          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
            <div className="flex flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
              <p>{t('p_1')}</p>
              <p>{t('p_2')}</p>
            </div>
            <div>
              <Image
                src={appImages.blog15Container1}
                alt="Mebi Farm container"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
            <p>{t('p_3')}</p>
            <p>{t('p_4')}</p>
            <p>{t('p_5')}</p>
          </div>

          {/* container 3 */}
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog15Container2.src}
              alt="Mebi Farm container"
              width={890}
              height={220}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* container 4 */}
          <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
            {/* cột 1 */}
            <div className="flex flex-col gap-2 text-sm leading-5 text-[#0A0A0A] md:gap-4 md:text-base md:leading-6">
              <p>{t('p_6')}</p>
              <p>{t('p_7')}</p>
              <p>{t('p_8')}</p>
            </div>

            {/* cột 2 */}
            <div className="flex flex-col gap-2 text-sm leading-5 text-[#0A0A0A] md:gap-4 md:text-base md:leading-6">
              <p>{t('p_9')}</p>
              <p>{t('p_10')}</p>
              <p>{t('p_11')}</p>
            </div>
          </div>

          {/* container 5 */}
          <div className="w-full overflow-hidden border-l-2 border-[#EB5E25] p-4 md:px-9 md:py-4 md:pl-8">
            <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-[24px] md:leading-8">
              {t('quote_2')}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 text-sm font-normal leading-5 text-[#0A0A0A] md:gap-4 md:text-base md:leading-6">
            <p>{t('p_12')}</p>
            <p>{t('p_13')}</p>
            <p>{t('p_14')}</p>
          </div>

          {/* container video */}
          <div className="overflow-hidden rounded-[5px]">
            <video
              src={appVideo.tvcVideo}
              autoPlay
              muted
              loop
              controls
              playsInline
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex w-full flex-col gap-2 text-sm font-normal leading-5 text-[#0A0A0A] md:gap-4 md:text-base md:leading-6">
            <h3 className="text-[20px] font-bold leading-7 text-[#0A0A0A] md:text-[24px] md:leading-8">
              {t('section_title')}
            </h3>
            <p>{t('p_15')}</p>
            <p>{t('p_16')}</p>
            <p>{t('p_17')}</p>
            <p>{t('p_18')}</p>
            <p className="italic">{t('source')}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content15
