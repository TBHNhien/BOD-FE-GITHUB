'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content77 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 77)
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
            Cảnh Báo: Những Nguy Cơ Khi Sử Dụng Trứng Gà Không Rõ Nguồn Gốc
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
              Trong bối cảnh thực phẩm &ldquo;bẩn&rdquo; và kém chất lượng vẫn
              len lỏi trên thị trường, người tiêu dùng ngày càng quan tâm hơn
              đến nguồn gốc thực phẩm – đặc biệt là những sản phẩm quen thuộc
              như trứng gà. Tuy nhiên, không phải ai cũng hiểu rõ những rủi ro
              nghiêm trọng từ việc sử dụng{' '}
              <span className="font-bold">trứng gà không rõ nguồn gốc</span>.
              Dưới đây là những cảnh báo cần thiết để bạn và gia đình tránh khỏi
              những hậu quả tiềm ẩn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Nguy cơ nhiễm khuẩn{' '}
              <span className="font-bold">Salmonella</span>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Salmonella</span> là loại vi khuẩn phổ
              biến có thể tồn tại trong trứng gà không được vệ sinh đúng quy
              trình. Khi trứng bị nhiễm khuẩn, người sử dụng có thể bị ngộ độc
              thực phẩm với các triệu chứng như: đau bụng, sốt, tiêu chảy, buồn
              nôn…
              <br />
              Trẻ nhỏ, người già và người có hệ miễn dịch yếu là những đối tượng
              dễ bị ảnh hưởng nặng nề nhất.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Dư lượng kháng sinh và chất tăng trưởng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số hộ chăn nuôi không kiểm soát có thể lạm dụng{' '}
              <span className="font-bold">kháng sinh, hormone tăng trưởng</span>{' '}
              trong quá trình nuôi gà đẻ trứng. Khi sử dụng trứng từ những nguồn
              này, người tiêu dùng vô tình hấp thụ các chất tồn dư – có thể gây
              hại lâu dài cho gan, thận, thậm chí ảnh hưởng đến nội tiết và khả
              năng sinh sản.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Nguy cơ từ vi sinh vật và nấm mốc
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà không rõ nguồn gốc thường không được bảo quản đúng cách,
              dễ bị{' '}
              <span className="font-bold">vi sinh vật, nấm mốc xâm nhập</span>{' '}
              qua lớp vỏ. Những vi khuẩn này có thể gây ra các bệnh về tiêu hóa
              và nhiễm trùng.
              <br />
              Đặc biệt, trong điều kiện nhiệt độ và độ ẩm cao, trứng càng dễ hư
              hỏng và trở thành môi trường lý tưởng cho vi khuẩn phát triển.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Trứng giả, trứng bị làm giả nguồn gốc
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trên thị trường từng xuất hiện{' '}
              <span className="font-bold">trứng giả</span>, hoặc trứng thật
              nhưng bị dán tem, bao bì &ldquo;sạch&rdquo; một cách giả mạo nhằm
              đánh lừa người tiêu dùng. Những loại trứng này không chỉ{' '}
              <span className="font-bold">không đảm bảo dinh dưỡng</span>, mà
              còn tiềm ẩn{' '}
              <span className="font-bold">
                rủi ro gian lận thương mại và an toàn thực phẩm
              </span>
              .
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri1Container62}
                alt="Trứng gà sạch Pinky"
                width={600}
                height={400}
                className="rounded-lg"
              />
              <span className="text-sm italic text-gray-500">
                Trứng gà sạch Pinky
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Làm gì để chọn trứng gà an toàn?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để bảo vệ sức khỏe cho bản thân và gia đình, người tiêu dùng nên:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                {' '}
                Mua trứng từ{' '}
                <span className="font-bold">những thương hiệu uy tín</span>, có
                bao bì rõ ràng, tem kiểm định vệ sinh an toàn thực phẩm.
              </li>
              <li>
                {' '}
                Tránh mua trứng trôi nổi, không có nhãn mác, đặc biệt tại các{' '}
                <span className="font-bold">
                  chợ lề đường, xe đẩy không bảo quản đúng cách
                </span>
                .
              </li>
              <li>
                {' '}
                Kiểm tra trứng trước khi sử dụng: không dùng trứng bị nứt, có
                mùi lạ, hoặc trứng để lâu ngày.
              </li>
              <li>
                {' '}
                Hạn chế ăn trứng sống hoặc chưa chín kỹ để tránh nhiễm khuẩn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Kết luận
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là một thực phẩm quen thuộc, giàu dinh dưỡng, nhưng chỉ
              thực sự tốt khi được lựa chọn và sử dụng đúng cách.{' '}
              <span className="font-bold">
                Việc sử dụng trứng không rõ nguồn gốc có thể tiềm ẩn nhiều nguy
                cơ cho sức khỏe
              </span>
              , từ ngộ độc cấp tính đến ảnh hưởng lâu dài.
              <br />
              Hãy là người tiêu dùng thông minh – lựa chọn thực phẩm sạch là lựa
              chọn cho tương lai khỏe mạnh!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content77
