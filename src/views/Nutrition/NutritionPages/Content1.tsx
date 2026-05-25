'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content1 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_1')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 1)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.blog22Banner.src}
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
          </div>

          <Image
            src={appImages.blog22Container1}
            alt={t('title')}
            priority
            height={324}
            width={576}
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_5')}
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
            </ul>
            <Image
              src={appImages.blog22Container2}
              alt={t('title')}
              height={324}
              width={576}
            />
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_6')}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_1')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>
            <Image
              src={appImages.blog22Container3}
              alt={t('title')}
              height={324}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_2')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
            <Image
              src={appImages.blog22Container4}
              alt={t('title')}
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_3')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_9')}
            </p>
            <Image
              src={appImages.blog22Container5}
              alt={t('title')}
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_4')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>
            <Image
              src={appImages.blog22Container6}
              alt={t('title')}
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_5')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_11')}
            </p>
            <Image
              src={appImages.blog22Container7}
              alt={t('title')}
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">{t('li_8_title')}</span>
                {t('li_8_text')}
              </li>
              <li>
                <span className="font-bold">{t('li_9_title')}</span>
                {t('li_9_text')}
              </li>
              <li>
                <span className="font-bold">{t('li_10_title')}</span>
                {t('li_10_text')}
              </li>
              <li>
                <span className="font-bold">{t('li_11_title')}</span>
                {t('li_11_text')}
              </li>
              <li>
                <span className="font-bold">{t('li_12_title')}</span>
                {t('li_12_text')}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_13')}
            </p>
          </div>

          <Image
            src={appImages.image9Blog11}
            alt={t('title')}
            height={345}
            width={576}
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_6')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_15')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content1
