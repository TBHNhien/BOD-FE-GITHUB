'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content12 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_13')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 12)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog12.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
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

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="w-full border-l-2 border-[#EB5E25] px-3 md:border-l-4 md:pl-6">
              <p className="text-sm font-bold italic leading-5 text-[#EB5E25] md:text-base md:leading-6">
                {t('description')}
              </p>
            </div>
          </div>

          <div>
            <Image
              src={appImages.image1Blog12}
              alt="Mebi Farm"
              className="object-cover"
            />
          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4 md:px-4 md:py-6">
            <div className="mx-auto">
              <h2 className="mb-4 text-center text-lg font-bold leading-7 text-[#EB5E25] md:text-2xl md:leading-8">
                {t('section_title')}
              </h2>

              <div className="grid grid-cols-1 gap-4 text-center md:grid-cols-1">
                {/* card 1 */}
                <div className="flex flex-col items-center gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6">
                      <Image
                        src={appImages.iconWheat}
                        alt="Icon Wheat"
                        width={24}
                        height={24}
                      />
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-[#EB5E25]">
                      {t('card_1_title')}
                    </h3>
                  </div>
                  <p className="text-sm leading-5 md:text-base md:leading-6">
                    {t('card_1_desc')}
                  </p>
                </div>

                {/* card 2 */}
                <div className="flex flex-col items-center gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6">
                      <Image
                        src={appImages.iconWarehouse}
                        alt="Icon Warehouse"
                        width={24}
                        height={24}
                      />
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-[#EB5E25]">
                      {t('card_2_title')}
                    </h3>
                  </div>
                  <p className="text-sm leading-5 md:text-base md:leading-6">
                    {t('card_2_desc')}
                  </p>
                </div>

                {/* card 3 */}
                <div className="flex flex-col items-center gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6">
                      <Image
                        src={appImages.iconQrcode}
                        alt="Icon QR code"
                        width={24}
                        height={24}
                      />
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-[#EB5E25]">
                      {t('card_3_title')}
                    </h3>
                  </div>
                  <p className="text-justify text-sm leading-5 md:text-base md:leading-6">
                    {t('card_3_desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:mx-auto md:py-4">
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:items-start">
              <div className="flex flex-1 items-start gap-3">
                <div className="shrink-0 pt-1">
                  <Image
                    src={appImages.iconIgf}
                    alt="Icon Quote"
                    className="h-4 w-4 md:h-6 md:w-6"
                  />
                </div>

                <p className="text-sm font-bold italic leading-5 md:text-base md:leading-6">
                  {t('quote')}
                </p>
              </div>

              <div className="w-full flex-1 shrink-0 overflow-hidden rounded-[5px]">
                <Image
                  src={appImages.blog12Container}
                  alt="Mebi Farm containers"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <p className="text-sm font-normal leading-5 md:text-base md:leading-6">
            {t('p_1')}
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content12
