'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content39 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 39)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container39.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg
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
                Tháng 12 30, 2025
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
              Trứng gà nướng là món ăn vặt đường phố nổi tiếng với mùi thơm hấp
              dẫn, vị béo nhẹ của trứng hòa quyện cùng nước chấm muối tiêu
              chanh cay cay. Nghe có vẻ cầu kỳ nhưng thực ra cách làm món này
              tại nhà lại đơn giản hơn bạn nghĩ rất nhiều.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần vài nguyên liệu quen thuộc và một chút khéo léo là bạn đã
              có ngay món trứng gà nướng chuẩn vị Thái để đổi gió cho bữa ăn
              hằng ngày cùng Pinky Egg.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu cần chuẩn bị
            </h2>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà Pinky Egg</li>
              <li>Rau răm</li>
              <li>Mật ong</li>
              <li>Nước mắm, đường, tiêu, bột ngọt, muối</li>
              <li>Ớt, chanh hoặc tắc</li>
              <li>Ống xi lanh mới</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container39}
                alt="5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg - Hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 1: Sơ chế nguyên liệu và dụng cụ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sau khi mua về bạn rửa sạch lớp vỏ bên ngoài, sau đó để
              ráo nước hoàn toàn. Riêng xi lanh dùng để bơm trứng cần được rửa
              kỹ và trụng qua nước sôi để đảm bảo vệ sinh an toàn thực phẩm.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container39}
                alt="5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg - Hình 2"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 2: Lấy phần trứng ra khỏi vỏ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trứng đã khô, bạn dùng dao nhọn hoặc kéo kim loại khoét nhẹ
              một lỗ nhỏ ở đầu quả trứng. Lỗ này chỉ cần vừa đủ để lấy toàn bộ
              phần lòng trắng và lòng đỏ bên trong ra ngoài mà không làm nứt vỡ
              vỏ trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phần trứng lấy ra bạn cho vào tô hoặc nồi nhỏ để chuẩn bị trộn gia
              vị.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container39}
                alt="5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg - Hình 3"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 3: Trộn gia vị cho hỗn hợp trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho vào tô trứng các gia vị gồm mật ong, muối, tiêu, nước mắm,
              đường và một chút bột ngọt. Khuấy đều tay để hỗn hợp trứng hòa
              quyện, sánh mịn và có mùi thơm nhẹ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gia vị có thể điều chỉnh linh hoạt theo khẩu vị mặn ngọt của gia
              đình.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri4Container39}
                alt="5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg - Hình 4"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 4: Bơm trứng trở lại vỏ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi hỗn hợp trứng đã trộn xong, bạn dùng xi lanh hút trứng rồi
              bơm ngược trở lại vào vỏ trứng. Lưu ý chỉ nên bơm khoảng 2/3 vỏ
              trứng, không nên đổ quá đầy vì khi nướng trứng sẽ nở ra, dễ tràn
              và làm vỏ bị nứt.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri5Container39}
                alt="5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg - Hình 5"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bước 5: Nướng trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Xếp trứng vào nồi chiên không dầu hoặc lò nướng, đặt trứng ở tư
              thế đứng để hạn chế trứng chảy ra ngoài. Nướng ở nhiệt độ khoảng
              150 độ C trong vòng 15-20 phút cho đến khi trứng chín đều, bề mặt
              se lại và tỏa mùi thơm hấp dẫn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mách bạn thêm một mẹo nhỏ là để trứng không bị rỗ sau khi nướng,
              trước khi đổ trứng lại vào vỏ, bạn nên lọc qua rây để loại bỏ bọt
              và giúp trứng mịn hơn.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri6Container39}
                alt="5 bước làm trứng gà nướng dẻo mịn, không bị vỡ với Pinky Egg - Hình 6"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thưởng thức trứng gà nướng Pinky Egg
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cuối tuần này hãy nhanh tay vào bếp thực hành món trứng nướng kết
              hợp cùng Pinky Egg của Mebi Farm để cảm nhận vị ngon mặn ngọt hài
              hòa, trứng nướng thơm thơm vừa ngon miệng, vừa yên tâm cho bữa ăn
              gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content39