'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content22 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 22)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container22.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Thức ăn ảnh hưởng thế nào đến chất lượng trứng?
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
                Tháng 3 11, 2026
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
              Trong chăn nuôi gà đẻ trứng, thức ăn không chỉ đơn giản là nguồn
              năng lượng giúp gà duy trì hoạt động hằng ngày. Thực tế,{' '}
              <span className="font-bold">
                hầu hết các thành phần cấu tạo của trứng đều đến từ các dưỡng
                chất mà gà hấp thu từ khẩu phần ăn
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mỗi quả trứng được hình thành từ protein, vitamin và khoáng chất
              được chuyển hóa trong cơ thể gà mái. Vì vậy, chất lượng thức ăn và
              sự cân đối trong khẩu phần dinh dưỡng có thể ảnh hưởng trực tiếp
              đến cấu trúc vỏ trứng, độ sánh của lòng trắng cũng như giá trị
              dinh dưỡng của trứng.
            </p>
            <div className="my-2 flex w-full justify-center">
              <Image
                src={appImages.nutri1Container22}
                alt="Thức ăn ảnh hưởng thế nào đến chất lượng trứng? - Hình 1"
                width={576}
                height={324}
                className="rounded-lg object-cover"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nói cách khác, chất lượng của mỗi quả trứng bắt đầu từ khẩu phần
              ăn của gà mái đẻ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Khẩu phần ăn ảnh hưởng trực tiếp đến những yếu tố nào của
              trứng?
            </h2>

            <h3 className="text-md font-bold md:text-xl">
              Độ chắc của vỏ trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vỏ trứng được cấu tạo chủ yếu từ canxi cùng với các khoáng vi
              lượng khác như phốt pho và magie. Nếu khẩu phần ăn thiếu canxi
              hoặc vitamin D3, vỏ trứng có thể trở nên:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Mỏng hơn</li>
              <li>Dễ nứt hoặc dễ vỡ</li>
              <li>Khó bảo quản trong quá trình vận chuyển</li>
            </ul>

            <h3 className="text-md mt-4 font-bold md:text-xl">
              Độ sánh của lòng trắng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng trắng trứng chứa hàm lượng protein cao, vì vậy{' '}
              <span className="font-bold">
                chất lượng protein trong thức ăn sẽ ảnh hưởng trực tiếp đến cấu
                trúc của lòng trắng
              </span>
              . Khi gà được cung cấp đủ protein và axit amin:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Lòng trắng sẽ đặc và sánh</li>
              <li>Trứng giữ được độ tươi lâu hơn</li>
              <li>Cấu trúc trứng ổn định khi chế biến</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Kháng sinh và hormone ảnh hưởng gì đến trứng?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc lạm dụng kháng sinh và hormone trong chăn nuôi truyền thống
              có thể gây ra nhiều vấn đề hệ lụy:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Làm mất cân bằng hệ vi sinh đường ruột của gà</li>
              <li>Ảnh hưởng đến quá trình hấp thu dinh dưỡng</li>
              <li>Có nguy cơ để lại dư lượng trong thực phẩm</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container22}
                alt="Thức ăn ảnh hưởng thế nào đến chất lượng trứng? - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Protein động vật và khẩu phần ăn chay
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Xu hướng mới trong ngành chăn nuôi gia cầm hiện nay là{' '}
              <span className="font-bold">
                sử dụng khẩu phần ăn chay (plant-based feed)
              </span>{' '}
              với nguồn protein từ thực vật như đậu nành, ngũ cốc và các loại
              hạt.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container22}
                alt="Thức ăn ảnh hưởng thế nào đến chất lượng trứng? - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="mt-2 text-sm leading-5 md:text-base md:leading-6">
              Khẩu phần ăn chay giúp dễ kiểm soát nguồn nguyên liệu, giảm nguy
              cơ nhiễm vi sinh và giúp hệ tiêu hóa của gà ổn định hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại <span className="font-bold">Mebi Farm</span>, khẩu phần ăn của
              gà mái đẻ được xây dựng theo hướng{' '}
              <span className="font-bold italic">
                khẩu phần ăn chay hoàn toàn, không sử dụng kháng sinh hay
                hormone
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc kết hợp premix dinh dưỡng chuyên biệt giúp đảm bảo trứng
              sạch, an toàn và giàu dinh dưỡng, mang lại giá trị tốt nhất cho
              sức khỏe người tiêu dùng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content22
