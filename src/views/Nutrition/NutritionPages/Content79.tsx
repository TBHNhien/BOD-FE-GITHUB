'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content79 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 79)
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
            Tại Sao Nên Dùng Trứng Gà Sạch Cho Bữa Ăn Hằng Ngày?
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
                Tháng 09 24, 2025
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
              Trứng gà là một trong những thực phẩm quen thuộc, gần như{' '}
              <span className="font-bold">
                không thể thiếu trong bữa ăn của mọi gia đình Việt
              </span>
              . Tuy nhiên, trong vô vàn loại trứng được bày bán hiện nay,{' '}
              <span className="font-bold">trứng gà sạch</span> ngày càng được
              nhiều người tiêu dùng lựa chọn – và hoàn toàn có lý do cho điều
              đó!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Tốt cho sức khỏe – đặc biệt với trẻ nhỏ & người lớn tuổi
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch được lấy từ những con gà được nuôi dưỡng trong điều
              kiện tốt, quy trình nuôi đạt chuẩn, đảm bảo{' '}
              <span className="font-bold">chế độ ăn uống lành mạnh</span>. Nhờ
              đó, trứng giữ được{' '}
              <span className="font-bold">hàm lượng dinh dưỡng cao</span>, an
              toàn với những người có hệ miễn dịch yếu như:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Trẻ em</li>
              <li>Phụ nữ mang thai</li>
              <li>Người cao tuổi</li>
              <li>Người đang hồi phục sau ốm</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các chất như{' '}
              <span className="font-bold">
                protein, choline, vitamin D, B12, sắt và omega-3
              </span>{' '}
              trong trứng sạch giúp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hỗ trợ phát triển trí não và chiều cao cho trẻ</li>
              <li>Tăng cường hệ miễn dịch</li>
              <li>Giảm mệt mỏi, suy nhược ở người già</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Giảm nguy cơ nhiễm khuẩn, chất độc hại
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không ít người từng nghe đến tình trạng{' '}
              <span className="font-bold">nhiễm khuẩn Salmonella</span> do ăn
              phải trứng kém chất lượng. Đây là một loại vi khuẩn có thể gây đau
              bụng, tiêu chảy, thậm chí nhập viện nếu không xử lý kịp thời.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch được kiểm soát nghiêm ngặt từ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Môi trường nuôi gà</li>
              <li>Thức ăn & nước uống</li>
              <li>Quy trình thu hoạch & đóng gói</li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Điều này giúp{' '}
              <span className="font-bold not-italic">
                hạn chế tối đa nguy cơ nhiễm khuẩn
              </span>
              , không lo dư lượng thuốc trừ sâu, thuốc kháng sinh, chất bảo quản
              độc hại.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Nguồn dinh dưỡng tự nhiên – không hormone tăng trưởng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch{' '}
              <span className="font-bold">
                nói không với việc dùng hormone tăng trọng
              </span>
              , đảm bảo mỗi quả trứng là{' '}
              <span className="font-bold">sản phẩm tự nhiên 100%</span>, không
              bị ép tăng trưởng nhanh hay can thiệp hóa học.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài chất lượng vượt trội, lòng đỏ trứng sạch thường có màu{' '}
              <span className="font-bold">vàng cam sậm</span>, lòng trắng{' '}
              <span className="font-bold">đặc và dẻo</span> – biểu hiện rõ của{' '}
              <span className="font-bold">trứng tươi, gà khỏe mạnh</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Kết luận:
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chọn trứng gà sạch không chỉ là lựa chọn an toàn, mà còn là cách
              bạn{' '}
              <span className="font-bold">
                đầu tư cho sức khỏe lâu dài của cả gia đình
              </span>
              . Trong thời điểm thực phẩm bẩn tràn lan, hãy là người tiêu dùng
              thông thái – bắt đầu từ những điều nhỏ nhất trong bữa ăn hằng
              ngày!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content79
