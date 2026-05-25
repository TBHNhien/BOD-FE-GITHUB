'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content12 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_12')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 12)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.image1Blog33.src}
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
            src={appImages.image1Blog33}
            alt={t('title')}
            priority
            height={324}
            width={576}
            className="rounded-lg"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>

            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                {t('p_5')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_6')}
              </p>
            </div>

            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                {t('p_7')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_8')}
              </p>
            </div>
            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                {t('p_9')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_10')}
              </p>
            </div>

            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
            </ul>
            <Image
              src={appImages.image2Blog33}
              alt={t('title')}
              height={383}
              width={576}
              className="rounded-lg"
            />

            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                {t('h3_1')}
              </h3>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_11')}
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_12')}
                </p>
              </div>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_13')}
              </p>
              <Image
                src={appImages.image3Blog33}
                alt={t('title')}
                height={383}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                {t('h3_2')}
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_14')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_15')}
              </p>
              <Image
                src={appImages.image4Blog33}
                alt={t('title')}
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                {t('h3_3')}
              </h3>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_16')}
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_17')}
                </p>
              </div>
              <Image
                src={appImages.image5Blog33}
                alt={t('title')}
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                {t('h3_4')}
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_18')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_19')}
              </p>

              <Image
                src={appImages.image6Blog33}
                alt={t('title')}
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                {t('h3_5')}
              </h3>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_20')}
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_21')}
                </p>
              </div>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_22')}
              </p>
              <p className="text-sm italic leading-5 md:text-base md:leading-6">
                {t('p_23')}
              </p>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>{t('li_11')}</li>
                <li>{t('li_12')}</li>
              </ul>

              <Image
                src={appImages.image7Blog33}
                alt={t('title')}
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                {t('h2_5')}
              </h2>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>{t('li_13')}</li>
                <li>{t('li_14')}</li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                {t('h2_6')}
              </p>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>{t('li_15')}</li>
                <li>{t('li_16')}</li>
                <li>{t('li_17')}</li>
                <li>{t('li_18')}</li>
                <li>{t('li_19')}</li>
              </ul>
            </div>
            <Image
              src={appImages.image8Blog33}
              alt={t('title')}
              height={324}
              width={576}
              className="rounded-lg"
            />
            <div className="flex flex-col gap-4">
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                {t('h2_7')}
              </p>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_24')}
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  {t('p_25')}
                </p>
              </div>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>{t('li_20')}</li>
                <li>{t('li_21')}</li>
                <li>{t('li_22')}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_8')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_26')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_27')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content12
