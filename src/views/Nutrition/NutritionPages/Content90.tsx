'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content90 = () => {
  const t = useTranslations('blogs_nutrition.blog_90')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 90)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container37.src}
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
                {tMonths('m1')} 03, 2026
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
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</p>
            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container90}
                alt="Súp trứng Pinky Egg - Món ăn nóng hổi, nhẹ bụng cho cả gia đình - hình 1"
                priority
                width={576}
                height={380}
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_4')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_1')}</h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
              <li>{t.rich('li_4', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_5')}</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_2')}</h2>
            <h3 className="text-sm leading-5 md:text-base md:leading-6">{t('h3_1')}</h3>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
              <li>{t('li_11')}</li>
            </ul>

            <h3 className="text-sm leading-5 md:text-base md:leading-6">{t('h3_2')}</h3>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
              <li>{t('li_14')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_3')}</h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">{t('h3_3')}</h3>
            <ul className="list-inside  pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_15')}</li>
              <li>{t('li_16')}</li>
              <li>{t('li_17')}</li>
              <li>{t('li_18')}</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">{t('h3_4')}</h3>
            <ul className="list-inside pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_19')}</li>
              <li>{t('li_20')}</li>
              <li>{t('li_21')}</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">{t('h3_5')}</h3>
            <ul className="list-inside pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_22')}</li>
              <li>{t('li_23')}</li>
              <li>{t('li_24')}</li>
              <li>{t('li_25')}</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">{t('h3_6')}</h3>
            <ul className="list-inside pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_26')}</li>
              <li>{t('li_27')}</li>
              <li>{t('li_28')}</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container90}
                alt="Súp trứng Pinky Egg - Món ăn nóng hổi, nhẹ bụng cho cả gia đình - hình 2"
                width={576}
                height={380}
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">{t('h2_4')}</h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_6')}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_7', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_8')}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content90
