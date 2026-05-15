'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content84 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 84)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container84.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Tiêu đề & Thông tin chung */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            9 Lợi Ích Bất Ngờ Khi Ăn Trứng Vào Buổi Sáng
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
                Tháng 09 17, 2025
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng từ lâu đã được biết đến là một thực phẩm giàu dinh dưỡng,
              chứa nhiều protein chất lượng cao, các axit amin thiết yếu và các
              vi chất quan trọng. Không chỉ đơn thuần là món ăn quen thuộc trong
              bữa sáng, trứng còn mang lại nhiều lợi ích bất ngờ cho sức khỏe
              nếu được sử dụng đúng cách. Dưới đây là 9 lý do vì sao bạn nên bắt
              đầu ngày mới với một quả trứng!
            </p>

            <div className="flex w-full justify-center py-2">
              <Image
                src={appImages.nutri1Container84}
                alt="9 Lợi Ích Bất Ngờ Khi Ăn Trứng Vào Buổi Sáng - Hình 1"
                width={400}
                height={400}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                1. Tốt cho Sức Khỏe Não Bộ
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Trứng chứa <span className="font-semibold">choline</span> – một
                dưỡng chất thiết yếu giúp hình thành các chất dẫn truyền thần
                kinh, hỗ trợ cải thiện trí nhớ và tăng cường chức năng nhận
                thức. Ăn trứng vào buổi sáng giúp bạn giữ được sự tỉnh táo, tập
                trung và nâng cao hiệu suất làm việc suốt cả ngày.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                2. Cung Cấp Protein Chất Lượng Cao
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Trứng là nguồn protein hoàn chỉnh, cung cấp đầy đủ các axit amin
                cần thiết cho cơ thể. Bữa sáng với trứng giúp duy trì năng lượng
                ổn định, tăng cảm giác no và phòng tránh nguy cơ suy dinh dưỡng,
                đặc biệt là ở trẻ em và người già.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                3. Hỗ Trợ Ngừa Bệnh Tim Mạch
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Mặc dù trứng có chứa cholesterol, nhưng nhiều nghiên cứu cho
                thấy chúng không làm tăng cholesterol xấu trong máu như từng lo
                ngại. Thay vào đó, ăn trứng điều độ còn giúp cân bằng lipid máu
                và giảm nguy cơ mắc các bệnh tim mạch.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                4. Bảo Vệ Gan
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                <span className="font-semibold">Lecithin</span> trong lòng đỏ
                trứng giúp tái tạo tế bào gan và hỗ trợ chức năng gan. Đồng
                thời, protein trong trứng góp phần phục hồi các tổn thương tế
                bào, tăng cường khả năng chuyển hóa và bảo vệ gan khỏi tác nhân
                gây hại.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                5. Tăng Cường Thị Lực
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Trứng chứa lutein và zeaxanthin – hai chất chống oxy hóa giúp
                bảo vệ mắt khỏi tia UV và nguy cơ thoái hóa điểm vàng, đục thủy
                tinh thể. Đây là thực phẩm lý tưởng cho người làm việc nhiều với
                máy tính như dân văn phòng, học sinh và sinh viên.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                6. Cải Thiện Tình Trạng Suy Dinh Dưỡng
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Lòng trắng trứng giàu vitamin A, nhóm B, canxi, phốt pho và sắt
                – những dưỡng chất cần thiết cho quá trình trao đổi chất và phát
                triển cơ thể. Bữa sáng có trứng giúp cung cấp năng lượng dồi dào
                và duy trì hoạt động bình thường của các cơ quan.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                7. Làm Đẹp Da, Giảm Đốm Đồi Mồi
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Lecithin trong trứng không chỉ tốt cho gan mà còn hỗ trợ nuôi
                dưỡng da từ bên trong. Ăn trứng đều đặn giúp cải thiện kết cấu
                da, giảm sắc tố và đốm đồi mồi, đồng thời tăng khả năng phục hồi
                da.
              </p>
              <div className="flex w-full flex-col items-center gap-2 py-4">
                <Image
                  src={appImages.nutri2Container84}
                  alt="Nhân viên Mebi Farm đang thực hiện đóng gói trứng gà Pinky Egg - Hình 2"
                  width={300}
                  height={450}
                  className="rounded-lg shadow-sm"
                />
                <span className="text-xs italic text-gray-500">
                  Nhân viên Mebi Farm đóng gói trứng gà Pinky Egg sạch
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                8. Hỗ Trợ Giảm Cân
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Ăn trứng vào bữa sáng giúp bạn giảm cảm giác thèm ăn, từ đó kiểm
                soát lượng calo tiêu thụ trong ngày. Nhờ hàm lượng protein cao,
                trứng là lựa chọn lý tưởng cho người đang theo chế độ ăn kiêng.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                9. Giúp No Lâu và Giảm Cảm Giác Đói
              </h3>
              <p className="pl-2 text-sm leading-5 md:text-base md:leading-6">
                Các nghiên cứu cho thấy những người ăn trứng vào bữa sáng cảm
                thấy no lâu hơn, ít ăn vặt hơn trong suốt buổi sáng và tiêu thụ
                ít calo hơn vào bữa trưa. Điều này giúp kiểm soát cân nặng và
                duy trì mức đường huyết ổn định.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết Luận
            </h2>
            <p className="text-sm font-medium leading-5 md:text-base md:leading-6">
              Thói quen ăn trứng vào buổi sáng không chỉ cung cấp năng lượng mà
              còn mang lại nhiều lợi ích cho sức khỏe tổng thể, từ não bộ, tim
              mạch cho đến làn da và vóc dáng. Hãy bắt đầu ngày mới một cách
              thông minh và dinh dưỡng với một quả trứng!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content84
