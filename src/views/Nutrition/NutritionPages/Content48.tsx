'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content48 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 48)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container48.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Hướng dẫn làm cơm tôm phủ trứng chuẩn ngon với Pinky Egg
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
                Tháng 12 08, 2025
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
              Cơm tôm phủ trứng là lựa chọn tuyệt vời nếu bạn đang tìm một món
              ăn vừa đẹp mắt, dễ làm lại tràn đầy dưỡng chất cho cả gia đình.
              Lớp trứng vàng óng mềm mịn từ Pinky Egg – trứng chuẩn Nhật của
              Mebi Farm – hòa quyện cùng tôm tươi ngọt và cơm nóng dẻo, tạo nên
              hương vị hài hòa, bổ dưỡng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn không chỉ hấp dẫn mà còn cung cấp nguồn protein, omega và
              vitamin tự nhiên rất tốt cho sức khỏe. Để làm được món cơm tôm phủ
              trứng, bạn hãy làm theo 5 bước sau nhé.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 1: Chuẩn bị nguyên liệu
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>4 quả Pinky Egg</li>
              <li>6-8 con tôm tươi, bóc vỏ và rửa sạch</li>
              <li>2 bát cơm trắng</li>
              <li>1 muỗng bơ hoặc dầu ăn</li>
              <li>Gia vị: muối, tiêu, nước mắm hoặc nước tương</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container48}
                alt="Hướng dẫn làm cơm tôm phủ trứng chuẩn ngon với Pinky Egg - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 2: Xào tôm
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Ướp tôm nhanh với chút muối và tiêu.</li>
              <li>
                Làm nóng chảo, cho ít dầu hoặc bơ vào và xào tôm trên lửa vừa
                đến khi tôm chuyển màu cam hồng.
              </li>
              <li>Gắp tôm ra để riêng.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container48}
                alt="Hướng dẫn làm cơm tôm phủ trứng chuẩn ngon với Pinky Egg - Hình 2"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 3: Chiên cơm
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Dùng lại chảo vừa xào tôm, cho cơm vào đảo nhẹ để cơm nóng đều
                và thấm vị.
              </li>
              <li>Nêm một ít nước mắm hoặc nước tương nếu thích.</li>
              <li>Múc cơm ra đĩa, nén nhẹ để tạo thành hình.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container48}
                alt="Hướng dẫn làm cơm tôm phủ trứng chuẩn ngon với Pinky Egg - Hình 3"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 4: Làm trứng phủ mềm mịn
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đập 3 quả Pinky Egg vào tô, nêm nhẹ muối rồi khuấy đều.</li>
              <li>Làm nóng chảo chống dính, cho một ít bơ vào cho thơm.</li>
              <li>
                Đổ trứng vào và đảo nhẹ tay 20-30 giây đến khi trứng sánh mềm,
                chín khoảng 70%.
              </li>
              <li>Rải tôm xào lên phần trứng phủ và tắt bếp.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri4Container48}
                alt="Hướng dẫn làm cơm tôm phủ trứng chuẩn ngon với Pinky Egg - Hình 4"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 5: Hoàn thiện món ăn
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trình bày cơm ra đĩa, phủ lớp tôm trứng mềm mịn lên trên và trang
              trí thêm dưa leo, cà chua để ăn kèm. Món cơm tôm phủ trứng sẽ
              thơm ngon, đẹp mắt và đủ chất hơn cho bữa ăn gia đình.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri5Container48}
                alt="Hướng dẫn làm cơm tôm phủ trứng chuẩn ngon với Pinky Egg - Hình 5"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cơm tôm phủ trứng Pinky Egg ngon tròn vị
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng Pinky Egg của Mebi Farm không chỉ giúp món ăn trở nên hấp
              dẫn hơn với màu vàng óng và độ mềm mịn đặc trưng, mà còn mang đến
              nguồn dinh dưỡng an toàn, giàu protein và vitamin cho cả gia đình.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Từ những bữa trưa nhanh gọn đến bữa tối ấm cúng, món cơm tôm phủ
              trứng làm từ trứng gà Pinky Egg luôn đảm bảo sự tiện lợi, thơm
              ngon và tròn vị. Vừa đẹp mắt, vừa giàu dưỡng chất, lại cực kỳ dễ
              chế biến, đây chính là lựa chọn hoàn hảo cho những ngày bận rộn
              nhưng vẫn muốn chuẩn bị một bữa ăn chất lượng cho người thân.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content48