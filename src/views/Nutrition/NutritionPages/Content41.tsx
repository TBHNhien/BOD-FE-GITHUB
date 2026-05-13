'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content41 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 41)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container41.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Bánh trứng khoai tây ngon miệng cho bữa xế với trứng Pinky Egg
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
                Tháng 12 30, 2025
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
              Một chiếc bánh trứng khoai tây nóng hổi, thơm mùi khoai mềm quyện
              cùng vị trứng béo ngậy là món ăn nhẹ cực đưa miệng — ăn xế, nhâm
              nhi hay mang theo đều tiện. Cách làm đơn giản, nguyên liệu quen
              thuộc nhưng thành phẩm lại mềm mịn, thơm béo và không hề ngán. Đặc
              biệt, với trứng Pinky Egg, phần trứng sánh mượt hơn, bánh lên màu
              vàng đẹp mắt và hương vị tròn đầy trong từng miếng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Nguyên liệu làm bánh trứng khoai tây:
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà Pinky Egg ( 6-7 quả)</li>
              <li>Khoai tây</li>
              <li>Dầu ô liu</li>
              <li>Hành tây</li>
              <li>Muối, đường (tuỳ khẩu vị)</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ với{' '}
              <span className="font-bold">5 nguyên liệu rất cơ bản</span> (bánh
              trứng khoai tây của Tây Ban Nha) đã trở thành một trong những món
              trứng nổi tiếng nhất thế giới.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách chế biến
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Chuẩn bị trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập trứng vào tô, nêm muối và đường theo khẩu vị vừa đủ rồi đánh
              đều.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container41}
                alt="Bánh trứng khoai tây ngon miệng cho bữa xế với trứng Pinky Egg - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Nấu khoai tây và hành tây
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gọt vỏ khoai tây và hành tây, cắt hạt lựu vừa ăn. Làm nóng chảo
              với một lượng dầu ô liu đủ để áo đều nguyên liệu, cho khoai tây và
              hành tây vào đảo đều trên lửa vừa đến khi khoai chín mềm, hành tây
              trong và ngọt thơm.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container41}
                alt="Bánh trứng khoai tây ngon miệng cho bữa xế với trứng Pinky Egg - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Trộn khoai với trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vớt khoai tây và hành tây ra khỏi chảo. Khi còn ấm, nêm thêm chút
              muối (và tiêu nếu thích) để vị đậm đà hơn. Sau đó cho phần khoai –
              hành vào tô trứng Pinky Egg đã đánh, trộn nhẹ tay để trứng hoà
              quyện vào từng miếng khoai. Để hỗn hợp nghỉ 3–5 phút, giúp bánh
              khi chiên kết dính tốt và mềm mịn hơn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container41}
                alt="Bánh trứng khoai tây ngon miệng cho bữa xế với trứng Pinky Egg - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Chiên và lật bánh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm nóng chảo chống dính với một ít dầu ô liu. Đổ hỗn hợp trứng –
              khoai vào, dàn nhẹ cho mặt bánh phẳng và chiên lửa vừa–nhỏ. Khi
              viền bánh bắt đầu săn lại, mặt trên se nhẹ nhưng bên trong vẫn còn
              mềm, lật bánh lại để chiên tiếp mặt còn lại đến khi vàng thơm và
              chín theo độ bạn thích.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container41}
                alt="Bánh trứng khoai tây ngon miệng cho bữa xế với trứng Pinky Egg - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 5: Hoàn thiện và thưởng thức
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chiên đến độ chín mong muốn rồi cho ra đĩa. Ăn nóng, ấm hay nguội
              đều ngon; dùng làm món ăn nhẹ, khai vị hoặc món chính đều phù hợp.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container41}
                alt="Bánh trứng khoai tây ngon miệng cho bữa xế với trứng Pinky Egg - Hình 5"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bánh trứng khoai tây không cần quá cầu kỳ — chỉ với vài nguyên
              liệu quen thuộc và vài bước cơ bản là đã ngon. Khi dùng{' '}
              <span className="font-bold">trứng Pinky Egg</span>, phần trứng
              sánh mượt giúp bánh kết dính đẹp, mềm mịn và béo thơm tự nhiên.
              Bánh lên màu vàng hấp dẫn, ăn nóng hay nguội đều đưa miệng, phù
              hợp cho cả người lớn lẫn trẻ nhỏ. Một món ăn nhẹ đơn giản nhưng dễ
              khiến bạn muốn làm lại thêm nhiều lần
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content41
