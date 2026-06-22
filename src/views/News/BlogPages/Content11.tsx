'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockData } from '../data'

const Content11 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  const t = useTranslations('blogs_news.blog_12')
  const tMonths = useTranslations('months')

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 11)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog11.src}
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

      <div className="flex flex-col gap-4 p-4 text-justify shadow-sm md:gap-8 md:p-8">
        {/* content 1 */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-col gap-4">
            <Image
              src={appImages.image1Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 1"
              width={364}
              height={340}
              priority
            />
            <p className="whitespace-pre-line text-center text-xs italic leading-5 md:text-sm">
              {t('p_1')}
            </p>
          </div>
        </div>

        {/* content 2 */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="relative rounded-lg border-2 border-dashed border-[#EB5E25] p-6">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white text-[#EB5E25]">
              <Image
                src={appImages.iconQuote1Blog11}
                alt="Quote"
                width={34}
                height={23}
              />
            </div>

            <p className="text-center text-base font-bold italic leading-6 text-[#EB5E25] md:text-xl md:leading-7">
              {t('quote_1')}
            </p>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white text-[#EB5E25]">
              <Image
                src={appImages.iconQuote2Blog11}
                alt="Quote"
                width={34}
                height={23}
              />
            </div>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_2')}{' '}
            <span className="font-bold italic text-[#EB5E25]">
              {t('p_2_highlight')}
            </span>
            .
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_3')}
          </p>
        </div>

        {/* content 3 */}
        <div className="flex flex-col items-center gap-4">
          <Image
            src={appImages.image2Blog11}
            alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 2"
            width={576}
            height={500}
            priority
          />
          <p className="text-center text-xs italic leading-5 md:text-sm">
            {t('p_4')}
          </p>
        </div>

        {/* content 4 */}
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_5')}
          </p>
          <div className="border-y border-[#EB5E25] p-6 text-base font-bold italic leading-6 text-[#EB5E25] md:text-xl md:leading-7">
            <p className="text-center">{t('quote_2')}</p>
          </div>
        </div>

        {/* content 5 */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>{t('p_6')}</p>
            <p>{t('p_7')}</p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image3Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 3"
              width={576}
              height={384}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_8')}
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>{t('p_9')}</p>
            <p>
              {t('p_10_prefix')}
              <span className="font-bold text-[#EB5E25]">
                {t('p_10_highlight')}
              </span>{' '}
              {t('p_10_suffix')}
            </p>
          </div>
        </div>

        {/* content 6 */}
        <div className="flex flex-col items-center gap-4">
          <Image
            src={appImages.image4Blog11}
            alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 4"
            width={576}
            height={300}
            priority
          />
          <p className="text-center text-xs italic leading-5 md:text-sm">
            {t('p_11')}
          </p>
        </div>

        {/* content 7 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_1')}
          </h3>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_12_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_12_highlight')}
            </span>{' '}
            {t('p_12_suffix')}
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_13_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_13_highlight')}
            </span>
            {t('p_13_suffix')}
          </p>
        </div>

        {/* content 8 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_2')}
          </h3>
          <div className="flex flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              {t('p_14_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_14_highlight')}
              </span>
              {t('p_14_suffix')}
            </p>
            <p>
              {t('p_15_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_15_highlight')}
              </span>{' '}
              {t('p_15_suffix')}
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image5Blog11}
              alt="Bà Lâm Thuý Ái tìm hiểu về thiết bị hiện đại"
              priority
              width={576}
              height={384}
            />
            <p className="text-center text-xs italic md:text-sm">{t('p_16')}</p>
          </div>

          <div className="flex flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              {t('p_17_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_17_highlight')}
              </span>{' '}
              {t('p_17_suffix')}
            </p>
            <p>
              {t('p_18_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_18_highlight')}
              </span>{' '}
              {t('p_18_suffix')}
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image6Blog11}
              alt="Đích thân bà đứng ra giới thiệu về sản phẩm cho khách hàng"
              priority
              width={576}
              height={324}
            />
            <p className="text-center text-xs italic md:text-sm">{t('p_19')}</p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_20_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_20_highlight')}
            </span>{' '}
            {t('p_20_suffix')}
          </p>
        </div>

        {/* content 9 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_3')}
          </h3>
          <div className="flex flex-col items-center gap-4 ">
            <Image
              src={appImages.image7Blog11}
              alt="Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao"
              width={576}
              height={343}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_21')}
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              {t('p_22_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_22_highlight')}
              </span>{' '}
              {t('p_22_suffix')}
            </p>
            <p>
              {t('p_23_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_23_highlight')}
              </span>{' '}
              {t('p_23_suffix')}
            </p>
            <p>
              {t('p_24_prefix')}{' '}
              <span className="font-bold text-[#EB5E25]">
                {t('p_24_highlight')}
              </span>{' '}
              {t('p_24_suffix')}
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image8Blog11}
              alt="Thăm quan nông trại Mebi Farm"
              width={576}
              height={383}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_25')}
            </p>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_26_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_26_highlight')}
            </span>
            {t('p_26_suffix')}
          </p>
        </div>

        {/* content 10 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_4')}
          </h3>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_27_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_27_highlight')}
            </span>
            {t('p_27_suffix')}
          </p>

          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image9Blog11}
              alt="Trứng gà Pinky Egg"
              priority
              width={576}
              height={345}
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_28')}
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_29_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_29_highlight')}
            </span>
            {t('p_29_suffix')}
          </p>
        </div>

        {/* content 11 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_5')}
          </h3>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_30_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_30_highlight')}
            </span>
            {t('p_30_suffix')}
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_31_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_31_highlight')}
            </span>
            {t('p_31_suffix')}
          </p>
        </div>

        {/* content 12 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_6')}
          </h3>
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
              <p>
                {t('p_32_prefix')}{' '}
                <span className="font-bold text-[#EB5E25]">
                  {t('p_32_highlight')}
                </span>{' '}
                {t('p_32_suffix')}
              </p>
              <p>
                {t('p_33_part1')}{' '}
                <span className="font-bold text-[#EB5E25]">
                  {t('p_33_highlight')}
                </span>{' '}
                {t('p_33_part2')}
              </p>
              <p>{t('p_34')}</p>
            </div>
            <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
              <div className="flex flex-col items-center gap-4">
                <Image
                  src={appImages.image10Blog11}
                  width={280}
                  height={382}
                  alt="Doanh nhân Lâm Thuý Ái"
                  priority
                />
                <p className="text-center text-xs italic leading-5 md:text-sm">
                  {t('p_35')}
                </p>
              </div>

              <p>
                Biết vậy, ông xã tôi luôn “lén” lấy trái ngon ăn trước. Mẹ chồng
                hỏi tại sao, chồng tôi nói:{' '}
                <span className="font-bold italic text-[#EB5E25]">
                  {t('p_36')}
                </span>
              </p>
              <p>{t('p_37')}</p>
            </div>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_38_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_38_highlight')}
            </span>
          </p>

          <div className="flex flex-1 flex-col items-center gap-4">
            <Image
              src={appImages.image11Blog11}
              alt="Doanh nhân Lâm Thuý Ái"
              width={340}
              height={392}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_35')}
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_39_prefix')}{' '}
            <span className="italic">{t('p_39_highlight')}</span>
          </p>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_40_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_40_highlight')}
            </span>{' '}
            {t('p_40_suffix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_40_highlight2')}
            </span>
          </p>
        </div>

        {/* content 13 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_7')}
          </h3>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image12Blog11}
              alt="Khách hàng hào hứng với dòng sản phẩm Pinky Egg"
              width={576}
              height={384}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_41')}
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_42_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_42_highlight')}
            </span>{' '}
            {t('p_42_suffix')}
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_43_prefix')}{' '}
            <span className="font-bold text-[#EB5E25]">
              {t('p_43_highlight')}
            </span>
          </p>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image13Blog11}
              alt="Doanh nhân Lâm Thuý Ái"
              height={418}
              width={276}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              {t('p_35')}
            </p>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_44')}
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            {t('p_45_prefix')}{' '}
            <span className="font-bold italic text-[#EB5E25]">
              {t('p_45_highlight')}
            </span>{' '}
            {t('p_45_suffix')}
          </p>
        </div>

        {/* content 14 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            {t('q_8')}
          </h3>

          <div className="flex flex-col items-center bg-[#FEFCE8] pb-10">
            <div className="w-full">
              <Image
                src={appImages.image14Blog11}
                height={467}
                alt="Làm nông nghiệp rất vất vả..."
                className="w-full object-cover"
                priority
              />
            </div>

            <div className="shadow-2xs relative z-10 mx-auto -mt-14 max-w-[280px] overflow-y-auto rounded-[10px] rounded-tr-[100px] bg-white/90 p-6 md:max-w-[360px]">
              <div className="flex flex-col gap-4 text-sm font-bold italic leading-5 text-[#EB5E25] md:text-xl md:leading-7">
                <Image
                  src={appImages.iconQuote3Blog11}
                  alt="Quote icon"
                  width={82}
                  height={55}
                  className="h-auto w-[30px] object-cover md:h-[55px] md:w-[82px]"
                  priority
                />
                <p>{t('quote_3_part1')}</p>
                <p>{t('quote_3_part2')}</p>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-[270px] md:max-w-full">
            <p className="text-center text-sm font-bold leading-5 md:text-base md:leading-6">
              {t('thank_you')}
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content11
