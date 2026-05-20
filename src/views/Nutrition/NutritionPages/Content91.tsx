'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content91 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 91)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container91.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Cách làm trứng chiên nước mắm Pinky Egg - Món ngon đơn giản nhưng
            cực hao cơm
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
                Tháng 05 18, 2026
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
            {/* Intro */}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Có những ngày chỉ cần một món ăn đơn giản nhưng đủ đậm đà là đã
              khiến bữa cơm trở nên ngon miệng hơn rất nhiều. Trứng chiên nước
              mắm là món quen thuộc được nhiều gia đình yêu thích nhờ cách làm
              nhanh gọn, nguyên liệu đơn giản nhưng hương vị lại vô cùng bắt
              cơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những quả trứng vàng óng được chiên nhẹ bên ngoài, sau đó áo đều
              trong lớp sốt nước mắm mặn ngọt hài hòa, thơm nhẹ mùi tỏi và hành
              lá khiến món ăn vừa bắt mắt vừa hấp dẫn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container91}
                alt="Cách làm trứng chiên nước mắm Pinky Egg - Hình 1"
                width={576}
                height={324}
                priority
                className="rounded-lg"
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi sử dụng{' '}
              <span className="font-bold">
                trứng gà Pinky Egg - trứng sạch từ Mebi Farm
              </span>
              , món ăn càng ngon hơn nhờ lòng đỏ đậm màu tự nhiên, vị béo thanh
              nhẹ và kết cấu mềm mịn, giúp trứng sau khi chế biến vẫn giữ được
              độ ngon mà không bị khô.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Vì sao Pinky Egg */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng chiên nước mắm &ldquo;hợp&rdquo; Pinky Egg?
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Lòng đỏ đậm màu tự nhiên</strong>, giúp món ăn lên màu
                vàng óng đẹp mắt
              </li>
              <li>
                <strong>Vị béo thanh nhẹ</strong>, kết hợp hài hòa cùng nước mắm
                đậm đà
              </li>
              <li>
                <strong>Trứng tươi, không tanh</strong>, phù hợp cho món chiên
                và rim sốt
              </li>
              <li>
                <strong>Kết cấu mềm mịn</strong>, không bị khô hay bở khi áo sốt
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với những món ăn đơn giản như trứng chiên nước mắm, nguyên liệu
              tươi và ổn định sẽ giúp món ăn hấp dẫn hơn rõ rệt.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Nguyên liệu */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu cho món trứng chiên nước mắm Pinky Egg
            </h2>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              (Khẩu phần: 2-3 người)
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>6-8 quả trứng gà Pinky Egg</li>
              <li>2 muỗng nước mắm ngon</li>
              <li>1 muỗng đường</li>
              <li>1/2 muỗng tiêu</li>
              <li>2 tép tỏi băm</li>
              <li>1 quả ớt băm nhỏ</li>
              <li>Hành lá tùy khẩu vị</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Cách làm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng chiên nước mắm Pinky Egg
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Luộc trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho trứng Pinky Egg vào nồi nước và luộc khoảng 6-8 phút.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là khoảng thời gian phù hợp để lòng đỏ đạt độ dẻo ngon vừa
              phải.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi luộc xong, vớt trứng ra và bóc vỏ nhẹ nhàng.
            </p>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Chiên trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm nóng chảo với một ít dầu ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho trứng đã bóc vỏ vào chiên trên lửa vừa đến khi bề mặt vàng nhẹ
              và hơi xém đều các mặt.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần chiên quá lâu để giữ phần trứng bên trong mềm hơn.
            </p>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Làm sốt nước mắm
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phi thơm tỏi và ớt băm. Cho vào chảo:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>2 muỗng nước mắm</li>
              <li>1 muỗng đường</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khuấy đều đến khi hỗn hợp tan hoàn toàn vàhơi sánh lại.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phần sốt nên có vị mặn ngọt hài hòa, thơm nhẹ và không quá gắt.
            </p>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Áo trứng và hoàn thành
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho trứng đã chiên vào chảo sốt.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đảo đều nhẹ tay để phần sốt áo quanh bề mặt trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Rắc thêm hành lá rồi tắt bếp.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn ngon nhất khi dùng nóng cùng cơm trắng.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container91}
                alt="Cách làm trứng chiên nước mắm Pinky Egg - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Mẹo nhỏ */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo nhỏ để món ăn ngon hơn
            </h2>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chiên trứng sau khi luộc giúp bề mặt vàng óng và thấm sốt ngon
                hơn
              </li>
              <li>Không chiên quá lâu để tránh trứng bị khô</li>
              <li>Có thể điều chỉnh lượng ớt tùy khẩu vị</li>
              <li>Dùng trứng tươi giúp món ăn mềm và thơm hơn</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chiên nước mắm là món ăn đơn giản nhưng luôn có sức hút
              riêng nhờ hương vị đậm đà, thơm ngon và cực kỳ bắt cơm. Chỉ với
              vài nguyên liệu quen thuộc cùng cách làm nhanh gọn, bạn đã có thể
              chuẩn bị một món ăn hấp dẫn cho những ngày không có nhiều thời
              gian vào bếp.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thử ngay{' '}
              <span className="font-bold">Pinky Egg của Mebi Farm</span> - với
              lòng đỏ đậm màu tự nhiên, vị béo thanh nhẹ và độ tươi ổn định -
              giúp món ăn thêm ngon mắt và tròn vị hơn trong từng bữa ăn thường
              ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content91
