'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content94 = () => {
  const t = useTranslations('blogs_nutrition.blog_94')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 94)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container94.src}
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
                {tMonths('m5')} 26, 2026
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
            {/* Intro */}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container94}
                alt="Trứng gà nướng chén Pinky Egg - Hình 1"
                width={576}
                height={448}
                className="rounded-lg"
                priority
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_3', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Nguyên liệu */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
            </ul>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
            </ul>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_14')}</li>
              <li>{t('li_15')}</li>
              <li>{t('li_16')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Cách làm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_1')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_9')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_11')}
            </p>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_2')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_13')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_17')}</li>
              <li>{t('li_18')}</li>
              <li>{t('li_19')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_33')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_15')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_16')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container94}
                alt="Trứng gà nướng chén Pinky Egg - Hình 2"
                width={576}
                height={383}
                className="rounded-lg"
                sizes="576px"
              />
            </div>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_3')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_17')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_18')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_20')}</li>
              <li>{t('li_21')}</li>
              <li>{t('li_22')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_34', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_19')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_20')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_23')}</li>
              <li>{t('li_24')}</li>
              <li>{t('li_25')}</li>
              <li>{t('li_26')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_35')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container94}
                alt="Trứng gà nướng chén Pinky Egg - Hình 3"
                width={576}
                height={383}
                className="rounded-lg"
                sizes="576px"
              />
            </div>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_4')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_21')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_22', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('p_22_1', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_23')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_24')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_25')}
            </p>

            {/* Bước 5 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_5')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_26')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_27')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_27')}</li>
              <li>{t('li_28')}</li>
              <li>{t('li_29')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_36')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_28')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Thành phẩm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_29')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_30')}</li>
              <li>{t('li_31')}</li>
              <li>{t('li_32')}</li>
              <li>{t('li_33')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_30')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_31')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_32')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content94
