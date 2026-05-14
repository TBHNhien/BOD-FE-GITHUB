'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content90 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 90)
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
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Súp trứng Pinky Egg - Món ăn nóng hổi, nhẹ bụng cho cả gia đình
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
              Có những ngày chỉ muốn ăn một món gì đó thật nhẹ nhàng nhưng vẫn
              đủ ấm bụng và dễ chịu. Không cần quá cầu kỳ, một bát súp trứng
              nóng hổi với vị ngọt thanh từ rau củ, sợi trứng mềm mịn và hương
              thơm dịu nhẹ cũng đủ làm bữa ăn trở nên dễ chịu hơn hẳn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Súp trứng là món ăn quen thuộc, phù hợp cho nhiều thời điểm trong
              ngày: bữa sáng nhanh gọn, món ăn nhẹ buổi tối hoặc những hôm muốn
              đổi vị cho cả nhà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi sử dụng{' '}
              <span className="font-bold">
                trứng gà Pinky Egg - trứng sạch từ Mebi Farm
              </span>
              , món súp càng hấp dẫn hơn nhờ phần trứng lên sợi mềm đẹp, màu
              vàng tự nhiên và vị béo thanh nhẹ, giúp tổng thể món ăn hài hòa và
              ngon mắt hơn.
            </p>
            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container90}
                alt="Súp trứng Pinky Egg - Món ăn nóng hổi, nhẹ bụng cho cả gia đình - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ với vài nguyên liệu đơn giản, bạn đã có thể chuẩn bị nhanh một
              món súp thơm ngon tại nhà.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao súp trứng “hợp” Pinky Egg?
            </h2>
            <ul className="list-inside list-disc space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Lòng đỏ đậm màu tự nhiên</span>,
                giúp phần súp có màu vàng đẹp mắt hơn
              </li>
              <li>
                <span className="font-bold">Trứng tươi, vị béo thanh nhẹ</span>,
                phù hợp với các món thanh vị như súp
              </li>
              <li>
                <span className="font-bold">Ít tanh</span>, giúp món ăn giữ được
                độ thơm nhẹ và dễ ăn
              </li>
              <li>
                <span className="font-bold">Tạo sợi trứng mềm mịn</span>, không
                bị bở hay vón khi nấu
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với các món đơn giản như súp trứng, chất lượng nguyên liệu sẽ ảnh
              hưởng khá rõ đến thành phẩm cuối cùng. Một quả trứng tươi ổn định
              giúp món ăn vừa đẹp mắt vừa tròn vị hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm súp trứng Pinky Egg
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              (Cho 2-3 người ăn)
            </h3>
            <ul className="list-inside list-disc space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>2-3 quả trứng gà Pinky Egg</li>
              <li>1 lít nước dùng gà hoặc nước lọc</li>
              <li>1 bắp ngô ngọt</li>
              <li>50g cà rốt</li>
              <li>50g nấm hương hoặc nấm kim châm</li>
              <li>2 muỗng canh bột bắp</li>
              <li>1 ít hành lá, ngò rí</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Gia vị:
            </h3>
            <ul className="list-inside list-disc space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Muối</li>
              <li>Tiêu</li>
              <li>Hạt nêm</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách nấu súp trứng Pinky Egg đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <ul className="list-inside  space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Ngô tách hạt, cà rốt cắt hạt lựu nhỏ.</li>
              <li>Nấm rửa sạch rồi cắt nhỏ hoặc xé vừa ăn.</li>
              <li>Đập trứng Pinky Egg ra tô, đánh nhẹ tay cho tan đều.</li>
              <li>Hòa tan bột bắp với một ít nước lọc và để riêng.</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Nấu phần nước súp
            </h3>
            <ul className="list-inside space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Cho nước dùng vào nồi rồi đun sôi.</li>
              <li>
                Thêm ngô, cà rốt và nấm vào nấu khoảng 5-7 phút đến khi nguyên
                liệu mềm và nước dùng có vị ngọt tự nhiên.
              </li>
              <li>Nêm gia vị vừa ăn.</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Tạo độ sánh và cho trứng vào
            </h3>
            <ul className="list-inside space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Đổ từ từ phần bột bắp đã hòa tan vào nồi, khuấy nhẹ để tạo độ
                sánh vừa phải.
              </li>
              <li>
                Sau đó hạ nhỏ lửa, từ từ cho phần trứng đã đánh vào theo vòng
                tròn.
              </li>
              <li>Dùng đũa khuấy nhẹ để tạo thành những sợi trứng mềm mịn</li>
              <li>
                Nhờ lòng đỏ đậm màu tự nhiên của Pinky Egg, phần súp sau khi
                hoàn thành sẽ có màu vàng đẹp mắt và hấp dẫn hơn.
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Hoàn thành món ăn
            </h3>
            <ul className="list-inside space-y-2 pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Khi súp đạt độ sánh mong muốn, nêm nếm lại cho vừa khẩu vị rồi
                tắt bếp.
              </li>
              <li>
                Rắc thêm hành lá, ngò rí và một ít tiêu xay để tăng hương thơm.
              </li>
              <li>
                Dùng nóng để cảm nhận rõ độ mềm mịn của trứng và vị ngọt thanh
                tự nhiên.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container90}
                alt="Súp trứng Pinky Egg - Món ăn nóng hổi, nhẹ bụng cho cả gia đình - hình 2"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thưởng thức
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Súp trứng ngon nhất khi dùng nóng, đặc biệt phù hợp cho bữa sáng
              nhẹ nhàng hoặc những ngày cần một món ăn thanh vị, dễ tiêu hóa.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ giúp món ăn ngon mắt hơn nhờ màu vàng óng đặc trưng,
              Pinky Egg của Mebi Farm còn là lựa chọn được nhiều gia đình yêu
              thích nhờ độ tươi ổn định, vị thơm béo nhẹ và sự an tâm khi sử
              dụng trong bữa ăn hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một món ăn đơn giản, nhanh gọn nhưng vẫn đủ chỉn chu để chăm chút
              cho bữa cơm nhà.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content90
