'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content66 = () => {
  const t = useTranslations('blogs_nutrition.blog_66')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 66)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container65.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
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
                {tMonths('m10')} 16, 2025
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_1')}</p>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_2')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_3')}</p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">{t('h3_1')}</h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_5')}</p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_4')}</li>
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_3')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_7')}</p>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_8')}</p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container65}
                alt="Bổ sung DHA, Choline từ trứng cho bé yêu phát triển trí não - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_4')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_9')}</p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_10')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_5')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_11')}</p>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_12')}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content66