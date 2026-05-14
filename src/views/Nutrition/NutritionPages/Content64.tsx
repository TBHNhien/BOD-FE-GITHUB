'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content64 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 20)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container62.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng – Thực Phẩm Vàng Cho Sức Khỏe Mẹ Bầu Và Thai Nhi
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
                Tháng 10 18, 2025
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
              Trong suốt quá trình mang thai, dinh dưỡng đóng vai trò then chốt
              giúp mẹ bầu duy trì sức khỏe và hỗ trợ sự phát triển toàn diện của
              thai nhi. Một trong những thực phẩm giàu dinh dưỡng, tiện lợi và
              được khuyến khích sử dụng trong thai kỳ chính là trứng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ cung cấp năng lượng cần thiết cho mẹ, trứng còn mang lại
              nhiều lợi ích tuyệt vời cho sự phát triển của bé ngay từ những tuần
              đầu tiên trong bụng mẹ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Nguồn dinh dưỡng thiết yếu cho thai nhi
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là một trong những thực phẩm chứa hàm lượng dinh dưỡng cao
              và cân đối. Trong mỗi quả trứng có đầy đủ các chất cần thiết cho
              sự phát triển của thai nhi, bao gồm:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Protein và axit amin thiết yếu giúp xây dựng và phát triển các
                tế bào, mô, cơ quan của thai nhi.
              </li>
              <li>
                Choline đóng vai trò quan trọng trong sự phát triển não bộ và hệ
                thần kinh, đồng thời góp phần hỗ trợ khả năng ghi nhớ và học hỏi
                của trẻ sau khi chào đời.
              </li>
              <li>
                Vitamin A, D, E, B12 cùng các khoáng chất như sắt, canxi, kẽm
                giúp hỗ trợ phát triển hệ xương, hệ tim mạch, thị giác và tăng
                cường hệ miễn dịch cho bé ngay từ trong bụng mẹ.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc bổ sung trứng vào thực đơn hàng ngày sẽ giúp mẹ bầu đảm bảo
              cung cấp đủ dưỡng chất cho thai nhi phát triển khỏe mạnh.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Nguồn axit folic tự nhiên giúp phòng ngừa dị tật thai nhi
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Axit folic là vi chất cực kỳ quan trọng trong thai kỳ, đặc biệt
              trong 3 tháng đầu. Dưỡng chất này giúp ngăn ngừa các dị tật ống
              thần kinh và các bất thường về não bộ, tủy sống của thai nhi.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là một trong những nguồn thực phẩm tự nhiên có chứa axit
              folic, giúp mẹ bầu tăng cường sức khỏe thai nhi một cách an toàn
              và hiệu quả. Kết hợp trứng với các loại rau xanh và ngũ cốc nguyên
              cám sẽ giúp mẹ bầu bổ sung axit folic đầy đủ hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Dễ tiêu hóa, chế biến nhanh, phù hợp với mẹ bầu bận rộn
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong giai đoạn mang thai, nhiều mẹ bầu gặp phải các vấn đề về
              tiêu hóa hoặc ốm nghén, mệt mỏi. Trứng là thực phẩm dễ tiêu hóa,
              nhẹ bụng và dễ ăn, rất phù hợp trong giai đoạn này.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, trứng còn rất tiện lợi trong chế biến. Mẹ bầu có thể
              luộc, hấp, chiên, nướng hoặc kết hợp với nhiều món ăn khác chỉ
              trong vài phút. Đây là lựa chọn nhanh chóng, tiết kiệm thời gian
              nhưng vẫn đảm bảo cung cấp đủ dưỡng chất cho cả mẹ và bé.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Trứng Pinky Egg – chất lượng vì sức khỏe mẹ và bé
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hiểu được tầm quan trọng của dinh dưỡng trong thai kỳ, Mebi Farm
              cam kết mang đến những quả trứng sạch, chất lượng cao và an toàn
              cho mẹ bầu.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Quy trình sản xuất khép kín, đạt chuẩn an toàn thực phẩm.</li>
              <li>Gà được nuôi bằng thức ăn sạch, không kháng sinh, không chất tăng trưởng.</li>
              <li>
                Trứng được thu hoạch và bảo quản đúng quy trình, đảm bảo tươi
                mới và giữ nguyên hàm lượng dinh dưỡng.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng Pinky không chỉ là nguồn thực phẩm bổ dưỡng mà còn là sự lựa
              chọn tin cậy giúp mẹ bầu chăm sóc sức khỏe bản thân và thai nhi
              một cách toàn diện.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container62}
                alt="Trứng – Thực Phẩm Vàng Cho Sức Khỏe Mẹ Bầu Và Thai Nhi - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng không chỉ là một món ăn quen thuộc mà còn là nguồn dưỡng chất
              quý giá cho mẹ bầu và thai nhi. Việc bổ sung trứng đúng cách và
              thường xuyên sẽ hỗ trợ sự phát triển toàn diện của bé ngay từ
              trong bụng mẹ, từ trí não, xương khớp đến khả năng miễn dịch.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy lựa chọn trứng sạch, chất lượng cao như trứng Pinky để đảm bảo
              sức khỏe cho cả mẹ và bé trong suốt thai kỳ.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content64