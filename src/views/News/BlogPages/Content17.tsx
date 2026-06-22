'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content17 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_18')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 17)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog17.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col text-justify">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-start text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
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
          <div className="w-full border-l-4 border-[#EB5E25] pl-4 md:pl-6">
            <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-2xl md:leading-8">
              {t('description')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-justify text-sm leading-5 md:flex-row md:text-base md:leading-6">
              {t('p_2')}
            </p>

            <div className="flex flex-col items-center gap-2 md:gap-4">
              <Image
                src={appImages.image2Blog17}
                alt="Mebi Farm poultry farm"
              />
              <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                {t('caption_1')}
              </p>
            </div>

            <p className="text-justify text-sm leading-5 md:flex-row md:text-base md:leading-6">
              {t('p_3')}
            </p>

            <div className="flex flex-col items-center gap-2 md:gap-4">
              <Image
                src={appImages.image1Blog17}
                alt="Mebi Farm modern farm"
                className="rounded-lg"
              />
              <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                {t('caption_2')}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8 ">
              {t('section_1_title')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_4')}
            </p>

            <div className="flex flex-col gap-2 overflow-hidden rounded-lg md:gap-4">
              <Image
                src={appImages.image4Blog17}
                alt="UF filtration system"
                className=""
              />
              <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                {t('caption_3')}
              </p>
            </div>
          </div>

          <div className="border-l-2 border-[#EB5E25] p-4 md:px-9 md:py-4">
            <p className="text-justify text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
              {t('quote')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:gap-4">
            <div className="flex flex-1 flex-col gap-2 md:gap-4">
              <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                {t('section_2_title')}
              </h3>
              <div className="flex flex-col gap-2 text-justify text-sm leading-5 md:gap-4 md:border-b-4 md:border-[#EB5E25] md:pb-10 md:text-base md:leading-6">
                <p>{t('p_5')}</p>
                <p>{t('p_6')}</p>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-2 md:gap-4">
              <Image
                src={appImages.image3Blog17}
                alt="Automated farm equipment"
                className="h-[100%] rounded-lg object-cover"
              />
              <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                {t('caption_4')}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('section_3_title')}
            </h3>
            <p className="text-justify text-sm leading-5 md:text-base md:leading-6">
              {t('p_7')}
            </p>

            <div className="flex flex-col items-center gap-2 md:gap-4">
              <Image
                src={appImages.image6Blog17}
                alt="Lâm Thúy Ái introducing farm machinery"
                className="rounded-lg"
              />
              <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                {t('caption_5')}
              </p>
            </div>

            <div className="flex flex-col gap-2 md:flex-row md:gap-4">
              <div className="grid grid-cols-1 gap-2 text-sm leading-5 md:grid-cols-2 md:gap-4 md:text-base md:leading-6">
                <p>{t('p_8')}</p>
                <p>{t('p_9')}</p>
                <p>{t('p_10')}</p>
                <p>{t('p_11')}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              {t('section_4_title')}
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              {t('p_12')}
            </p>

            <div className="flex flex-col gap-2 md:flex-row md:gap-4">
              <div className="flex flex-1 flex-col gap-2 md:gap-4">
                <Image
                  src={appImages.image8Blog17}
                  alt="Egg conveyor belt"
                  className="h-auto w-full"
                />
                <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                  {t('caption_6')}
                </p>
              </div>

              <div className="flex flex-1 flex-col gap-1 md:gap-4">
                <Image
                  src={appImages.image7Blog17}
                  alt="Smart control panel"
                  className="h-auto w-full"
                />
                <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                  {t('caption_7')}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                {t('section_5_title')}
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_13')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_14')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_15')}
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                {t('p_16')}
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 text-justify md:gap-4">
                <div className="flex flex-1 flex-col gap-2 md:gap-4">
                  <Image
                    src={appImages.image9Blog17}
                    alt="Manure treatment compost machine"
                    className=""
                  />
                  <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                    {t('caption_8')}
                  </p>
                </div>

                <div className="md:flex-1">
                  <div className="flex flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
                    <p>{t('p_17')}</p>
                    <p>{t('p_18')}</p>
                    <p>{t('p_19')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden flex-col gap-2 md:flex md:gap-4">
            <Image
              src={appImages.image10Blog17}
              alt="Rooftop solar panel farm"
              className=""
            />
            <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
              {t('caption_9')}
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <Image
              src={appImages.image11Blog17}
              alt="Green area buffer zone"
              className=""
            />
            <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
              {t('caption_10')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content17
