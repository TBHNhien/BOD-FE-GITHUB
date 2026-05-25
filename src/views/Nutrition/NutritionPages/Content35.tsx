'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content35 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_35')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 35)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.image1Blog31.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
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
                {tMonths('m1')} 28, 2026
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
          </div>

          {/* Section 1 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>

            <p className="text-sm md:text-base">
              {t('p_3')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
          </div>

          <Image
            src={appImages.nutri1Container35.src}
            alt={t('title')}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 2 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
          </div>

          <Image
            src={appImages.nutri2Container35.src}
            alt={t('title')}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 3 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
          </div>

          <Image
            src={appImages.nutri3Container35.src}
            alt={t('title')}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 4 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_9')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>
          </div>

          <Image
            src={appImages.nutri4Container35.src}
            alt={t('title')}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 5 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_11')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>
          </div>

          <Image
            src={appImages.nutri5Container35.src}
            alt={t('title')}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 6 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_6')}
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_13')}
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
          </div>

          <Image
            src={appImages.nutri6Container35.src}
            alt={t('title')}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Tips */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_7')}
            </h2>

            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6 space-y-2">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_15')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content35