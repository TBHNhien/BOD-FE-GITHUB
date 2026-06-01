'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content23 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_23')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 23)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container23.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Header Section */}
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
                {tMonths('m3')} 11, 2026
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
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              {t.rich('p_2', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>

            <h3 className="text-base font-bold md:text-xl">{t('h3_1')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container23}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>

            <h3 className="text-base font-bold md:text-xl">{t('h3_2')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_9')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>

            <h3 className="text-base font-bold md:text-xl">{t('h3_3')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_11')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_13')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container23}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
            <h3 className="text-base font-bold md:text-xl">{t('h3_4')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_15')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_16')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_17')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_18')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_19')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
              <li>{t('li_14')}</li>
              <li>{t('li_15')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_20')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_16')}</li>
              <li>{t('li_17')}</li>
              <li>{t('li_18')}</li>
              <li>{t('li_19')}</li>
              <li>{t('li_20')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_21')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_22')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_23')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_21')}</li>
              <li>{t('li_22')}</li>
              <li>{t('li_23')}</li>
              <li>{t('li_24')}</li>
              <li>{t('li_25')}</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container18}
                alt={t('title')}
                width={707}
                height={400}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_24')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_25', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_26')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_26')}</li>
              <li>{t('li_27')}</li>
              <li>{t('li_28')}</li>
              <li>{t('li_29')}</li>
              <li>{t('li_30')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_27', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_28')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_29')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_30')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content23
