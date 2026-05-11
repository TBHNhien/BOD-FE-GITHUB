'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content20 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 20)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container20.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Trứng xào rau ngót - Món ăn dân dã, thanh mát và dễ làm cho bữa cơm
            gia đình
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
              Trứng xào rau ngót là món ăn quen thuộc trong nhiều gia đình nhờ
              cách làm đơn giản, nguyên liệu dễ tìm và hương vị thanh mát, dễ
              ăn. Vị mềm thơm của trứng kết hợp cùng rau ngót xanh ngọt tự nhiên
              tạo nên một món xào dân dã nhưng vẫn rất cuốn cơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ dễ nấu, món ăn này còn được nhiều người yêu thích vì
              mang cảm giác nhẹ bụng, thanh vị. Rau ngót là loại rau giàu
              vitamin A, vitamin C, kali, sắt và có lượng đạm thực vật khá tốt,
              nên thường được chọn cho những bữa cơm muốn ăn đơn giản mà vẫn đủ
              dinh dưỡng. Vì vậy, nhiều người xem trứng xào rau ngót là món ăn
              giúp cơ thể đỡ mệt và bớt cảm giác nặng nề hơn sau những ngày ăn
              uống nhiều dầu mỡ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng xào rau ngót là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng xào rau ngót là món ăn được làm từ rau ngót tươi xào cùng
              trứng gà đã đánh tan. Khi chế biến đúng cách, rau ngót vẫn giữ
              được độ mềm vừa phải, vị ngọt thanh tự nhiên, còn trứng thì béo
              nhẹ và thơm, bám đều vào rau rất hấp dẫn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              So với các món xào nhiều dầu mỡ, trứng xào rau ngót mang lại cảm
              giác nhẹ nhàng, dễ ăn và phù hợp với bữa cơm gia đình hằng ngày.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container20}
                alt="Trứng xào rau ngót là gì? - hình 1"
                priority
                width={576}
                height={380}
              />
            </div>

          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng xào rau ngót
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món trứng xào rau ngót cho 2-3 người ăn, bạn có thể chuẩn
              bị:
            </p>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1 bó rau ngót</li>
              <li>2-3 quả trứng gà</li>
              <li>2 tép tỏi băm</li>
              <li>Gia vị: muối, nước mắm, hạt nêm, tiêu</li>
              <li>Dầu ăn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với món này, nhiều người thường chọn trứng tươi để phần trứng khi
              xào thơm hơn, mềm hơn và có màu đẹp hơn. Nếu muốn món ăn trông bắt
              mắt hơn, bạn có thể dùng Pinky Egg với lòng đỏ đậm màu tự nhiên,
              lòng trắng sánh và vị béo thanh nhẹ.
            </p>

          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng xào rau ngót đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Rau ngót nhặt lấy lá và phần non, rửa sạch rồi để ráo. Nếu lá to,
              có thể vò nhẹ hoặc bóp sơ để rau mềm hơn khi xào. Trứng đập ra tô,
              thêm một chút muối rồi đánh nhẹ tay cho tan đều.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Xào rau ngót
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bắc chảo lên bếp, cho một ít dầu ăn vào đun nóng rồi phi thơm tỏi
              băm. Sau đó cho rau ngót vào xào nhanh trên lửa vừa. Có thể thêm
              một chút gia vị để rau thấm vị hơn.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Cho trứng vào
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi rau ngót bắt đầu mềm, đổ trứng đã đánh vào chảo. Đảo nhẹ tay
              để trứng bám đều vào rau. Không nên đảo quá mạnh để món ăn giữ
              được độ mềm tự nhiên.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Nêm nếm và hoàn thành
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trứng chín tới, nêm nếm lại cho vừa ăn rồi tắt bếp. Có thể rắc
              thêm một ít tiêu để món ăn thơm hơn. Trứng xào rau ngót ngon nhất
              khi dùng nóng với cơm trắng.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container20}
                alt="Cách làm trứng xào rau ngót đơn giản tại nhà - hình 1"
                priority
                height={300}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để trứng xào rau ngót ngon hơn
            </h2>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Không xào rau quá lâu để giữ vị ngọt tự nhiên.</li>
              <li>Đánh trứng vừa tan là được, không cần đánh quá mạnh.</li>
              <li>Cho trứng vào khi rau vừa mềm để món ăn không bị khô.</li>
              <li>Phi tỏi trước khi xào sẽ giúp món ăn dậy mùi thơm hơn.</li>
              <li>
                Dùng trứng tươi sẽ giúp món ăn có màu đẹp và vị béo nhẹ hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao món trứng xào rau ngót được nhiều người yêu thích?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn này được yêu thích vì vừa đơn giản vừa dễ ăn. Rau ngót có
              vị thanh mát, giàu vitamin và khoáng chất, đồng thời cung cấp một
              lượng đạm thực vật khá tốt, nên khi kết hợp với trứng sẽ tạo nên
              món ăn hài hòa, không ngấy và phù hợp cho những bữa cơm cần sự nhẹ
              nhàng mà vẫn đủ chất. Hàm lượng kali trong rau ngót cũng là một
              trong những lý do khiến nhiều người chuộng loại rau này trong bữa
              ăn hằng ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng xào rau ngót là món ăn dân dã nhưng rất dễ gây nhớ nhờ vị
              thanh ngọt tự nhiên, mềm thơm và dễ ăn. Không chỉ nhanh gọn trong
              cách làm, món ăn này còn phù hợp với những bữa cơm cần sự nhẹ
              bụng, thanh vị và đủ dinh dưỡng hơn. Nếu muốn món ăn thêm hấp dẫn
              và tròn vị hơn, bạn có thể chọn trứng tươi như Pinky Egg để phần
              trứng mềm, thơm và có màu sắc bắt mắt hơn khi xào.
            </p>

          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content20
