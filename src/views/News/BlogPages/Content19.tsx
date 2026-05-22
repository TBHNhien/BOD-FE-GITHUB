'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content19 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_20')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 18)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.blog19Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[32px] md:leading-10">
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
        <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:pl-6">
          <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-2xl md:leading-8">
            {t('quote_1')}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex w-full flex-col gap-4">
            <p className="text-[18px] font-bold leading-[28px] text-[#0A0A0A] md:text-2xl md:leading-8">
              {t('section_1_title')}
            </p>
            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
              {t('p_1')}
            </p>
          </div>

          {/* container Tổng quan dự án */}
          <div className="mx-auto rounded-[8px] bg-[#FFF8F5] p-4">
            <h2 className="mb-4 text-center text-base font-bold leading-6 text-[#EB5E25] md:text-lg md:leading-7">
              {t('section_2_title')}
            </h2>

            <div className="flex flex-col justify-center gap-4 md:flex-row">
              {/* cột trên mobile*/}
              <div className="block md:hidden">
                <div className="flex h-full w-full flex-col gap-2 md:w-[200px] md:justify-between md:gap-4">
                  <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                    <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                      {t('stat_1_val')}
                    </p>
                    <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                      {t('stat_1_lbl')}
                    </p>
                  </div>

                  <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                    <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                      {t('stat_2_val')}
                    </p>
                    <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                      {t('stat_2_lbl')}
                    </p>
                  </div>

                  <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                    <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                      {t('stat_3_val')}
                    </p>
                    <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                      {t('stat_3_lbl')}
                    </p>
                  </div>
                </div>
              </div>

              {/* cột trái*/}
              <div className="flex flex-1 flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-6 ">
                <h3 className="mb-4 text-center text-sm font-bold leading-5 text-[#EB5E25] md:text-base md:leading-6">
                  {t('list_title')}
                </h3>

                <ul className="list-inside space-y-2 text-xs leading-4 text-[#0A0A0A] md:text-base md:leading-6">
                  {(['list_item_1', 'list_item_2', 'list_item_3'] as const).map(
                    (itemKey) => {
                      const val = t(itemKey)
                      const colonIndex = val.indexOf(':')
                      const boldPart =
                        colonIndex !== -1
                          ? val.substring(0, colonIndex + 1)
                          : ''
                      const normalPart =
                        colonIndex !== -1 ? val.substring(colonIndex + 1) : val
                      return (
                        <li key={itemKey} className="flex gap-2">
                          <span className="shrink-0 text-[#0A0A0A]">•</span>
                          <p>
                            {boldPart && (
                              <span className="font-bold text-[#0A0A0A]">
                                {boldPart}
                              </span>
                            )}
                            {normalPart}
                          </p>
                        </li>
                      )
                    }
                  )}
                </ul>
              </div>

              {/* cột phải*/}
              <div className="hidden md:block">
                <div className="flex h-full w-full flex-col gap-2 md:w-[200px] md:justify-between md:gap-4">
                  <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                    <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                      {t('stat_1_val')}
                    </p>
                    <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                      {t('stat_1_lbl')}
                    </p>
                  </div>

                  <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                    <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                      {t('stat_2_val')}
                    </p>
                    <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                      {t('stat_2_lbl')}
                    </p>
                  </div>

                  <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                    <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                      {t('stat_3_val')}
                    </p>
                    <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                      {t('stat_3_lbl')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] text-center">
            <Image
              src={appImages.blog19Container1.src}
              alt="Mebi Farm high-tech laying farm"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
            <p className="pt-4 text-xs font-normal leading-4 text-[#737373] md:text-sm md:leading-5">
              {t('caption_1')}
            </p>
          </div>

          <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4">
            <p className="text-base font-bold leading-6 text-[#EB5E25] md:text-lg md:leading-7">
              {t('quote_2')}
            </p>
          </div>

          {/* container Công nghệ Nhật Bản tự động hóa toàn bộ */}
          <div className="rounded-[8px] bg-[#FFF8F5] p-4">
            <h2 className="mb-6 text-center text-base font-bold uppercase leading-6 text-[#EB5E25] md:text-lg md:leading-7">
              {t('section_3_title')}
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* cột 1 */}
              <div className="flex flex-col items-center gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                <div className="flex items-center gap-2 md:flex-col">
                  <Image
                    src={appImages.iconRobot}
                    alt="Robot"
                    width={24}
                    height={24}
                  />
                  <h3 className="text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
                    {t('card_1_title')}
                  </h3>
                </div>
                <p className="text-center text-sm leading-relaxed text-[#0A0A0A]">
                  {t('card_1_desc')}
                </p>
              </div>

              {/* cột 2 */}
              <div className="flex flex-col items-center gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                <div className="flex items-center gap-2 md:flex-col">
                  <Image
                    src={appImages.iconSettings}
                    alt="Settings"
                    width={24}
                    height={24}
                  />
                  <h3 className="text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
                    {t('card_2_title')}
                  </h3>
                </div>
                <p className="text-center text-sm leading-relaxed text-[#0A0A0A]">
                  {t('card_2_desc')}
                </p>
              </div>

              {/* cột 3 */}
              <div className="flex flex-col items-center gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                <div className="flex items-center gap-2 md:flex-col">
                  <Image
                    src={appImages.iconSoftware}
                    alt="Software"
                    width={24}
                    height={24}
                  />
                  <h3 className="text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
                    {t('card_3_title')}
                  </h3>
                </div>

                <p className="text-center text-sm leading-relaxed text-[#0A0A0A]">
                  {t('card_3_desc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 md:gap-4">
          <p className="text-[18px] font-bold leading-[28px] text-[#0A0A0A] md:text-2xl md:leading-8">
            {t('section_4_title')}
          </p>
          <div className="flex flex-col gap-2 text-sm font-normal leading-5 text-[#0A0A0A] md:gap-4 md:text-[16px] md:leading-[24px]">
            <p>{t('p_2')}</p>
            <p>{t('p_3')}</p>
            <p>{t('p_4')}</p>
          </div>

          {/* container Chăn nuôi công nghệ cao Mebi Farm */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-[12px] bg-[#FFF8F5] p-4 md:flex-row">
            <div className="flex flex-1">
              <h2 className="text-center text-base font-bold leading-6 text-[#EB5E25] md:max-w-[400px]">
                {t('box_title')}
              </h2>
            </div>

            <div className="flex w-full flex-row gap-4 md:w-auto">
              <div className="flex w-full items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 text-center md:max-w-[124px]">
                <p className="text-sm font-bold leading-5 text-[#EB5E25]">
                  {t('box_item_1')}
                </p>
              </div>

              <div className="flex w-full items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 text-center md:max-w-[124px]">
                <p className="text-sm font-bold leading-5 text-[#EB5E25]">
                  {t('box_item_2')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] text-center">
          <Image
            src={appImages.blog19Container2}
            alt="Mebi Farm circular agriculture farm"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
          <p className="pt-4 text-xs font-normal leading-4 text-[#737373] md:text-sm md:leading-5">
            {t('caption_2')}
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
          <div className="flex items-start gap-3">
            <div className="shrink-0">
              <Image
                src={appImages.iconIgf}
                alt="Icon Quote"
                width={16}
                height={16}
              />
            </div>
            <div className="flex flex-col gap-3 px-2">
              <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
                {t('quote_3')}
              </p>
              <p className="text-sm font-normal italic leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
                {t('quote_3_author')}
              </p>
            </div>
          </div>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
            {t('p_5')}
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content19
