'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content76 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 76)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri3Container32.src} // Thay thế bằng key ảnh banner tương ứng
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Tiêu đề & Thông tin chung */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Bảo Vệ Sức Khỏe Cả Nhà Từ Những Quả Trứng An Toàn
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
                Tháng 09 26, 2025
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
              Trong vô vàn thực phẩm quen thuộc trên mâm cơm hằng ngày,{' '}
              <span className="font-bold">trứng</span> là một nguyên liệu không
              thể thiếu. Dù là món chiên, luộc, hấp hay kho, trứng đều mang lại
              hương vị thơm ngon và giá trị dinh dưỡng cao. Tuy nhiên, ít ai để
              ý rằng <span className="font-bold">chất lượng trứng</span> cũng
              ảnh hưởng không nhỏ đến{' '}
              <span className="font-bold">sức khỏe của cả gia đình</span>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngày nay, việc lựa chọn{' '}
              <span className="font-bold">
                trứng an toàn, có nguồn gốc rõ ràng
              </span>{' '}
              không chỉ là xu hướng mà đã trở thành một{' '}
              <span className="font-bold">nhu cầu cấp thiết</span> trong đời
              sống hiện đại.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng – Nguồn dinh dưỡng nhỏ mà có võ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là một trong những loại thực phẩm{' '}
              <span className="font-bold">
                giàu protein, vitamin và khoáng chất nhất
              </span>
              . Một quả trứng chất lượng có thể cung cấp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Protein hoàn chỉnh</span> giúp phát
                triển cơ bắp và mô.
              </li>
              <li>
                <span className="font-bold">Vitamin D, A, B12</span> hỗ trợ hệ
                miễn dịch, thần kinh và xương khớp.
              </li>
              <li>
                <span className="font-bold">Omega-3</span> tốt cho tim mạch và
                trí não, đặc biệt quan trọng với trẻ nhỏ và người lớn tuổi.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên,{' '}
              <span className="font-bold">
                không phải quả trứng nào cũng giống nhau
              </span>
              . Trứng được nuôi trong môi trường không đảm bảo vệ sinh, gà ăn
              thức ăn công nghiệp chứa kháng sinh, hormone tăng trưởng… có thể
              tiềm ẩn nhiều nguy cơ về sức khỏe.
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri3Container32}
                alt="Những quả Pinky Egg siêu sạch"
                width={500}
                height={333}
                className="rounded-lg"
              />
              <span className="text-sm italic text-gray-500">
                Những quả Pinky Egg siêu sạch
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Nguy cơ từ trứng không an toàn
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Nhiễm khuẩn Salmonella</span> gây
                ngộ độc thực phẩm, tiêu chảy, sốt, đặc biệt nguy hiểm với trẻ
                nhỏ và người cao tuổi.
              </li>
              <li>
                <span className="font-bold">Tồn dư kháng sinh</span> có thể làm
                suy giảm miễn dịch và tăng nguy cơ kháng kháng sinh ở người.
              </li>
              <li>
                <span className="font-bold">Chất lượng dinh dưỡng kém</span>, ít
                omega-3, lòng đỏ nhợt nhạt, ít thơm ngon.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chính vì vậy, việc lựa chọn{' '}
              <span className="font-bold">
                trứng an toàn, sạch, và có chứng nhận rõ ràng
              </span>{' '}
              là điều kiện tiên quyết để bảo vệ sức khỏe người thân yêu.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Làm sao để chọn được trứng an toàn?
            </h3>
            <ul className="ml-2 list-inside list-decimal text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">
                  Chọn trứng từ các cơ sở uy tín
                </span>
                , có chứng nhận an toàn thực phẩm, ghi rõ nơi sản xuất, ngày thu
                hoạch.
              </li>
              <li>
                <span className="font-bold">Quan sát vỏ trứng</span>: vỏ sạch,
                không nứt, không bị mốc hay ố màu.
              </li>
              <li>
                <span className="font-bold">Kiểm tra bên trong</span>: trứng an
                toàn thường có{' '}
                <span className="font-bold">lòng đỏ đậm màu, tròn</span>, lòng
                trắng đặc và trong.
              </li>
              <li>
                Ưu tiên{' '}
                <span className="font-bold">
                  trứng gà thả vườn, hữu cơ hoặc nuôi theo mô hình sinh học
                </span>
                , không kháng sinh – không hóa chất.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Chọn trứng sạch – chăm lo từng bữa ăn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gia đình khỏe mạnh không chỉ từ những món ăn ngon mà còn bắt đầu
              từ <span className="font-bold">nguồn nguyên liệu an toàn</span>.
              Mỗi quả trứng sạch bạn chọn hôm nay là một hành động thiết thực
              để:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Giúp con trẻ phát triển khỏe mạnh</li>
              <li>Bảo vệ bố mẹ khỏi các nguy cơ bệnh lý</li>
              <li>Giữ gìn hệ tiêu hóa và miễn dịch cho cả nhà</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Lời kết
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">
                &ldquo;Bảo vệ sức khỏe cả nhà từ những quả trứng an toàn&rdquo;
              </span>{' '}
              – nghe có vẻ đơn giản, nhưng lại là một{' '}
              <span className="font-bold">
                bước khởi đầu thông minh cho lối sống lành mạnh
              </span>
              . Trong thời buổi thực phẩm bẩn tràn lan, hãy là người tiêu dùng
              có chọn lọc.{' '}
              <span className="font-bold">
                Đầu tư vào trứng sạch cũng chính là đầu tư cho sức khỏe lâu dài
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn chưa từng thử trứng sạch – hãy thử TRỨNG GÀ TƯƠI PINKY EGG
              một lần. Cảm nhận sự khác biệt ngay từ hương vị đầu tiên!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content76
