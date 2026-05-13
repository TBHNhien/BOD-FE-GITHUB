'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content46 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 46)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container46.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được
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
                Tháng 12 15, 2025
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
              <span className="text-xs text-[#737373] md:text-sm">
                Admin
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Omurice – cơm trứng Nhật Bản là món ăn quen thuộc trong ẩm thực
              gia đình Nhật nhờ hương vị dễ ăn, hình thức bắt mắt và giá trị
              dinh dưỡng cân bằng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi kết hợp cùng trứng gà Pinky Egg – trứng sạch chuẩn Nhật,
              Omurice không chỉ ngon hơn mà còn đạt được độ mềm mịn, béo nhẹ và
              màu sắc hấp dẫn đúng chuẩn món Nhật ngay tại căn bếp gia đình.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao Omurice ngon hơn khi dùng Pinky Egg?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điểm khác biệt của Pinky Egg nằm ở chất lượng lòng đỏ và độ tươi
              của trứng. Lòng đỏ có màu cam tự nhiên, giúp lớp trứng khi tráng
              đạt độ vàng óng đẹp mắt, mềm mịn và không bị khô.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng tươi, sạch, không tanh nên rất phù hợp với cách chế biến
              trứng mỏng kiểu Nhật. Hương vị thanh nhẹ của trứng làm nổi bật
              phần cơm chiên sốt cà chua bên trong, trong khi độ béo đậm vừa
              phải của lòng đỏ tạo nên cảm giác tròn vị, dễ ăn nhưng vẫn đủ đậm
              đà.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg không chỉ là trứng sạch mà còn được xem như linh hồn
              giúp món Omurice giữ trọn tinh thần ẩm thực Nhật Bản tinh tế, cân
              bằng và tự nhiên.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu
            </h2>

            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>3 trứng gà Pinky Egg</li>
              <li>2 chén cơm trắng</li>
              <li>150g ức gà hoặc thịt nguội tùy chọn</li>
              <li>1/2 củ hành tây băm</li>
              <li>5-6 muỗng canh sốt cà chua</li>
              <li>Bơ hoặc dầu ăn</li>
              <li>Gia vị: muối, tiêu, bột nêm</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container46}
                alt="Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm Omurice chuẩn Nhật
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              1. Làm phần cơm chiên
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phi thơm hành tây với bơ hoặc dầu ăn cho dậy mùi. Cho ức gà vào
              xào đến khi săn lại, sau đó cho cơm trắng và sốt cà chua vào đảo
              đều.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nêm muối, tiêu vừa ăn và xào đến khi cơm thấm đều màu đỏ, hạt cơm
              tơi và thơm.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container46}
                alt="Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được - Hình 2"
                priority
                width={576}
                height={324}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              2. Chuẩn bị phần trứng
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đánh tan 2 quả trứng Pinky Egg cùng một chút muối. Làm nóng chảo,
              cho một lớp bơ mỏng rồi đổ trứng vào, tráng nhanh tay để trứng
              chín vừa, mềm mượt và không bị khô.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container46}
                alt="Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được - Hình 3"
                priority
                width={576}
                height={324}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              3. Bọc cơm
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi mặt trứng vừa se nhưng vẫn còn độ mềm, cho phần cơm chiên vào
              giữa. Nhẹ tay gấp hai mép trứng để bọc trọn phần cơm, lắc nhẹ
              chảo để tạo hình Omurice đẹp mắt.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri4Container46}
                alt="Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được - Hình 4"
                priority
                width={576}
                height={324}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              4. Hoàn thiện món ăn
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lật Omurice ra đĩa, rưới thêm sốt cà chua hoặc mayonnaise lên mặt.
              Có thể trang trí bằng hành lá, tiêu xay hoặc rau mùi để món ăn
              thêm hấp dẫn.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri5Container46}
                alt="Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được - Hình 5"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thưởng thức Omurice chuẩn Nhật với Pinky Egg
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi cắt vào phần trứng, lớp vỏ vàng mềm tan nhẹ nhàng, hòa quyện
              cùng cơm chiên thơm bơ và sốt cà chua chua ngọt.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ Pinky Egg mang lại độ béo dịu và màu sắc bắt mắt, khiến
              món Omurice trở nên cuốn hút ngay từ miếng đầu tiên.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Omurice với Pinky Egg phù hợp cho bữa sáng, bữa trưa hoặc bữa ăn
              nhẹ cho cả gia đình, kể cả trẻ nhỏ – tiện lợi, ngon miệng và đủ
              chất.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri6Container46}
                alt="Omurice Pinky Egg – Cơm trứng Nhật Bản ngon chuẩn vị, ai cũng làm được - Hình 6"
                priority
                width={576}
                height={324}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy thử vào bếp cùng Pinky Egg để cảm nhận sự khác biệt của món
              Omurice chuẩn Nhật ngay tại nhà.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content46