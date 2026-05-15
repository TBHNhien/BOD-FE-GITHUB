'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content68 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 68)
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
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng – Nguồn dinh dưỡng quan trọng đối với người chơi thể thao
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
              Trong thế giới thể thao, dinh dưỡng đóng vai trò then chốt trong
              việc cải thiện hiệu suất thi đấu, phục hồi thể lực và phát triển
              cơ bắp. Trong số các loại thực phẩm phổ biến và dễ tiếp cận,{' '}
              <strong>trứng</strong> được xem là một trong những nguồn dinh
              dưỡng thiết yếu đối với người chơi thể thao ở mọi cấp độ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Giàu protein chất lượng cao
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là nguồn cung cấp <strong>protein hoàn chỉnh</strong>, chứa
              đầy đủ 9 loại axit amin thiết yếu mà cơ thể không tự tổng hợp
              được. Một quả trứng gà trung bình cung cấp khoảng{' '}
              <strong>6–7g protein</strong>, trong đó lòng trắng chứa phần lớn
              lượng protein này. Protein rất cần thiết để xây dựng và phục hồi
              cơ bắp sau mỗi buổi tập luyện cường độ cao.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Hỗ trợ phát triển và phục hồi cơ bắp
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi tập luyện, cơ bắp bị tổn thương vi mô và cần được phục
              hồi. Bổ sung protein từ trứng giúp thúc đẩy quá trình{' '}
              <strong>
                tổng hợp protein cơ bắp (muscle protein synthesis)
              </strong>
              , nhờ đó tăng khả năng phục hồi và phát triển cơ bắp hiệu quả hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Cung cấp chất béo lành mạnh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ trứng chứa{' '}
              <strong>chất béo không bão hòa đơn và bão hòa đa</strong>, có lợi
              cho sức khỏe tim mạch nếu được tiêuhtu ở mức hợp lý. Ngoài ra,
              trứng còn chứa <strong>cholesterol tự nhiên</strong>, tuy nhiên
              nhiều nghiên cứu hiện đại đã chỉ ra rằng cholesterol từ thực phẩm
              không ảnh hưởng tiêu cực đến sức khỏe tim mạch như từng nghĩ, đặc
              biệt ở người chơi thể thao có hoạt động thể chất cao.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Giàu vitamin và khoáng chất thiết yếu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chứa nhiều <strong>vitamin quan trọng</strong> như vitamin
              A, D, E, B12, cùng các khoáng chất như sắt, kẽm, selen – đều có
              vai trò quan trọng trong việc duy trì năng lượng, tăng cường hệ
              miễn dịch và hỗ trợ chức năng cơ bắp.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              5. Hỗ trợ giảm mỡ và kiểm soát cân nặng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng có khả năng tạo cảm giác no lâu, giảm cảm giác thèm ăn, từ
              đó hỗ trợ người chơi thể thao trong việc{' '}
              <strong>kiểm soát cân nặng và giảm mỡ</strong>. Điều này đặc biệt
              hữu ích trong các giai đoạn siết cơ hoặc chuẩn bị thi đấu.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container65}
              alt="Trứng – Nguồn dinh dưỡng quan trọng đối với người chơi thể thao - Hình 1"
              width={530}
              height={400}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Kết luận:</strong>
              <br />
              Trứng là một thực phẩm đơn giản, giá trị dinh dưỡng cao và phù hợp
              với mọi chế độ ăn của người chơi thể thao. Dù là vận động viên
              chuyên nghiệp hay người tập luyện để duy trì sức khỏe, việc bổ
              sung trứng vào khẩu phần ăn hàng ngày sẽ mang lại nhiều lợi ích
              đáng kể. Tuy nhiên, cần kết hợp với chế độ ăn cân đối và luyện tập
              hợp lý để đạt hiệu quả tối ưu.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content68
