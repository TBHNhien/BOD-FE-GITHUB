'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content37 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 37)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container37.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Cách làm chả trứng cơm tấm ngon như ngoài hàng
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
                Tháng 01 03, 2026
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
              Chả trứng cơm tấm là món ăn quốc dân, nhưng để miếng chả mềm, béo,
              không khô và có mặt vàng óng thì cần làm đúng kỹ thuật ngay từ
              khâu trộn và hấp. Trong đó, chất lượng trứng ảnh hưởng rất rõ đến
              mùi vị và kết cấu thành phẩm, nên nhiều người ưu tiên dùng trứng
              gà Pinky Egg vì trứng được kiểm soát chất lượng tốt, giữ độ tươi,
              sạch, ổn định, đặc biệt phù hợp với các món hấp cần vị thơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ vậy, Pinky Egg còn giúp món chả trứng ít tanh và béo
              thơm hơn. Lòng trắng sánh mịn, lòng đỏ dẻo béo giúp hỗn hợp
              trứng, thịt quyện đều, khi hấp lên chả thơm ngậy, ăn ngon. Nhờ độ
              ổn định của trứng, miếng chả thường giữ kết cấu đẹp, bề mặt ít rỗ,
              phần ruột mềm xốp nhẹ nhưng vẫn kết dính, cắt ra gọn miếng, không
              bị bể, rất giống kiểu chả trứng ngoài tiệm cơm tấm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Chuẩn bị nguyên liệu
            </h2>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container37}
                alt="Cách làm chả trứng cơm tấm ngon như ngoài hàng - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Nguyên liệu chính
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà Pinky Egg: 5 quả</li>
              <li>Thịt heo băm: 250-400g tùy khẩu phần</li>
              <li>Mộc nhĩ: 2-3 tai</li>
              <li>Bún khô: 1 nắm nhỏ</li>
              <li>Hành tím: 2-3 củ</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Gia vị
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1/2 muỗng cà phê muối</li>
              <li>1/2 muỗng cà phê tiêu</li>
              <li>1/2 muỗng cà phê đường</li>
              <li>1 muỗng canh nước mắm</li>
              <li>1 muỗng canh dầu ăn</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Để phết mặt chả vàng đẹp
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1 lòng đỏ trứng tách từ phần trứng</li>
              <li>1 muỗng canh dầu điều</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Tùy chọn giúp chả mềm hơn
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1-2 muỗng canh sữa tươi không đường</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 1: Sơ chế nguyên liệu
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Ngâm mộc nhĩ và bún khô
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Cho mộc nhĩ và bún khô vào tô nước ấm, ngâm 10-15 phút cho nở mềm.</li>
              <li>Mộc nhĩ rửa sạch, vắt thật ráo, băm thật nhuyễn để chả không bị cứng.</li>
              <li>Bún khô cắt khúc khoảng 0,5 cm, không nên cắt dài để chả mịn hơn.</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Sơ chế hành và trứng
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Hành tím băm nhuyễn.</li>
              <li>Đập 5 quả trứng gà Pinky Egg vào tô lớn.</li>
              <li>
                Vớt riêng 1 lòng đỏ, cho vào chén nhỏ, thêm 1 muỗng canh dầu
                điều, đánh đều để dùng phết mặt.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container37}
                alt="Cách làm chả trứng cơm tấm ngon như ngoài hàng - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 2: Trộn chả
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cho vào tô trứng
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Thịt heo băm</li>
              <li>Mộc nhĩ băm</li>
              <li>Bún khô cắt nhỏ</li>
              <li>Hành tím băm</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Nêm gia vị
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1/2 muỗng cà phê muối</li>
              <li>1/2 muỗng cà phê tiêu</li>
              <li>1/2 muỗng cà phê đường</li>
              <li>1 muỗng canh nước mắm</li>
              <li>1 muỗng canh dầu ăn</li>
              <li>1-2 muỗng canh sữa tươi không đường tùy chọn</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách trộn đúng
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Khuấy hoặc trộn nhẹ nhưng đều, theo một chiều.</li>
              <li>Không bóp mạnh để tránh thịt bị dai.</li>
              <li>Trộn đến khi hỗn hợp sánh mịn, quyện đều là đạt.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container37}
                alt="Cách làm chả trứng cơm tấm ngon như ngoài hàng - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 3: Hấp chả
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Chuẩn bị tô hoặc khuôn
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Chọn tô hoặc khuôn chịu nhiệt, quét lớp dầu mỏng xung quanh để chống dính.</li>
              <li>Đổ hỗn hợp vào, dàn phẳng mặt.</li>
              <li>Bọc kín miệng tô bằng màng bọc thực phẩm để nước hấp không nhỏ xuống làm rỗ mặt chả.</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Hấp lần 1
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Đun nồi hấp cho nước sôi rồi mới cho chả vào.</li>
              <li>Hấp 20 phút với lửa vừa.</li>
              <li>Trong lúc hấp hạn chế mở nắp để chả chín đều.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri4Container37}
                alt="Cách làm chả trứng cơm tấm ngon như ngoài hàng - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Phết mặt và hấp lần 2
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Sau 20 phút, mở nắp, tháo màng bọc.</li>
              <li>Phết đều lòng đỏ và dầu điều lên mặt chả.</li>
              <li>Hấp tiếp 5-7 phút, lần này không cần bọc kín.</li>
              <li>Khi mặt chả khô ráo, sờ không dính tay là hoàn thành.</li>
              <li>Thích cay có thể thêm vài lát ớt trước khi hấp lần 2.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri5Container37}
                alt="Cách làm chả trứng cơm tấm ngon như ngoài hàng - hình 2"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thành phẩm
            </h2>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri6Container37}
                alt="Cách làm chả trứng cơm tấm ngon như ngoài hàng - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chả đạt chuẩn sẽ có màu vàng óng đẹp mắt, kết cấu mềm, xốp nhẹ,
              vị béo thơm của trứng, ngọt của thịt và giòn nhẹ của mộc nhĩ. Khi
              xiên tăm thấy khô, không dính là đạt.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chả trứng ngon nhất khi ăn nóng cùng cơm nóng, đồ chua và nước
              mắm pha. Muốn chả trứng cơm tấm mềm béo, thơm và đẹp mặt, ngoài
              kỹ thuật làm đúng thì trứng ngon là yếu tố then chốt. Pinky Egg
              với độ tươi ổn định, lòng trắng sánh mịn, lòng đỏ béo dẻo giúp
              chả ít tanh, kết cấu mịn đẹp, hấp lên vàng óng và ngon chuẩn vị
              như ngoài tiệm.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content37