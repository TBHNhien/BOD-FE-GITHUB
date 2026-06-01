'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content61 = () => {
  const t = useTranslations('blogs_nutrition.blog_61')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 61)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container61.src}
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
                {tMonths('m11')} 02, 2025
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
          {/* Intro Section */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_1', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
          </div>

          {/* Section 1 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_1')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_2', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
            <p className="text-sm font-bold">{t('p_3')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_1', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_2', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_2')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_4', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
            <p className="text-sm font-bold">{t('p_5')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_3')}</li>
              <li>{t.rich('li_4', { italic: (chunks) => <em>{chunks}</em> })}</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_3')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_6', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_5', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_6', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">{t.rich('p_7', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
          </div>

          {/* Section 4 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_4')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_8')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_7', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_8', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_9', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t('p_9')}</p>
          </div>

          {/* Section 5 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_5')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_10', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
            <p className="text-sm font-bold">{t('p_11')}</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_10', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_11', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 rounded-lg bg-orange-50 p-4 md:gap-4 md:p-6">
            <h3 className="text-base font-bold leading-6 text-[#EB5E25] md:text-xl md:leading-7">{t('h3_6')}</h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t.rich('li_12', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t.rich('li_13', { bold: (chunks) => <strong>{chunks}</strong> })}</li>
              <li>{t('li_14')}</li>
            </ul>
            <p className="mt-2 text-sm md:text-base">{t.rich('p_12', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container61}
              alt="Những quả trứng gà Pinky Egg tươi sạch"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">{t('h3_7')}</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_13', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
            <p className="text-sm leading-5 md:text-base md:leading-6">{t.rich('p_14', { bold: (chunks) => <strong>{chunks}</strong> })}</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content61
