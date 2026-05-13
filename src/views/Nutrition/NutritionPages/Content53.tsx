'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content53 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 53)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri3Container32.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Header Section */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng gà – Thực phẩm vàng cho thị lực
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
                Tháng 12 20, 2025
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

        {/* Content Section */}
        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong chế độ dinh dưỡng hằng ngày, trứng gà luôn là thực phẩm quen
              thuộc nhờ dễ chế biến, giàu dưỡng chất và phù hợp với mọi độ tuổi.
              Tuy nhiên, ít người biết rằng{' '}
              <strong>
                trứng gà là một trong những nguồn thực phẩm thiên nhiên tốt nhất
                cho sức khỏe mắt
              </strong>
              , đặc biệt trong việc bảo vệ võng mạc và ngăn ngừa lão hóa thị
              lực.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo <strong>BS.CKI Đào Thị Yến Thủy</strong>, Trưởng khoa Dinh
              dưỡng Tiết chế – Bệnh viện Đa khoa Tâm Anh TP.HCM, lòng đỏ trứng
              chứa nhiều <strong>lutein</strong> và <strong>zeaxanthin</strong>{' '}
              – hai sắc tố vàng quan trọng, tập trung cao tại{' '}
              <strong>điểm vàng (macula)</strong> của mắt. Đây là khu vực quyết
              định khả năng nhìn rõ, nhìn chi tiết và phân biệt màu sắc.
            </p>

            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full justify-center overflow-hidden rounded-lg">
                <Image
                  src={appImages.nutri3Container32}
                  alt="Trứng gà – Thực phẩm vàng cho thị lực - Hình 1"
                  width={576}
                  height={324}
                />
              </div>
              <span className="text-xs italic text-[#737373] md:text-sm">
                Trứng Pinky Egg rất tốt cho sức khỏe mắt trẻ em
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Lutein & Zeaxanthin: Bộ đôi vàng để bảo vệ điểm vàng võng mạc
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lutein và zeaxanthin trong trứng có khả năng:
            </p>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Giảm nguy cơ thoái hóa điểm vàng do tuổi tác – nguyên nhân phổ
                biến gây mờ mắt ở người lớn tuổi.
              </li>
              <li>
                Hạn chế oxy hóa võng mạc, bảo vệ tế bào mắt khi tiếp xúc ánh
                sáng mạnh.
              </li>
              <li>
                Ngăn ngừa đục thủy tinh thể nhờ giảm tình trạng oxy hóa thấu
                kính.
              </li>
            </ul>

            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Điều đặc biệt: Lutein và Zeaxanthin trong rau xanh cần chất béo để
              hấp thu, trong khi lòng đỏ trứng đã có sẵn chất béo tự nhiên, giúp
              cơ thể tiếp nhận hai dưỡng chất này hiệu quả hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Vitamin và khoáng chất trong trứng giúp nuôi dưỡng đôi mắt
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà chứa nhiều dưỡng chất quan trọng cho sức khỏe thị lực:
            </p>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Vitamin A:</strong> Giúp duy trì giác mạc khỏe mạnh,
                giảm khô mắt, cải thiện khả năng nhìn trong điều kiện thiếu
                sáng.
              </li>
              <li>
                <strong>Vitamin E:</strong> Hoạt động như chất chống oxy hóa bảo
                vệ các mô mắt khỏi tổn thương do tia UV và ô nhiễm môi trường.
              </li>
              <li>
                <strong>Kẽm & selen:</strong> Hỗ trợ enzyme chống oxy hóa của cơ
                thể, bảo vệ các tế bào mắt khỏi quá trình thoái hóa sớm.
              </li>
              <li>
                <strong>Chất béo lành mạnh:</strong> Giúp hấp thu tốt hơn các
                vitamin tan trong dầu (A, D, E, K).
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài trứng, bác sĩ cũng gợi ý bổ sung thêm các tinh chất từ
              broccophane (chiết xuất bông cải xanh) để tăng thioredoxin –
              protein giúp bảo vệ tế bào sắc tố võng mạc.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Nên ăn trứng bao nhiêu để tốt cho mắt?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo khuyến nghị của bác sĩ:
            </p>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>Người trưởng thành: 3–5 quả/tuần.</li>
              <li>
                Người lớn tuổi hoặc có nguy cơ bệnh mắt: nên dùng 1 quả mỗi
                ngày.
              </li>
              <li>
                Trẻ em: dùng tùy theo nhu cầu dinh dưỡng theo từng độ tuổi.
              </li>
              <li>
                Người rối loạn mỡ máu hoặc tim mạch: cần tư vấn bác sĩ để có chế
                độ phù hợp.
              </li>
            </ul>

            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full justify-center overflow-hidden rounded-lg">
                <Image
                  src={appImages.nutri4Container35}
                  alt="Trứng gà – Thực phẩm vàng cho thị lực - Hình 2"
                  width={576}
                  height={324}
                />
              </div>
              <span className="text-xs italic text-[#737373] md:text-sm">
                Trứng gà Pinky Egg sạch tươi an toàn
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Kết hợp dinh dưỡng với thói quen sinh hoạt để mắt luôn khỏe
            </h2>

            <ul className="list-outside list-disc pl-5 text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Hạn chế ánh sáng xanh:</strong> Giảm thời gian dùng máy
                tính, điện thoại.
              </li>
              <li>
                <strong>Quy tắc 20–20–20:</strong> Cứ 20 phút làm việc, hãy nhìn
                xa 20 feet trong 20 giây.
              </li>
              <li>
                <strong>Đeo kính râm khi ra ngoài:</strong> Giảm tác động tia
                UV.
              </li>
              <li>
                <strong>Ngủ đủ giấc:</strong> Giúp tái tạo tế bào mắt và giảm
                mỏi mắt.
              </li>
              <li>
                <strong>Khám mắt định kỳ:</strong> Đặc biệt với người trên 40
                tuổi.
              </li>
            </ul>

            <div className="flex flex-col items-center gap-2">
              <div className="flex w-full justify-center overflow-hidden rounded-lg">
                <Image
                  src={appImages.nutri3Container35}
                  alt="Trứng gà – Thực phẩm vàng cho thị lực - Hình 3"
                  width={576}
                  height={324}
                />
              </div>
              <span className="text-xs italic text-[#737373] md:text-sm">
                Thêm trứng vào bữa ăn, bảo vệ đôi mắt của cả gia đình
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Kết luận:</strong> Sự kết hợp giữa các chất chống oxy hóa
              này giúp mắt chống lại những tác động tiêu cực từ ô nhiễm, ánh
              nắng và ánh sáng xanh – các yếu tố mà người Việt phải đối mặt mỗi
              ngày.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ sự hội tụ của <strong>Lutein, Zeaxanthin, Vitamin A</strong>{' '}
              và các chất chống oxy hóa mạnh mẽ, trứng gà{' '}
              <strong>Pinky Eggs</strong> của <strong>Mebi Farm</strong> trở
              thành lựa chọn lý tưởng để nuôi dưỡng đôi mắt sáng khỏe mỗi ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content53
