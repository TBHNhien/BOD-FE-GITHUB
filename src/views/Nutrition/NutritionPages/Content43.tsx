'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content43 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_43')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 43)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container43.src}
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
                {tMonths('m12')} 23, 2025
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
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>

            {/* Mẹo 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_1')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_2')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_3')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>
                {t.rich('li_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_4')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 5 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_5')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_6', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 6 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_6')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_7', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri6Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 7 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_7')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>{t('li_4')}</li>
              <li>
                {t.rich('li_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>{t('li_6')}</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri7Container43}
                alt={t('title')}
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_9', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content43
