'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content35 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 10)
    setSuggestedBlogs(randomData)
  }, [])

  const title =
    'Ăn trứng vào bữa sáng thường xuyên: Sau 6 tháng, cơ thể có thể nhận được 6 lợi ích tích cực'

  return (
    <NewsContainer
      bannerImage={appImages.image1Blog31.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            {title}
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
                Tháng 1 28, 2026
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
              Bữa sáng là thời điểm lý tưởng để bổ sung trứng – một trong những
              thực phẩm quen thuộc, dễ chế biến nhưng lại sở hữu giá trị dinh
              dưỡng rất cao. Mỗi quả trứng nhỏ chứa hơn 13 loại vitamin và khoáng
              chất thiết yếu cùng nguồn protein chất lượng cao, đóng vai trò quan
              trọng đối với sức khỏe não bộ, tim mạch, xương khớp và làn da.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo nhiều nghiên cứu dinh dưỡng, nếu duy trì thói quen ăn 1–2 quả
              trứng mỗi ngày vào bữa sáng, sau khoảng 3–6 tháng, cơ thể có thể
              ghi nhận những thay đổi tích cực rõ rệt, ngay cả khi không bổ sung
              thêm thực phẩm chức năng.
            </p>
          </div>

          {/* Section 1 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Cơ bắp săn chắc hơn, giảm mệt mỏi và đau nhức
            </h2>

            <p className="text-sm md:text-base">
              Trứng cung cấp nguồn protein hoàn chỉnh với khả năng hấp thu cao,
              giúp tái tạo và duy trì khối cơ. Điều này đặc biệt có lợi cho người
              trung niên, người cao tuổi hoặc người ít vận động.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc bổ sung protein từ trứng ngay từ buổi sáng giúp cơ thể có đủ
              năng lượng, hỗ trợ cơ bắp săn chắc và giảm cảm giác uể oải trong
              ngày.
            </p>
          </div>

          <Image
            src={appImages.nutri1Container35.src}
            alt={title}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 2 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Cải thiện trí nhớ và khả năng tập trung
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ trứng rất giàu DHA và choline – dưỡng chất quan trọng đối
              với hoạt động của não bộ và hệ thần kinh, giúp duy trì trí nhớ và
              khả năng tập trung.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau một thời gian ăn trứng đều đặn, nhiều người nhận thấy tinh thần
              minh mẫn hơn, giảm tình trạng đãng trí, đặc biệt ở người làm việc
              trí óc và người cao tuổi.
            </p>
          </div>

          <Image
            src={appImages.nutri2Container35.src}
            alt={title}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 3 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Hỗ trợ tim mạch, tăng cholesterol tốt
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các nghiên cứu hiện đại cho thấy ăn trứng điều độ không làm tăng
              cholesterol xấu ở người khỏe mạnh.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, trứng còn giúp tăng cholesterol tốt (HDL), hỗ trợ bảo vệ
              tim mạch và giảm nguy cơ xơ vữa động mạch, đột quỵ.
            </p>
          </div>

          <Image
            src={appImages.nutri3Container35.src}
            alt={title}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 4 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Đôi mắt sáng khỏe, giảm mỏi và khô mắt
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là nguồn cung cấp lutein và zeaxanthin – hai chất chống oxy
              hóa quan trọng giúp bảo vệ điểm vàng và thủy tinh thể.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những người thường xuyên sử dụng thiết bị điện tử nên duy trì ăn
              trứng vào bữa sáng để hỗ trợ thị lực lâu dài.
            </p>
          </div>

          <Image
            src={appImages.nutri4Container35.src}
            alt={title}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 5 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Da mịn màng, tóc chắc khỏe và chậm lão hóa
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ chứa vitamin nhóm B và các axit amin thiết yếu, trứng giúp nuôi
              dưỡng làn da và mái tóc từ bên trong.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ăn trứng đều đặn có thể giúp da bớt khô ráp, tóc chắc khỏe hơn và
              làm chậm quá trình lão hóa tự nhiên.
            </p>
          </div>

          <Image
            src={appImages.nutri5Container35.src}
            alt={title}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Section 6 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              6. Xương chắc khỏe, hạn chế đau nhức
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng cung cấp vitamin D, canxi và phốt pho giúp tăng mật độ xương
              và phòng ngừa loãng xương.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi kết hợp ăn trứng buổi sáng và tắm nắng nhẹ 10–15 phút mỗi ngày,
              xương khớp sẽ dẻo dai và khỏe mạnh hơn.
            </p>
          </div>

          <Image
            src={appImages.nutri6Container35.src}
            alt={title}
            width={576}
            height={324}
            className="rounded-lg"
          />

          {/* Tips */}
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Ăn trứng thế nào để tốt cho sức khỏe?
            </h2>

            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6 space-y-2">
              <li>Người khỏe mạnh: 1–2 quả trứng mỗi ngày</li>
              <li>Ưu tiên chế biến luộc hoặc hấp</li>
              <li>
                Người mỡ máu cao nên ăn 3–4 quả/tuần, ưu tiên lòng trắng
              </li>
              <li>
                Chọn trứng có nguồn gốc rõ ràng như trứng gà Pinky Egg
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hai quả trứng mỗi sáng là thói quen đơn giản nhưng có thể mang lại
              lợi ích lâu dài cho sức khỏe khi kết hợp cùng lối sống lành mạnh.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content35