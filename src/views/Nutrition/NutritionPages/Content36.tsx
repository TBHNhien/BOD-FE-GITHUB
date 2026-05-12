'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content36 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 21)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container36.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên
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
                Tháng 1 05, 2026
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
              Trứng gà chiên lá lốt là món ăn quen thuộc, dễ làm và rất phù hợp để bổ sung vào thực đơn khi thời tiết trở lạnh. Bởi lúc này, nhiều người trung niên và lớn tuổi thường cảm thấy cơ thể “khó chịu” hơn: khớp cứng, mỏi lưng, tê tay chân, nhất là vào buổi sáng sớm hoặc sau khi ngồi lâu. Bên cạnh việc vận động nhẹ nhàng và nghỉ ngơi đúng giờ, việc duy trì món ăn này trong bữa ăn hằng ngày có thể giúp cơ thể ấm hơn và dễ chịu hơn.            </p>
          </div>
          <div className="flex w-full justify-center">
            <Image
                src={appImages.nutri1Container36}
                alt="Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên - Hình 1"
                priority
                width={576}
                height={490}
                className='rounded-lg'
              />
          </div>
            <p className='text-sm leading-5 md:text-base md:leading-6'>
              Điểm hay của món ăn này nằm ở sự kết hợp đơn giản mà hợp lý. Lá lốt theo kinh nghiệm dân gian và Đông y có tính ấm, thường được dùng trong bữa ăn để hỗ trợ làm ấm cơ thể và giảm cảm giác đau mỏi do lạnh. Trứng gà lại giàu dinh dưỡng, giúp bồi bổ thể lực, tăng chất đạm, hỗ trợ cơ bắp và sức khỏe tổng thể. Khi cơ bắp khỏe hơn, cơ thể vận động nhẹ nhàng hơn, khớp cũng bớt gánh nặng.
            </p>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
             Nguyên liệu
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điểm hấp dẫn của món ăn này nằm ở sự kết hợp rất hài hòa:
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>5 quả trứng gà Pinky Egg</li>
              <li>1 nắm lá lốt tươi</li>
              <li>Gia vị: muối <em>hoặc</em> nước mắm</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container36}
                alt="Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên - Hình 2"
                priority
                width={576}
                height={490}
                className='rounded-lg'
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
             Các bước làm trứng gà chiên lá lốt
            </h2>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 1: Sơ chế lá lốt và trứng gà</h3>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Rửa sạch lá lốt, để ráo.</li>
              <li>Bỏ cuống già, thái nhỏ vừa ăn.</li>
              <li>Đập 5 trứng Pinky Egg vào bát.</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                  src={appImages.nutri3Container36}
                  alt="Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên - Hình 3"
                  priority
                  width={576}
                  height={490}
                  className='rounded-lg'
              />
            </div>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 2: Đánh trứng</h3>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
             <li>Nêm 1 ít muối <em>hoặc</em> ½–1 thìa cà phê nước mắm.</li>
             <li>Cho lá lốt vào, đánh đều 15–20 giây cho quyện.</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                  src={appImages.nutri4Container36}
                  alt="Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên - Hình 4"
                  priority
                  width={576}
                  height={490}
                  className='rounded-lg'
              />
            </div>
            <h3 className="text-base font-bold leading-7 md:text-xl md:leading-8">Bước 3: Chiên trứng vừa chín tới</h3>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Làm nóng chảo, cho ít dầu.</li>
              <li>Đổ hỗn hợp trứng vào, để lửa nhỏ–vừa.</li>
              <li>Khi mặt dưới se lại, trở mặt/gập đôi, chiên thêm 30–60 giây.</li>
              <li>Tắt bếp khi trứng vừa chín (vàng nhẹ, còn độ mềm).</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                  src={appImages.nutri5Container36}
                  alt="Trứng gà chiên lá lốt – Món ăn quen thuộc giúp giảm đau mỏi xương khớp tự nhiên - Hình 5"
                  priority
                  width={576}
                  height={490}
                  className='rounded-lg'
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần trứng gà Pinky Egg kết hợp với lá lốt, bạn đã có thể chuẩn bị một món ăn thơm ấm, dễ làm, hợp cơm và rất phù hợp để duy trì trong bữa cơm gia đình. Vị béo mềm của trứng hoà cùng hương lá lốt đặc trưng tạo cảm giác ấm bụng rõ rệt, nhất là vào những ngày trời trở lạnh khiến cơ thể dễ mỏi nhức, tê tay chân hay cứng khớp. Đây cũng là lựa chọn nhẹ nhàng để bạn chăm sóc sức khỏe từ những thói quen nhỏ: ăn đúng bữa, ăn nóng ấm, bổ sung dinh dưỡng đều đặn—vừa ngon miệng, vừa giúp cơ thể dễ chịu.            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content36
