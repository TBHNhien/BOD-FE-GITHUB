'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content5 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 5)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog26Container1.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình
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
                Tháng 8 27, 2025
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
              Trứng gà chiên rau củ là món ăn quen thuộc trong nhiều gia đình
              nhờ cách làm đơn giản, nguyên liệu dễ tìm và hương vị dễ ăn. Sự
              kết hợp giữa trứng gà béo thơm cùng các loại rau củ như cà rốt,
              bắp cải, hành tây giúp món ăn vừa bắt mắt vừa thêm phần hấp dẫn
              trong bữa cơm hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần chế biến cầu kỳ, chỉ với vài bước cơ bản là bạn đã có
              thể hoàn thành một đĩa trứng gà chiên rau củ thơm ngon, mềm ngọt
              và giàu màu sắc. Đây cũng là món ăn phù hợp cho cả người lớn lẫn
              trẻ nhỏ, đặc biệt trong những ngày cần một món nhanh gọn mà vẫn đủ
              ngon miệng.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog26Container1}
              alt="Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình - Hình 1"
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà chiên rau củ là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà chiên rau củ là món ăn được làm từ trứng gà đánh đều cùng
              các loại rau củ thái nhỏ, sau đó đem chiên trên chảo đến khi chín
              vàng. Món ăn có phần trứng mềm béo, hòa cùng vị ngọt tự nhiên và
              độ giòn nhẹ của rau củ, tạo nên hương vị hài hòa, dễ ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              So với món trứng chiên thông thường, phiên bản kết hợp cùng rau củ
              mang đến cảm giác phong phú hơn về màu sắc, kết cấu và vị giác.
              Đây là lựa chọn phù hợp cho những ai muốn làm mới bữa cơm gia đình
              bằng món ăn quen mà không bị nhàm chán.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng gà chiên rau củ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món trứng gà chiên rau củ, bạn có thể chuẩn bị các nguyên
              liệu sau:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>4 quả trứng gà</li>
              <li>1 củ cà rốt, thái nhỏ</li>
              <li>1/2 quả bắp cải, thái mỏng</li>
              <li>2 lát hành tây, thái nhỏ</li>
              <li>2 tép tỏi, băm nhỏ</li>
              <li>2 muỗng canh dầu ăn</li>
              <li>Hành lá</li>
              <li>Gia vị: muối, tiêu, hạt nêm nếu thích</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món ăn thơm ngon hơn, bạn nên chọn trứng gà tươi, chất
              lượng tốt. <span className="font-bold">Pinky Egg</span> là một gợi
              ý phù hợp cho các món chiên nhờ lòng đỏ đậm màu tự nhiên, lòng
              trắng sánh và vị béo thanh, giúp món ăn lên màu đẹp và dậy mùi
              hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng gà chiên rau củ đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cà rốt gọt vỏ, rửa sạch rồi thái nhỏ. Bắp cải thái mỏng, hành tây
              cắt nhỏ, tỏi băm nhuyễn. Hành lá rửa sạch rồi cắt nhỏ để rắc lên
              trên sau khi hoàn thành món ăn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog26Container5}
                alt="Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình - Hình 2"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Đánh trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập 4 quả trứng gà vào tô, thêm một ít muối rồi đánh nhẹ tay cho
              đến khi trứng hòa quyện. Không cần đánh quá mạnh, chỉ cần để lòng
              đỏ và lòng trắng tan đều là được.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog26Container2}
                alt="Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình - Hình 3"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Xào rau củ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bắc chảo lên bếp, cho dầu ăn vào đun nóng rồi phi thơm tỏi băm.
              Sau đó cho hành tây, cà rốt và bắp cải vào xào đều đến khi rau củ
              vừa mềm. Bước này giúp rau củ chín đều, thơm hơn và dễ hòa quyện
              với trứng khi chiên.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog26Container3}
                alt="Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình - Hình 4"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Chiên trứng với rau củ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi rau củ đã mềm, đổ phần trứng đã đánh vào chảo. Dàn đều hỗn hợp
              để trứng phủ quanh rau củ. Chiên trên lửa vừa cho đến khi trứng
              chín vàng một mặt, sau đó có thể lật nhẹ hoặc để nguyên tùy sở
              thích.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Hoàn thành món ăn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trứng đã chín đều, cho ra đĩa và rắc hành lá lên trên. Món
              trứng gà chiên rau củ ngon nhất khi dùng nóng, ăn kèm cơm trắng
              hoặc chấm cùng tương ớt đều rất hợp.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog26Container4}
                alt="Trứng gà chiên rau củ – Món ngon đơn giản, dễ làm cho cả gia đình - Hình 5"
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao món trứng gà chiên rau củ được nhiều người yêu thích?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn này được yêu thích vì vừa dễ làm vừa dễ ăn. Trứng gà mang
              lại độ mềm béo, trong khi rau củ giúp món ăn đỡ ngán và có thêm vị
              ngọt tự nhiên. Màu sắc từ cà rốt, bắp cải, hành lá cũng khiến món
              ăn trông bắt mắt hơn, phù hợp cho cả bữa cơm gia đình lẫn bữa ăn
              nhẹ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, trứng gà chiên rau củ còn là món ăn linh hoạt. Bạn có
              thể thay đổi nguyên liệu theo sở thích như thêm bắp ngọt, đậu Hà
              Lan hoặc ớt chuông để món ăn phong phú hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo giúp trứng gà chiên rau củ ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Rau củ nên thái nhỏ để nhanh chín và dễ bám vào trứng.</li>
              <li>Xào rau củ trước khi chiên sẽ giúp món ăn mềm ngọt hơn.</li>
              <li>
                Chiên trứng trên lửa vừa để trứng chín đều mà không bị khô.
              </li>
              <li>
                Không nên nêm quá đậm để giữ được vị ngọt tự nhiên của rau củ.
              </li>
              <li>
                Dùng trứng tươi sẽ giúp món ăn thơm, béo và có màu sắc hấp dẫn
                hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà chiên rau củ là món ăn đơn giản nhưng luôn có sức hút
              riêng nhờ hương vị mềm béo, dễ ăn và màu sắc bắt mắt. Chỉ với
              những nguyên liệu quen thuộc và vài bước chế biến nhanh gọn, bạn
              đã có thể chuẩn bị một món ngon cho cả gia đình.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu đang tìm một món ăn vừa tiện làm vừa phù hợp với nhiều lứa
              tuổi, trứng gà chiên rau củ chắc chắn là gợi ý đáng thử. Để món ăn
              thêm thơm ngon và tròn vị, bạn cũng có thể ưu tiên chọn trứng gà
              tươi, chất lượng như Pinky Egg cho bữa cơm mỗi ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content5
