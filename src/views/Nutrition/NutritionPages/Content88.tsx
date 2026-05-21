'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content88 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 88)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container88.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng xào nấm hương - Món ăn thơm ngon, thanh nhẹ và dễ làm tại nhà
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
                Tháng 05 14, 2026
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
              Trứng xào nấm hương là món ăn đơn giản nhưng rất dễ tạo thiện cảm
              ngay từ mùi thơm đặc trưng. Nấm hương có vị ngọt nhẹ, dai mềm vừa
              phải, khi kết hợp cùng trứng gà béo thơm sẽ tạo nên món ăn hài
              hòa, thanh vị và khá “hao cơm”.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần quá nhiều nguyên liệu hay kỹ thuật cầu kỳ, đây là món
              phù hợp cho những ngày bận rộn nhưng vẫn muốn chuẩn bị một bữa ăn
              nóng hổi, đủ chất và dễ ăn cho cả gia đình.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container88}
                alt="Trứng xào nấm hương - Món ăn thơm ngon, thanh nhẹ và dễ làm tại nhà - Hình 1"
                priority
                width={576}
                height={324}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng xào nấm hương được nhiều người yêu thích?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sức hút của món ăn này đến từ sự kết hợp hài hòa giữa nguyên liệu
              quen thuộc:
            </p>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Nấm hương có mùi thơm đặc trưng, vị ngọt nhẹ tự nhiên.</li>
              <li>Trứng gà mềm béo, giúp món ăn cân bằng và dễ ăn hơn.</li>
              <li>Cách chế biến nhanh gọn, phù hợp cho bữa cơm hằng ngày.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, món ăn này cũng khá linh hoạt, có thể ăn cùng cơm nóng
              hoặc dùng kèm cháo, mì đều phù hợp.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng xào nấm hương
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              (Cho 2-3 người ăn)
            </p>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>3 quả trứng gà</li>
              <li>8-10 tai nấm hương tươi hoặc 5-6 tai nấm hương khô</li>
              <li>2 tép tỏi băm</li>
              <li>1 ít hành lá hoặc ngò tùy thích</li>
              <li>1 muỗng canh dầu ăn</li>
            </ul>

            <h3 className="text-base leading-6 md:text-lg md:leading-7">
              Gia vị:
            </h3>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1/2 muỗng cà phê muối</li>
              <li>1/2 muỗng cà phê tiêu</li>
              <li>1 muỗng cà phê nước mắm hoặc hạt nêm</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để món ăn có màu sắc đẹp và phần trứng mềm hơn khi xào, nhiều
              người thường ưu tiên chọn trứng tươi, chất lượng ổn định. Nếu
              thích phần trứng lên màu vàng đậm và thơm nhẹ hơn, bạn có thể tham
              khảo Pinky Egg.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng xào nấm hương đơn giản tại nhà
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng nấm hương khô, ngâm nấm trong nước ấm khoảng 15-20 phút
              cho nở mềm rồi rửa sạch, cắt bỏ chân cứng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng nấm tươi, rửa nhanh và để ráo, sau đó thái lát vừa ăn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng đập ra tô, thêm một chút muối và tiêu rồi đánh nhẹ tay cho
              tan đều.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Xào nấm hương
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bắc chảo lên bếp, cho dầu ăn vào đun nóng rồi phi thơm tỏi.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho nấm vào xào trên lửa vừa khoảng 2-3 phút đến khi nấm mềm nhẹ
              và dậy mùi thơm.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Có thể nêm trước một chút gia vị để nấm đậm đà hơn.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Cho trứng vào
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi nấm vừa chín tới, dàn đều nguyên liệu trong chảo rồi đổ trứng
              vào.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đợi trứng se nhẹ rồi đảo đều để trứng bám quanh phần nấm.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng trứng tươi, món ăn thường sẽ mềm hơn và giữ được độ ẩm
              tốt hơn khi xào.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Hoàn thành món ăn
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trứng vừa chín tới, nêm nếm lại cho vừa khẩu vị.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thêm hành lá hoặc tiêu xay rồi tắt bếp.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món trứng xào nấm hương nên dùng nóng để cảm nhận rõ mùi thơm đặc
              trưng của nấm và độ mềm béo của trứng.
            </p>

            <div className="flex w-full justify-center overflow-hidden ">
              <Image
                src={appImages.nutri2Container88}
                alt="Trứng xào nấm hương - Món ăn thơm ngon, thanh nhẹ và dễ làm tại nhà - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để trứng xào nấm hương ngon hơn
            </h2>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Không xào nấm quá lâu để tránh mất độ ngọt tự nhiên.</li>
              <li>Đánh trứng vừa tan là đủ, không cần đánh quá mạnh.</li>
              <li>
                Cho trứng vào sau khi nấm vừa chín để món ăn không bị khô.
              </li>
              <li>Nếu dùng nấm khô, nên ngâm đủ mềm để món ăn dễ ăn hơn.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Giá trị dinh dưỡng của trứng xào nấm hương
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ ngon miệng, món ăn này còn khá cân bằng dinh dưỡng:
            </p>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Bổ sung protein từ trứng.</li>
              <li>Nấm hương chứa chất xơ, vitamin và khoáng chất tự nhiên.</li>
              <li>Phù hợp cho bữa ăn nhẹ nhàng, thanh vị và dễ tiêu hóa.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng xào nấm hương là món ăn đơn giản nhưng khá tinh tế nhờ hương
              thơm đặc trưng, vị thanh nhẹ và cách chế biến nhanh gọn. Chỉ với
              vài nguyên liệu quen thuộc, bạn đã có thể chuẩn bị một món ngon dễ
              ăn cho bữa cơm gia đình.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một món xào nhẹ nhàng nhưng vẫn đủ hấp dẫn để đổi vị cho thực đơn
              hằng ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content88
