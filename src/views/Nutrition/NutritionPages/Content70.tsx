'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content70 = () => {
  const t = useTranslations('blogs_nutrition.blog_70')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 70)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container62.src}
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
                {tMonths('m5')} 09, 2026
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
              {t.rich('p_1', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_2', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="whitespace-pre-line text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_3', {
                bold: (chunks) => <strong>{chunks}</strong>,
                br: () => <br />,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_4', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_1')}</li>
              <li>{t('li_2')}</li>
              <li>{t('li_3')}</li>
              <li>{t('li_4')}</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              {t('p_5')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <p className="whitespace-pre-line text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_6', {
                bold: (chunks) => <strong>{chunks}</strong>,
                br: () => <br />,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_7', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_5')}</li>
              <li>{t('li_6')}</li>
              <li>{t('li_7')}</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              {t('p_8')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <p className="whitespace-pre-line text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_9', {
                bold: (chunks) => <strong>{chunks}</strong>,
                br: () => <br />,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_10', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_8')}</li>
              <li>{t('li_9')}</li>
              <li>{t('li_10')}</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              {t('p_11')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <p className="whitespace-pre-line text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_12', {
                bold: (chunks) => <strong>{chunks}</strong>,
                br: () => <br />,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_13', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>{t('li_11')}</li>
              <li>{t('li_12')}</li>
              <li>{t('li_13')}</li>
              <li>{t('li_14')}</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              {t('p_14')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_15', {
                  bold: (chunks) => <strong>{chunks}</strong>,
                })}
              </li>
              <li>
                {t.rich('li_16', {
                  bold: (chunks) => <strong>{chunks}</strong>,
                })}
              </li>
              <li>
                {t.rich('li_17', {
                  bold: (chunks) => <strong>{chunks}</strong>,
                })}
              </li>
              <li>
                {t.rich('li_18', {
                  bold: (chunks) => <strong>{chunks}</strong>,
                })}
              </li>
            </ul>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container62}
              alt="TLàm đẹp với trứng gà – Bí quyết từ thiên nhiên cho làn da và mái tóc khỏe đẹp - Hình 1"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_6')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_15', { bold: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content70
