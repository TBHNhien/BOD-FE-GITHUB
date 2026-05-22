'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content9 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_9')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 9)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog30Container1.src}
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_1')}
            </p>
          </div>
          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog30Container1}
              alt={t('title')}
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_1')}
            </h3>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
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
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_2')}
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                {t('p_4')}
              </p>
              <p>
                {t('p_5')}
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container2}
                alt={t('title')}
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_3')}
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                {t('p_6')}
              </p>
              <p>
                {t('p_7')}
              </p>
              <p>
                {t('p_8')}
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container3}
                alt={t('title')}
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_4')}
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                {t('p_9')}
              </p>
              <p>
                {t('p_10')}
              </p>
              <p>
                {t('p_11')}
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container4}
                alt={t('title')}
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              {t('h3_5')}
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                {t('p_12')}
              </p>
              <p>
                {t('p_13')}
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container5}
                alt={t('title')}
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t('li_12')}
              </li>
              <li>{t('li_13')}</li>
              <li>
                {t('li_14')}
              </li>
              <li>{t('li_15')}</li>
              <li>
                {t('li_16')}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_15')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_6')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_16')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_17')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content9
