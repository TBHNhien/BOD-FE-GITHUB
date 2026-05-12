'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content31 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 31)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container31.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Salad trứng gà Pinky Egg cho bữa tối nhẹ bụng, dáng thon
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
                Tháng 2 6, 2026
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
              Nếu bạn cần một bữa tối{' '}
              <span className="font-bold">
                nhanh – đủ đạm – nhiều rau – nhẹ bụng
              </span>
              , salad trứng gà là lựa chọn chân ái. Với{' '}
              <span className="font-bold">trứng gà Pinky Egg</span>, món salad
              này càng đúng gu eat clean: đơn giản, ít dầu mỡ, vị béo thơm tự
              nhiên và cực kỳ dễ làm tại nhà.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao salad trứng phù hợp cho bữa tối giữ dáng?
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">No lâu nhờ protein từ trứng:</span>{' '}
                giúp hạn chế cảm giác thèm ăn vặt sau bữa tối.
              </li>
              <li>
                <span className="font-bold">Nhẹ bụng nhờ nhiều rau:</span> tăng
                chất xơ, ăn mát, không bị nặng người.
              </li>
              <li>
                <span className="font-bold">Làm nhanh, ít rửa dọn:</span> phù
                hợp những ngày bận rộn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Nguyên liệu (1–2 phần ăn)
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>2–3 quả trứng gà Pinky Egg.</li>
              <li>1 nhánh cần tây, dưa leo, cà chua bi, ớt chuông...</li>
              <li>1/2 cây xà lách.</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container31}
                alt="Salad trứng gà Pinky Egg cho bữa tối nhẹ bụng, dáng thon - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Phần sốt đơn giản
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Sử dụng sữa chua không đường hoặc mayonnaise (tuỳ chọn).</li>
              <li>1–2 muỗng cà phê nước cốt chanh.</li>
              <li>Muối, tiêu, ớt bột (tuỳ thích).</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container31}
                alt="Salad trứng gà Pinky Egg cho bữa tối nhẹ bụng, dáng thon - Hình 2"
                width={500}
                height={374}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm salad trứng gà Pinky Egg (15 phút)
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Luộc trứng đúng độ ngon
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Cho trứng vào nồi, đổ nước ngập trứng.</li>
              <li>
                Khi nước sôi, hạ lửa:{' '}
                <span className="font-bold">6–8 phút</span> (lòng đào nhẹ) hoặc{' '}
                <span className="font-bold">10–12 phút</span> (chín kỹ).
              </li>
              <li>Vớt trứng ra ngâm nước đá 3–5 phút để dễ bóc vỏ.</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container31}
                alt="Luộc trứng đúng cách - Hình 3"
                width={500}
                height={374}
                className="rounded-lg"
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Dầm trứng vừa phải
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Bóc vỏ trứng, cho vào tô và dùng nĩa dầm thô (đừng dầm quá nát).
              </li>
              <li>Thêm cần tây (hoặc dưa leo) và hành tím cắt nhỏ.</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container31}
                alt="Dầm trứng và chuẩn bị rau củ - Hình 4"
                width={500}
                height={374}
                className="rounded-lg"
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Trộn và hoàn thiện
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Rưới sốt vào tô trứng, đảo nhẹ tay.</li>
              <li>
                Ăn cùng rau xanh đã rửa sạch. Muốn thơm hơn có thể rắc thêm chút
                tiêu xay.
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container31}
                alt="Món salad hoàn thiện - Hình 5"
                width={500}
                height={374}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Salad trứng gà không chỉ là món ăn tiện lợi mà còn mang lại nguồn
              dinh dưỡng cân bằng. Khi sử dụng{' '}
              <span className="font-bold">trứng gà Pinky Egg</span> – trứng gà
              tươi sạch, giàu đạm và vitamin – món salad của bạn sẽ thêm thơm
              ngon, béo bùi tự nhiên và an tâm hơn cho sức khỏe. Hãy để mỗi bữa
              ăn trở nên nhẹ nhàng, lành mạnh và trọn vẹn hơn cùng trứng gà
              Pinky.
            </p>
            <p className="text-center text-sm font-bold italic leading-5 md:text-base md:leading-6">
              Hãy để mỗi bữa ăn trở nên nhẹ nhàng và lành mạnh hơn cùng trứng gà
              Pinky!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content31
