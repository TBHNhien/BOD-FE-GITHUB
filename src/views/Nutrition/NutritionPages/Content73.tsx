'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content73 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 73)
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
            Tác Hại Của Việc Ăn Trứng Kém Chất Lượng, Tồn Dư Kháng Sinh – Nguy
            Hiểm Hơn Bạn Nghĩ!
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
                Tháng 5 9, 2026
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
              Trứng là món ăn phổ biến hàng đầu trong bữa cơm gia đình Việt. Tuy
              nhiên, không phải ai cũng biết rằng{' '}
              <strong>ăn trứng kém chất lượng hoặc có tồn dư kháng sinh</strong>{' '}
              có thể ảnh hưởng nghiêm trọng tới sức khỏe – đặc biệt là với{' '}
              <strong>trẻ nhỏ, người già và phụ nữ mang thai</strong>.
            </p>
            <p className="text-sm italic leading-5 text-red-600 md:text-base md:leading-6">
              Rất nhiều người vẫn đang{' '}
              <strong>vô tình “rước họa vào thân”</strong> khi mua trứng không
              rõ nguồn gốc chỉ vì... rẻ hơn vài nghìn đồng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng kém chất lượng là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Là các loại trứng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Không rõ nguồn gốc</strong>, không có tem nhãn hoặc kiểm
                định vệ sinh.
              </li>
              <li>Bán trôi nổi ngoài chợ, không bảo quản đúng cách.</li>
              <li>
                Được sản xuất từ các trại chăn nuôi nhỏ lẻ, không kiểm soát quy
                trình.
              </li>
              <li>
                Có thể bị{' '}
                <strong>
                  nhiễm khuẩn, hư hỏng, hoặc chứa tồn dư kháng sinh, chất kích
                  thích
                </strong>
                .
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng lại có tồn dư kháng sinh?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong chăn nuôi công nghiệp,{' '}
              <strong>kháng sinh và thuốc tăng trưởng</strong> thường được sử
              dụng để phòng bệnh và giúp gà đẻ nhiều trứng hơn. Nếu{' '}
              <strong>không tuân thủ đúng thời gian cách ly</strong>, trứng đẻ
              ra trong thời gian đó sẽ{' '}
              <strong>vẫn chứa một lượng kháng sinh nhất định</strong> – gọi là{' '}
              <strong>tồn dư kháng sinh</strong>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều đáng lo ngại là:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>
                  Người tiêu dùng không thể nhận biết bằng mắt thường.
                </strong>
              </li>
              <li>
                Kháng sinh này{' '}
                <strong>không mất đi hoàn toàn dù có chế biến, nấu chín</strong>
                .
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Tác hại của việc ăn trứng kém chất lượng, có tồn dư kháng sinh
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Tăng nguy cơ kháng kháng sinh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc hấp thụ liên tục một lượng nhỏ kháng sinh qua thực phẩm sẽ
              khiến vi khuẩn trong cơ thể dần <strong>nhờn thuốc</strong>. Khi
              mắc bệnh, thuốc kháng sinh <strong>không còn hiệu quả</strong>,
              dẫn đến tình trạng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Điều trị lâu hơn, tốn kém hơn.</li>
              <li>Nguy cơ nhiễm trùng nặng, biến chứng cao hơn.</li>
              <li>
                Đặc biệt nguy hiểm với <strong>trẻ nhỏ</strong> và người có hệ
                miễn dịch yếu.
              </li>
            </ul>

            <h3 className="mt-2 text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Rối loạn tiêu hóa & nhiễm khuẩn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng bẩn, trứng cũ hoặc nhiễm khuẩn (như{' '}
              <strong>Salmonella</strong>) có thể gây:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tiêu chảy, nôn mửa, sốt cao.</li>
              <li>Nhiễm trùng đường ruột cấp tính.</li>
              <li>
                Ảnh hưởng nghiêm trọng đến <strong>phụ nữ mang thai</strong> và
                người già.
              </li>
            </ul>

            <h3 className="mt-2 text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Ảnh hưởng lâu dài đến gan, thận
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tích tụ hóa chất, tồn dư kháng sinh lâu dài gây áp lực lên gan và
              thận. Về lâu dài, có thể:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Gây tổn thương tế bào gan.</li>
              <li>Ảnh hưởng chức năng lọc máu của thận.</li>
              <li>
                Tăng nguy cơ <strong>bệnh mãn tính</strong> (viêm gan, suy thận,
                rối loạn chuyển hóa).
              </li>
            </ul>

            <h3 className="mt-2 text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Ảnh hưởng sự phát triển của trẻ em
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trẻ nhỏ là đối tượng{' '}
              <strong>nhạy cảm với độc tố và chất tồn dư</strong>. Ăn trứng
              không sạch lâu dài có thể:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Ảnh hưởng hệ tiêu hóa non nớt.</li>
              <li>
                Tác động đến <strong>sự phát triển thần kinh, trí não</strong>.
              </li>
              <li>Tăng nguy cơ dị ứng thực phẩm và rối loạn miễn dịch.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lời cảnh báo từ chuyên gia
            </h2>
            <p className="text-sm italic leading-5 text-gray-700 md:text-base md:leading-6">
              Theo các chuyên gia từ Viện Dinh dưỡng Quốc gia:
            </p>
            <blockquote className="border-l-4 border-[#EB5E25] bg-gray-50 p-4 text-sm italic md:text-base rounded-lg">
              “Kháng sinh trong thực phẩm là mối đe dọa âm thầm đối với sức khỏe
              cộng đồng. Người dân cần ưu tiên thực phẩm an toàn, có nguồn gốc
              rõ ràng và được kiểm định.”
            </blockquote>
          </div>

          <div className="flex w-full flex-col items-center gap-2">
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container32}
                alt="Trứng gà sạch Pinky Egg - Hình minh họa"
                width={500}
                height={333}
                className="rounded-lg"
              />
            </div>
            <p className="text-xs italic text-gray-500">
              Trứng gà sạch Pinky Egg
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận:
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là thực phẩm bổ dưỡng, nhưng{' '}
              <strong>chỉ khi bạn chọn đúng và an toàn</strong>. Đừng vì ham rẻ
              mà đánh đổi sức khỏe của bản thân và cả gia đình.
            </p>
            <p className="text-center text-sm font-bold md:text-lg">
              Một quả trứng sạch hôm nay là cả sự an tâm cho ngày mai.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content73
