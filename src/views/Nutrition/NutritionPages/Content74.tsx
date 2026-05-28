'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content74 = () => {
  const t = useTranslations('blogs_nutrition.blog_74')
  const tMonths = useTranslations('months')
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 74)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container74.src}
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
                {tMonths('m9')} 29, 2025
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
              {t.rich('p_1', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_2')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_1')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_3', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_1', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_2', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_3', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_4', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_4', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_2')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_5', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_5', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_6', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_7', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_3')}
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              {t('h3_1')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_6', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_8', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_9', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_10', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_11', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_7', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri1Container65}
                alt="Trứng gà sạch Pinky Egg"
                width={500}
                height={375}
                className="rounded-lg"
              />
              <span className="text-sm italic text-gray-500">
                {t('caption_1')}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_4')}
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {t.rich('li_12', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_13', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
              <li>
                {t.rich('li_14', {
                  bold: (chunks) => <span className="font-bold">{chunks}</span>,
                })}
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_8', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
                italic: (chunks) => <span className="italic">{chunks}</span>,
              })}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('h2_5')}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t.rich('p_9', {
                bold: (chunks) => <span className="font-bold">{chunks}</span>,
              })}
            </p>
            <p className="text-sm font-medium leading-5 md:text-base md:leading-6">
              {t('p_10')}
            </p>
            <blockquote className="text-center italic text-gray-700">
              {t('blockquote_1')}
            </blockquote>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content74
