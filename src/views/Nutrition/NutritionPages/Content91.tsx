'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content91 = () => {
  const t = useTranslations('blogs_nutrition.blog_91')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 91)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container91.src}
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
                {tMonths('m5')} 18, 2026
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
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_1')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_2')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container91}
                alt="Cách làm trứng chiên nước mắm Pinky Egg - Hình 1"
                width={576}
                height={324}
                priority
                className="rounded-lg"
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Vì sao Pinky Egg */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_1', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_2', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_3', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_4', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Nguyên liệu */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">{t('p_5')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Cách làm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_3')}</h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_1')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_7')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_8')}</p>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_2')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_9')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_10')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_11')}</p>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_3')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_12')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_13')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_14')}</p>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_4')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_15')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_16')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_17')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_18')}</p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container91}
                alt="Cách làm trứng chiên nước mắm Pinky Egg - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Mẹo nhỏ */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_4')}</h2>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_14')}</li>
              <li>{t('li_15')}</li>
              <li>{t('li_16')}</li>
              <li>{t('li_17')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_5')}</h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_19')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_20', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content91
