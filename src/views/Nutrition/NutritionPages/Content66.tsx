'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content66 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 66)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container65.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Bổ sung DHA, Choline từ trứng cho bé yêu phát triển trí não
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
                Tháng 10 16, 2025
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
              Trong những năm đầu đời, dinh dưỡng đóng vai trò vô cùng quan
              trọng trong việc phát triển trí não của trẻ nhỏ. Ngoài sữa mẹ,
              một trong những thực phẩm tự nhiên, dễ tìm và giàu dưỡng chất cho
              não bộ chính là trứng gà sạch.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy vì sao trứng lại được gọi là “siêu thực phẩm” cho trí tuệ của
              bé? Hãy cùng khám phá!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng gà – Nguồn Choline tự nhiên dồi dào
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Choline là một vi chất dinh dưỡng thiết yếu cho sự phát triển não
              bộ và trí nhớ. Theo các chuyên gia dinh dưỡng, mỗi quả trứng gà có
              thể chứa khoảng 125mg choline, đáp ứng khoảng 25% nhu cầu hàng
              ngày của trẻ nhỏ.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Lợi ích của choline đối với bé
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hỗ trợ phát triển cấu trúc tế bào não.</li>
              <li>Tăng khả năng ghi nhớ và học hỏi.</li>
              <li>
                Góp phần hình thành chất dẫn truyền thần kinh acetylcholine.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt, choline từ trứng sạch có khả năng hấp thu cao và không
              chứa dư lượng kháng sinh hay chất tăng trưởng, đảm bảo an toàn cho
              hệ tiêu hóa còn non nớt của bé.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. DHA trong trứng – Dưỡng chất “vàng” cho trí não và thị lực
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              DHA là một loại axit béo omega-3 cực kỳ quan trọng trong giai đoạn
              đầu đời, giúp:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Phát triển não bộ và võng mạc mắt.</li>
              <li>Cải thiện sự tập trung và khả năng nhận thức.</li>
              <li>Giảm nguy cơ chậm phát triển trí tuệ ở trẻ.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mặc dù DHA thường được biết đến nhiều trong cá béo như cá hồi hay
              cá thu, trứng gà – đặc biệt là trứng gà sạch từ gà nuôi ăn tự
              nhiên – cũng là nguồn bổ sung DHA lý tưởng và tiện lợi cho bữa ăn
              hằng ngày của bé.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Vì sao nên chọn trứng gà sạch cho bé?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hiện nay, không ít loại trứng trên thị trường có thể chứa dư lượng
              kháng sinh hoặc hormone tăng trưởng, ảnh hưởng đến hệ miễn dịch và
              tiêu hóa của trẻ nhỏ, đặc biệt là trẻ dưới 3 tuổi.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch từ các trang trại uy tín thường có đặc điểm:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Gà nuôi thả tự nhiên, ăn ngũ cốc và rau củ.</li>
              <li>Không dùng kháng sinh, không chất tăng trưởng.</li>
              <li>
                Được kiểm định chất lượng và đảm bảo vệ sinh an toàn thực phẩm.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container65}
                alt="Bổ sung DHA, Choline từ trứng cho bé yêu phát triển trí não - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Gợi ý cách chế biến trứng sạch cho bé yêu
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi bé bắt đầu ăn dặm từ 6 tháng tuổi trở lên, mẹ có thể sử dụng
              trứng sạch để chế biến nhiều món ngon và dễ ăn như:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Cháo trứng bí đỏ thơm ngon, bổ dưỡng.</li>
              <li>Trứng hấp rau củ mềm và dễ tiêu hóa.</li>
              <li>Canh trứng cà chua cho bé từ 12 tháng tuổi trở lên.</li>
              <li>
                Trứng luộc lòng đào cho bé lớn hơn để giữ tối đa dưỡng chất.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu ý: Nên bắt đầu cho bé ăn từ lòng đỏ trước, sau đó mới ăn cả
              quả để theo dõi phản ứng dị ứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ với 1 quả trứng sạch mỗi ngày, mẹ đã giúp bé bổ sung nguồn
              choline và DHA tự nhiên, hỗ trợ trí não phát triển toàn diện ngay
              từ những năm đầu đời.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy chọn trứng gà sạch – không chỉ là lựa chọn an toàn mà còn là
              món quà trí tuệ mẹ dành cho con yêu.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content66