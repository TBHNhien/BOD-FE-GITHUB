'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content44 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_44')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 44)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.imgNutrition44.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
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
                {tMonths('m12')} 17, 2025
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
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>
          </div>

          {/* Vì sao dùng Pinky Egg */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_1')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
            </ul>
          </div>

          {/* Nguyên liệu */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_2')}
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_4')}</li>
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container44}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
          </div>

          {/* Cách làm */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_3')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container44}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_4')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container44}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_5')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container44}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_6')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container44}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Hoàn thiện */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_7')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri6Container44}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>

            {/* Mẹo nhỏ */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_8')}
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_14')}</li>
              <li>{t('li_15')}</li>
              <li>{t('li_16')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_9', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content44
