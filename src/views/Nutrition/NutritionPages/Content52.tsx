'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content52 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 52)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container52.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste Ngon Đúng Điệu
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
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà Pinky Egg được nuôi theo tiêu chuẩn Nhật Bản, nổi bật với
              lòng đỏ đậm màu, vị béo thơm và độ tươi cao. Một trong những cách
              chế biến giúp giữ trọn hương vị tự nhiên của Pinky Egg chính là{' '}
              <span className="font-bold">
                phương pháp ủ nước nóng (Lascot)
              </span>{' '}
              — không cần bếp, không mất thời gian nhưng vẫn mang lại thành phẩm
              mềm sánh, lòng đỏ dẻo béo. Phương pháp này phù hợp cho những ai
              thích trứng chín tới, lòng đỏ sệt và giàu dinh dưỡng. Hãy cùng
              thực hiện ngay tại nhà chỉ với vài bước đơn giản.
            </p>
          </div>

          {/* Nguyên liệu & Dụng cụ */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu &amp; Dụng cụ
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng gà <span className="font-bold">Pinky Egg</span> (1–5 quả)
              </li>
              <li>
                Nước nóng khoảng <span className="font-bold">90–95°C</span> (có
                thể lấy nước nóng ở bình nước nóng lạnh)
              </li>
              <li>Bình giữ nhiệt hoặc tô/chén có nắp đậy</li>
            </ul>
          </div>

          {/* Hướng dẫn */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Hướng dẫn thực hiện
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Rửa sạch trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Rửa nhẹ nhàng dưới vòi nước để loại bỏ bụi bẩn trên vỏ trứng, giúp
              đảm bảo an toàn vệ sinh trong quá trình ủ.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Cho trứng vào bình giữ nhiệt hoặc tô/chén
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặt trứng vào bình giữ nhiệt. Nếu không có bình, bạn có thể dùng
              tô/chén và đậy nắp bằng đĩa để giữ nhiệt.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Đổ nước nóng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Rót nước nóng 90–95°C vào bình sao cho nước ngập toàn bộ trứng.
              Lưu ý không dùng nước sôi 100°C để tránh trứng bị chín quá nhanh
              hoặc nứt vỏ.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Ủ trứng trong 10 phút
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đậy nắp và ủ trứng trong{' '}
              <span className="font-bold">10 phút</span>. Đây là khoảng thời
              gian lý tưởng giúp trứng đạt độ chín Lascot — lòng trắng mềm nhẹ,
              lòng đỏ sệt và béo.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 5 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 5: Hoàn thành món trứng Lascot chuẩn Pinky Egg
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau 10 phút, lấy trứng ra và bóc vỏ. Bạn sẽ có ngay món{' '}
              <span className="font-bold">trứng Lascot</span> thơm béo, mềm mịn,
              giữ trọn hương vị tự nhiên của trứng Pinky Egg.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container52}
                alt="Hướng Dẫn 5 Bước Ủ Nước Nóng Làm Trứng Gà Lacoste - Hình 5"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Có thể thưởng thức kèm với:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Muối cỏ</li>
              <li>Muối tiêu chanh</li>
              <li>Muối hải sản</li>
              <li>Ăn kèm cơm trắng, salad hoặc mì ý</li>
            </ul>

            {/* Mẹo */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo để món trứng Lascot hoàn hảo hơn
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Dùng trứng Pinky Egg để hạn chế mùi tanh và giữ được độ sánh béo
                tự nhiên.
              </li>
              <li>
                Để trứng ở nhiệt độ phòng trước khi ủ để giúp trứng chín đều.
              </li>
              <li>Thích lòng đỏ lỏng hơn → giảm còn khoảng 9 phút.</li>
              <li>Muốn lòng đỏ đặc hơn → tăng lên 12–13 phút.</li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content52
