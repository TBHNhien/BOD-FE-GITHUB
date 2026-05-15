'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content83 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 83)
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
        {/* Tiêu đề & Thông tin chung */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Ăn Trứng Mỗi Ngày: Điều Gì Xảy Ra Với Cơ Thể?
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là một trong những thực phẩm bổ dưỡng và dễ chế biến nhất.
              Tuy nhiên, liệu việc{' '}
              <span className="font-bold">ăn trứng mỗi ngày</span> có thực sự
              tốt cho sức khỏe? Dưới đây là những tác động của việc tiêu thụ
              trứng hàng ngày đến cơ thể – cả mặt tích cực lẫn điều cần lưu ý.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Tăng Khối Lượng Cơ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo <span className="font-bold">Verywell Health</span>, cơ thể
              cần protein để xây dựng và duy trì cơ bắp. Trứng là nguồn protein
              hoàn chỉnh, giàu axit amin thiết yếu, choline, selen và vitamin
              nhóm B.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Khi kết hợp với chế độ tập luyện sức mạnh, việc ăn trứng – đặc
                biệt là ăn cả quả – có thể giúp tăng khối lượng cơ hiệu quả.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Giảm Nguy Cơ Mắc Bệnh Mạn Tính
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chứa các chất chống oxy hóa như lutein và zeaxanthin, giúp{' '}
              <span className="font-bold">trung hòa gốc tự do</span> – tác nhân
              gây tổn thương tế bào và liên quan đến các bệnh như:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tiểu đường</li>
              <li>Ung thư</li>
              <li>Bệnh tim mạch</li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              ⇒ Việc bổ sung trứng vào thực đơn có thể hỗ trợ giảm nguy cơ mắc
              bệnh mạn tính.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Giảm Viêm Nhiễm Trong Cơ Thể
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các dưỡng chất và chất chống oxy hóa trong trứng giúp{' '}
              <span className="font-bold">giảm dấu hiệu viêm</span>, đặc biệt
              nếu ăn cả lòng đỏ. Một số nghiên cứu cho thấy những người ăn trứng
              hàng ngày có chỉ số viêm thấp hơn so với người không ăn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Hỗ Trợ Quá Trình Giảm Cân
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng có hàm lượng protein cao nhưng lại ít calo, giúp bạn{' '}
              <span className="font-bold">cảm thấy no lâu hơn</span> và giảm cảm
              giác thèm ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              ⇒ Một nghiên cứu cho thấy: người ăn trứng vào bữa sáng có lượng
              hormone ghrelin (gây đói) thấp hơn và tiêu thụ ít calo hơn trong
              ngày so với người ăn yến mạch.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Giảm Nguy Cơ Đột Quỵ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một phân tích tổng hợp từ nhiều nghiên cứu cho thấy:{' '}
              <span className="font-bold">ăn một quả trứng mỗi ngày</span> có
              thể giúp giảm nguy cơ đột quỵ và đau tim.
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Tuy nhiên, kết quả vẫn còn tranh cãi – một số nghiên cứu không tìm
              thấy mối liên hệ rõ ràng giữa việc ăn trứng và bệnh tim.
            </p>

            <div className="flex w-full justify-center py-4">
              <Image
                src={appImages.nutri1Container65}
                alt="Trứng gà Pinky Egg dinh dưỡng cao - Hình 1"
                width={533}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              6. Vấn Đề Cholesterol
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng có chứa lượng cholesterol cao – khoảng{' '}
              <span className="font-bold">207mg/quả</span>, tập trung chủ yếu ở
              lòng đỏ. Tuy nhiên:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Nhiều nghiên cứu{' '}
                <span className="font-bold">không chứng minh</span> mối liên hệ
                trực tiếp giữa ăn trứng và tăng cholesterol xấu (LDL).
              </li>
              <li>
                Trứng có thể{' '}
                <span className="font-bold">tăng cholesterol tốt (HDL)</span>,
                hỗ trợ bảo vệ tim mạch.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Hồ Sơ Dinh Dưỡng Của Một Quả Trứng Lớn
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300 text-sm md:text-base">
                <thead>
                  <tr className="bg-orange-100">
                    <th className="border border-gray-300 p-2 text-left md:p-3">
                      Thành phần
                    </th>
                    <th className="border border-gray-300 p-2 text-left md:p-3">
                      Hàm lượng
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Năng lượng
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      74 kcal
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Protein
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">6g</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Chất béo
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">5g</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Cholesterol
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      207 mg
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">Canxi</td>
                    <td className="border border-gray-300 p-2 md:p-3">24 mg</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Choline
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      169 mg
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Vitamin A
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      91 mcg
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-2 md:p-3">
                      Vitamin D
                    </td>
                    <td className="border border-gray-300 p-2 md:p-3">
                      50 mcg
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border-l-4 border-[#EB5E25] bg-[#F8F9FA] p-6 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-xl">
              ✅ Kết Luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc ăn trứng mỗi ngày có thể mang lại nhiều lợi ích về sức khỏe,
              đặc biệt là cho:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Người tập luyện thể thao</li>
              <li>Người đang giảm cân</li>
              <li>Người muốn cải thiện sức khỏe tim mạch và thị lực</li>
            </ul>
            <p className="mt-2 text-sm italic leading-5 text-gray-600 md:text-base md:leading-6">
              Tuy nhiên, với những người có bệnh nền liên quan đến tim mạch,
              cholesterol, nên cẩn trọng và tham khảo chuyên gia dinh dưỡng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Gợi ý: Để hấp thu tối đa dinh dưỡng từ trứng, hãy:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Ưu tiên trứng luộc hoặc ốp la ít dầu.</li>
              <li>Hạn chế chiên trứng với nhiều bơ hoặc dầu mỡ.</li>
              <li>Chọn trứng sạch, có nguồn gốc rõ ràng.</li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content83
