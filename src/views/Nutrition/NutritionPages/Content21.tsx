'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content21 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 21)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Content21.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng xào hành tây - Món ăn đơn giản, thơm mềm, dễ làm cho bữa cơm gia đình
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
                Tháng 5 11, 2026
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
              Trứng xào hành tây là món ăn quen thuộc được nhiều gia đình yêu thích nhờ cách làm nhanh gọn, nguyên liệu dễ tìm nhưng vẫn đủ ngon miệng và dinh dưỡng. Vị ngọt nhẹ tự nhiên của hành tây khi xào chín kết hợp cùng độ béo mềm của trứng tạo nên món ăn hài hòa, thơm nhẹ và rất dễ ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây cũng là lựa chọn phù hợp cho những ngày bận rộn khi bạn không có quá nhiều thời gian nấu nướng nhưng vẫn muốn chuẩn bị một món ăn nóng hổi, đơn giản cho cả nhà.
            </p>
          </div>
          <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Content21}
                alt="Trứng xào hành tây - Món ăn đơn giản, thơm mềm, dễ làm cho bữa cơm gia đình - Hình 1"
                priority
                width={576}
                height={490}
              />
            </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng xào hành tây được nhiều người yêu thích?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điểm hấp dẫn của món ăn này nằm ở sự kết hợp rất hài hòa:
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Hành tây khi xào chín có vị ngọt nhẹ tự nhiên, mềm thơm và không còn hăng</li>
              <li>Trứng gà mềm béo, dễ ăn và giúp món ăn đậm đà hơn</li>
              <li>Cách làm nhanh, chỉ mất khoảng 10-15 phút</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              So với nhiều món xào cầu kỳ, trứng xào hành tây đơn giản nhưng vẫn đủ tạo cảm giác ngon miệng và phù hợp với bữa cơm gia đình hằng ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng xào hành tây
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              (Cho 2-3 người ăn)
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>3 quả trứng gà</li>
              <li>1 củ hành tây vừa</li>
              <li>2 tép tỏi băm</li>
              <li>1 ít hành lá (tùy thích)</li>
              <li>1 muỗng canh dầu ăn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
             Gia vị:
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
             <li>1/2 muỗng cà phê muối</li>
             <li>1/2 muỗng cà phê tiêu</li>
             <li>1 muỗng cà phê nước mắm hoặc hạt nêm</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">Nếu muốn phần trứng mềm hơn và món ăn có màu vàng đẹp mắt hơn khi xào, bạn có thể ưu tiên chọn trứng tươi, chất lượng ổn định. Nhiều người thường chọn Pinky Egg nhờ lòng đỏ đậm màu tự nhiên, vị béo thanh nhẹ và khá phù hợp với các món xào đơn giản.</p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
             Cách làm trứng xào hành tây đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 1: Sơ chế nguyên liệu</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
             Hành tây bóc vỏ, rửa sạch rồi thái múi cau hoặc cắt lát mỏng vừa ăn.<br/>
             Tỏi bóc vỏ, băm nhuyễn. Nếu dùng hành lá, rửa sạch rồi cắt nhỏ.<br/>
             Trứng đập ra tô, thêm một chút muối và tiêu rồi đánh nhẹ tay cho tan đều.
            </p>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 2: Xào hành tây</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bắc chảo lên bếp, cho dầu ăn vào đun nóng rồi phi thơm tỏi.<br />
              Cho hành tây vào xào trên lửa vừa khoảng 2–3 phút đến khi hành vừa mềm và dậy mùi thơm. <br />
              Không nên xào quá lâu để hành bị nhũn và mất độ ngọt tự nhiên.
            </p>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 3: Cho trứng vào</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
                Khi hành tây vừa chín tới, dàn đều nguyên liệu trong chảo rồi đổ phần trứng đã đánh vào.<br/>
                Đợi trứng se mặt nhẹ rồi đảo đều để trứng bám quanh hành tây.<br/>
                Nếu dùng trứng tươi, phần trứng khi xào thường mềm hơn, thơm nhẹ và không bị khô quá nhanh.
            </p>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 4: Hoàn thành món ăn</h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
                Khi trứng vừa chín tới, nêm nếm lại cho vừa khẩu vị.<br/>
                Rắc thêm hành lá và một ít tiêu rồi tắt bếp.<br/>
                Món trứng xào hành tây ngon nhất khi dùng nóng cùng cơm trắng.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Content21}
                alt="Trứng xào hành tây - Món ăn đơn giản, thơm mềm, dễ làm cho bữa cơm gia đình - Hình 2"
                priority
                height={300}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                Mẹo để trứng xào hành tây ngon hơn
            </h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Không xào hành tây quá lâu để giữ độ ngọt tự nhiên</li>
              <li>Đánh trứng vừa tan là đủ, không cần đánh quá mạnh</li>
              <li>Cho trứng vào khi hành vừa mềm để món ăn không bị khô</li>
              <li>Ưu tiên trứng tươi để món ăn thơm, mềm và màu sắc đẹp hơn</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng xào hành tây là món ăn đơn giản nhưng rất dễ “gây nghiện” nhờ vị ngọt nhẹ, mềm thơm và cực kỳ dễ làm. Chỉ với vài nguyên liệu quen thuộc, bạn đã có thể chuẩn bị nhanh một món ngon cho bữa cơm hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một món xào quen thuộc, nhẹ nhàng nhưng vẫn đủ hấp dẫn để cả nhà thưởng thức ngon miệng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content21
