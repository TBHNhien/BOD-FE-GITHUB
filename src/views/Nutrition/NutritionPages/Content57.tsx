'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content57 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 57)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container57.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Calcium & Vitamin D from Eggs – Strengthen the Bones Every Day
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
                Tháng 10 29, 2025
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
              When mentioning chicken eggs, many people immediately think of
              protein. However, few realize that eggs – especially{' '}
              <span className="font-bold">clean eggs</span> – are also one of{' '}
              <span className="font-bold">
                the rare natural sources of Vitamin D in food
              </span>
              , playing a key role in{' '}
              <span className="font-bold">
                calcium absorption and bone health maintenance
              </span>
              . So how do eggs support bones and joints? And who should eat eggs
              regularly to maintain strong bones?
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Eggs – “Small but Mighty” in Vitamin D supplementation
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vitamin D is the key to helping your body absorb calcium
              effectively –{' '}
              <span className="font-bold">
                without enough vitamin D, even if you consume a lot of calcium,
                it is difficult to be effective.
              </span>
              Meanwhile,{' '}
              <span className="font-bold">egg yolks from clean eggs</span> are
              one of the few natural foods containing Vitamin D:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                One egg yolk contains about{' '}
                <span className="font-bold">18–41 IU of Vitamin D</span>.
              </li>
              <li>More easily absorbed compared to synthetic supplements.</li>
              <li>
                When combined with a diet sufficient in calcium, eggs help{' '}
                <span className="font-bold">
                  prevent osteoporosis, increase bone density, and reduce the
                  risk of fractures in the elderly
                </span>
                .
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              <strong>Tip:</strong> Eat the whole egg (not just the white),
              because vitamin D is mainly concentrated in the yolk.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Calcium & Bones – Why Eggs Needs to be Present in Meals?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Although eggs do not contain as much calcium as milk, they play a
              role in{' '}
              <span className="font-bold">
                supporting more effective calcium absorption
              </span>{' '}
              thanks to balanced amounts of vitamin D and phosphorus. In
              addition, clean eggs also provide:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Complete protein:</span> Builds bone
                tissue and regenerates cells.
              </li>
              <li>
                <span className="font-bold">Phosphorus and zinc:</span> Support
                bone metabolism and digestive enzyme formation.
              </li>
              <li>
                <span className="font-bold">Magical Vitamin K2:</span> Supports
                the transport of calcium to the right places in the body – such
                as bones and teeth.
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Who Should Eat Clean Eggs to Support Bone Health?
            </h3>
            <p className="text-sm font-bold">
              Children who are growing in height:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                This is the stage when bones grow the most in length → requiring
                sufficient calcium, Vitamin D, and protein.
              </li>
              <li>
                Clean eggs help children develop a healthy skeletal system and
                support natural height growth.
              </li>
            </ul>

            <p className="text-sm font-bold">
              Women after childbirth & during menopause:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hormonal changes cause rapid bone density loss.</li>
              <li>
                Eating clean eggs provide Vitamin D, helping reduce the risk of
                osteoporosis and joint pain.
              </li>
            </ul>

            <p className="text-sm font-bold">Elderly people:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Eggs are soft, easy to digest, and simple to prepare → suitable
                for a weak digestive system.
              </li>
              <li>
                Help prevent{' '}
                <span className="font-bold">
                  bone loss, fractures, and joint degeneration
                </span>
                .
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. How to Eat Eggs for Optimal Bone Nutrition
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Soft-boil or lightly steamed:</span>{' '}
                retain Vitamin D and antioxidants.
              </li>
              <li>
                <span className="font-bold">
                  Pair eggs with calcium-rich foods:
                </span>{' '}
                nut milk, dark green vegetables, black sesame, small fish with
                soft, edible bones.
              </li>
              <li>
                <span className="font-bold">
                  Should be eaten eggs in the morning or at lunch
                </span>{' '}
                for better Vitamin D absorption.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Note:</strong> Avoid over-frying eggs or cooking at high
              temperatures, as this can destroy Vitamin D and beneficial fats in
              eggs.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              5. Choose Clean Eggs – Preserve Complete Nutrition
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Not all eggs are the same. To ensure a safe intake of Vitamin D
              and essential minerals, you should always choose{' '}
              <span className="font-bold">clean eggs</span>:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chickens raised under natural, sunlit conditions → produce eggs
                richer in Vitamin D.
              </li>
              <li>
                No antibiotics or hormones → safe for children and the elderly.
              </li>
              <li>Nutritionally tested and properly stored.</li>
            </ul>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container57}
                alt="Calcium & Vitamin D from Eggs – Strengthen the Bones Every Day - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Conclusion
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Every clean egg, though small, is a{' '}
              <span className="font-bold">
                “superfood” that quietly protects the skeletal system
              </span>{' '}
              – especially when paired with a scientific diet. Do not wait until
              back pain, knee aches or osteoporosis appear to care about your
              bones and joints health. Add clean eggs to your daily meals
              starting today!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content57
