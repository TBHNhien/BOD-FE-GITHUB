'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content71 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 71)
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
            Trứng Gà Sạch & Thực Đơn Ăn Kiêng Giảm Cân: Giải Pháp Vừa Ngon Vừa
            Hiệu Quả!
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
                Tháng 11 09, 2025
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
              Trong hành trình giảm cân, việc lựa chọn thực phẩm không chỉ cần{' '}
              <strong>giàu dinh dưỡng</strong> mà còn phải{' '}
              <strong>an toàn và hỗ trợ đốt mỡ hiệu quả</strong>. Một trong
              những &ldquo;người bạn đồng hành&rdquo; tuyệt vời mà bạn không nên
              bỏ qua chính là <strong>trứng gà sạch</strong> – nhỏ bé nhưng giàu
              sức mạnh.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng gà sạch là lựa chọn lý tưởng khi ăn kiêng?
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Giàu protein, ít calo:</strong> Một quả trứng gà sạch
                chứa khoảng <strong>70–80 calo</strong>, nhưng lại cung cấp tới{' '}
                <strong>6–7g protein chất lượng cao</strong>, giúp bạn no lâu,
                hạn chế cảm giác thèm ăn vặt.
              </li>
              <li>
                <strong>Tăng cơ, giữ dáng:</strong> Protein trong trứng giúp{' '}
                <strong>bảo vệ khối cơ nạc</strong> trong quá trình giảm cân,
                đặc biệt khi bạn kết hợp tập luyện. Giữ cơ nạc chính là bí quyết
                đốt mỡ hiệu quả hơn.
              </li>
              <li>
                <strong>Không chứa chất độc hại:</strong> Trứng gà sạch đến từ
                quy trình chăn nuôi{' '}
                <strong>không kháng sinh, không tăng trọng</strong>, đảm bảo an
                toàn cho sức khỏe lâu dài.
              </li>
              <li>
                <strong>Dinh dưỡng đa dạng:</strong> Ngoài protein, trứng còn
                chứa <strong>vitamin D, A, B12, choline</strong>, giúp bạn giữ
                năng lượng khi cắt giảm khẩu phần ăn.
              </li>
            </ul>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container65}
              alt="Trứng gà sạch Pinky Egg - Hình 1"
              width={500}
              height={375}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Gợi ý thực đơn giảm cân 3 bữa mỗi ngày cùng trứng gà sạch
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bữa sáng: Nạp năng lượng thông minh
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>2 quả trứng luộc</li>
              <li>1 lát bánh mì nguyên cám</li>
              <li>1 quả bơ nhỏ hoặc 1 quả chuối</li>
              <li>1 ly nước ấm chanh không đường</li>
            </ul>
            <blockquote className="rounded-lg border-l-4 border-[#EB5E25] bg-gray-50 p-4 text-sm italic md:text-base">
              ✅ No lâu đến trưa, hạn chế thèm tinh bột
            </blockquote>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bữa trưa: Cân bằng – giàu đạm, ít đường
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>1 phần salad rau xanh (xà lách, cà chua, dưa leo)</li>
              <li>2 quả trứng ốp la không dầu hoặc trứng hấp</li>
              <li>½ chén cơm gạo lứt hoặc khoai lang</li>
            </ul>
            <blockquote className="rounded-lg border-l-4 border-[#EB5E25] bg-gray-50 p-4 text-sm italic md:text-base">
              ✅ Giữ đường huyết ổn định, không buồn ngủ sau ăn
            </blockquote>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bữa tối: Nhẹ bụng – dễ tiêu hóa
            </h3>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>1 bát canh rau củ (không dầu)</li>
              <li>1 quả trứng luộc</li>
              <li>1 chén nhỏ yến mạch hoặc sữa hạt không đường (nếu đói)</li>
            </ul>
            <blockquote className="rounded-lg border-l-4 border-[#EB5E25] bg-gray-50 p-4 text-sm italic md:text-base">
              ✅ Giảm mỡ hiệu quả, ngủ ngon hơn
            </blockquote>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Một vài lưu ý nhỏ:
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Không nên ăn quá 2 quả trứng/ngày</strong> nếu bạn có
                vấn đề về mỡ máu (nên tham khảo bác sĩ).
              </li>
              <li>
                Ưu tiên <strong>trứng gà sạch</strong> từ nguồn uy tín để tránh
                tồn dư kháng sinh, ảnh hưởng quá trình trao đổi chất.
              </li>
              <li>
                Kết hợp với tập luyện nhẹ nhàng: đi bộ, yoga, HIIT ngắn 15–30
                phút/ngày.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Trứng gà sạch</strong> không chỉ là thực phẩm quen thuộc
              mà còn là một{' '}
              <strong>trợ thủ đắc lực cho người muốn giảm cân lành mạnh</strong>
              . Nếu bạn đang tìm kiếm một chế độ ăn{' '}
              <strong>ngon – rẻ – hiệu quả</strong>, thì việc đưa trứng gà sạch
              vào thực đơn mỗi ngày là lựa chọn hoàn hảo.
            </p>
            <blockquote className="rounded-lg border-l-4 border-[#EB5E25] bg-orange-50 p-4 text-center text-sm font-bold md:text-base">
              Hãy bắt đầu từ hôm nay – giảm cân thông minh, khỏe mạnh cùng những
              quả trứng nhỏ mà “có võ” nhé!
            </blockquote>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content71
