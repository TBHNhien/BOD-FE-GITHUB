'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content40 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_nutrition.blog_40')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 40)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.imgNutrition40.src}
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
                {tMonths('m12')} 30, 2025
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
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_3')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_1', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>
                {t.rich('li_2', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              <br />
              <span>{t('p_6')}</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_3', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>
                {t.rich('li_4', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>
                {t.rich('li_5', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri1Container40}
                  alt={t('title')}
                  width={576}
                  height={324}
                  className="rounded-lg"
                />
              </div>{' '}
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_7', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_8')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 text-[#282828] md:text-base md:leading-6">
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
              <li>{t('li_8')}</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container40}
                alt={t('title')}
                width={364}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_9')}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_11')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_13')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_6')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_13')}
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container40}
                alt={t('title')}
                width={576}
                height={150}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_14')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_14', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
              <li>
                {t.rich('li_15', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_15', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_7')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_16')}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_16')}</li>
              <li>{t('li_17')}</li>
              <li>{t('li_18')}</li>
              <li>{t('li_19')}</li>
              <li>{t('li_20')}</li>
              <li>{t('li_21')}</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_8')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_17', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_22')}</li>
              <li>{t('li_23')}</li>
              <li>{t('li_24')}</li>
              <li>{t('li_25')}</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_18', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_9')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_19', { bold: (chunks) => <span className="font-bold">{chunks}</span> })}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content40
