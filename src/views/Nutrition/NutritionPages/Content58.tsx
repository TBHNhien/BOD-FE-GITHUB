'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content58 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 58)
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
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            7 Lý Do Khoa Học Bạn Nên Ăn Trứng Gà Sạch Mỗi Ngày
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
                Tháng 10 27, 2025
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
              Trong danh sách những thực phẩm tự nhiên giàu dinh dưỡng,{' '}
              <strong>trứng gà sạch</strong> luôn được xem là “người bạn vàng”
              của sức khỏe. Không chỉ chứa đầy đủ protein, vitamin và khoáng
              chất cần thiết, trứng gà sạch còn mang đến nhiều lợi ích vượt trội
              khi được sản xuất từ quy trình an toàn, không hóa chất, không
              kháng sinh.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy vì sao bạn nên ăn trứng gà sạch mỗi ngày? Dưới đây là{' '}
              <strong>7 lý do khoa học</strong> giúp bạn hiểu rõ hơn về loại
              thực phẩm nhỏ bé nhưng giàu giá trị này.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Nguồn protein hoàn chỉnh giúp xây dựng cơ thể khỏe mạnh
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch là{' '}
              <strong>nguồn protein tự nhiên hoàn chỉnh</strong>, chứa đủ 9 loại
              axit amin thiết yếu mà cơ thể không thể tự tổng hợp. Mỗi quả trứng
              (~50g) cung cấp khoảng{' '}
              <strong>6–7g protein chất lượng cao</strong>, hỗ trợ{' '}
              <strong>xây dựng cơ bắp</strong>,{' '}
              <strong>phục hồi mô tế bào</strong> và{' '}
              <strong>duy trì năng lượng</strong> cho các hoạt động hàng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              So với các nguồn protein khác, trứng có giá trị sinh học cao – tức
              là cơ thể hấp thu và sử dụng gần như toàn bộ lượng protein có
              trong trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Cung cấp choline – dưỡng chất quan trọng cho não bộ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Choline là một vi chất cần thiết cho{' '}
              <strong>phát triển não bộ và trí nhớ</strong>, nhưng thường bị
              thiếu trong khẩu phần ăn hiện đại. Tin vui là{' '}
              <strong>một quả trứng sạch chứa khoảng 150mg choline</strong>, đáp
              ứng phần lớn nhu cầu hàng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dưỡng chất này đặc biệt quan trọng đối với{' '}
              <strong>phụ nữ mang thai</strong>,{' '}
              <strong>trẻ nhỏ đang phát triển</strong> và{' '}
              <strong>người làm việc trí óc</strong>, giúp tăng khả năng tập
              trung và giảm nguy cơ suy giảm trí nhớ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Tốt cho tim mạch khi ăn điều độ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người lo ngại trứng có cholesterol, nhưng các nghiên cứu gần
              đây cho thấy{' '}
              <strong>
                cholesterol trong trứng không làm tăng nguy cơ bệnh tim
              </strong>{' '}
              ở người khỏe mạnh.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch – nhờ chế độ nuôi tự nhiên và thức ăn giàu omega-3 –
              còn giúp <strong>tăng cholesterol “tốt” (HDL)</strong> và{' '}
              <strong>giảm triglyceride trong máu</strong>, hỗ trợ{' '}
              <strong>tim mạch khỏe mạnh</strong> khi ăn với lượng vừa phải (1–2
              quả/ngày).
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Tăng cường thị lực và bảo vệ đôi mắt
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ trứng gà sạch giàu <strong>lutein</strong> và{' '}
              <strong>zeaxanthin</strong>, hai chất chống oxy hóa mạnh mẽ giúp{' '}
              <strong>bảo vệ võng mạc</strong>, giảm nguy cơ{' '}
              <strong>thoái hóa điểm vàng</strong> và{' '}
              <strong>đục thủy tinh thể</strong> – nguyên nhân phổ biến gây giảm
              thị lực ở người lớn tuổi.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ăn trứng thường xuyên, kết hợp chế độ ăn giàu rau xanh, sẽ giúp{' '}
              <strong>mắt sáng và khỏe lâu dài</strong>.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Dưỡng da, tóc và móng từ bên trong
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch chứa nhiều{' '}
              <strong>vitamin nhóm B (B2, B5, B12, biotin)</strong> và{' '}
              <strong>kẽm</strong>, giúp <strong>da mịn màng</strong>,{' '}
              <strong>tóc chắc khỏe</strong> và{' '}
              <strong>móng không giòn yếu</strong>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt, <strong>biotin (vitamin H)</strong> trong lòng đỏ có tác
              dụng <strong>kích thích sản sinh keratin</strong>, protein quan
              trọng tạo nên cấu trúc tóc và móng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              6. Giúp kiểm soát cân nặng và duy trì vóc dáng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là thực phẩm <strong>giàu dinh dưỡng nhưng ít calo</strong>{' '}
              – một quả chỉ khoảng <strong>70–80 kcal</strong>. Khi ăn vào buổi
              sáng, trứng giúp <strong>no lâu</strong>, giảm cảm giác thèm ăn
              trong ngày, hỗ trợ <strong>giảm cân lành mạnh</strong>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các nghiên cứu cho thấy người ăn trứng vào bữa sáng có xu hướng{' '}
              <strong>nạp ít calo hơn 300–400 kcal/ngày</strong> so với người ăn
              tinh bột thông thường.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              7. Trứng gà sạch – an toàn tuyệt đối cho sức khỏe
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Quy trình sản xuất khắt khe
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà được nuôi theo <strong>chuẩn an toàn sinh học</strong>,{' '}
              <strong>
                không kháng sinh, không chất kích thích tăng trưởng
              </strong>
              , ăn thức ăn hữu cơ hoặc ngũ cốc tự nhiên.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ vậy, trứng gà sạch{' '}
              <strong>giàu Omega-3, vitamin A và E hơn</strong>, đồng thời{' '}
              <strong>không chứa dư lượng hóa chất hay vi khuẩn gây hại</strong>{' '}
              – mang đến sự an tâm tuyệt đối cho người tiêu dùng.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri3Container32}
              alt="7 Lý Do Khoa Học Bạn Nên Ăn Trứng Gà Sạch Mỗi Ngày - Hình 1"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận: Một quả trứng sạch – muôn điều lợi cho sức khỏe
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mỗi quả trứng gà sạch là{' '}
              <strong>một viên “siêu thực phẩm tự nhiên”</strong>, nhỏ bé nhưng
              chứa đựng đầy đủ năng lượng, dưỡng chất và sự an toàn cho mọi
              thành viên trong gia đình.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy duy trì thói quen{' '}
              <strong>ăn 1–2 quả trứng gà sạch mỗi ngày</strong>, kết hợp chế độ
              ăn cân đối, để cơ thể luôn khỏe mạnh, tinh thần minh mẫn và cuộc
              sống tràn đầy năng lượng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content58
