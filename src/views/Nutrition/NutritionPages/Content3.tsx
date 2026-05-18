'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content3 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 3);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog24Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Canh cà chua trứng – Món canh thanh nhẹ, quen thuộc của bữa ăn gia
            đình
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Canh cà chua trứng là món canh quen thuộc trong nhiều gia đình nhờ
              cách nấu đơn giản, nguyên liệu dễ tìm và hương vị thanh nhẹ, dễ
              ăn. Vị chua dịu của cà chua kết hợp cùng trứng gà mềm thơm tạo nên
              món canh nóng hổi, rất hợp cho những bữa cơm hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài tên gọi quen thuộc là canh cà chua trứng, nhiều người còn
              gọi món này là canh mây. Cách gọi này xuất phát từ phần trứng khi
              được đổ vào nước canh nóng sẽ tạo thành những vân trứng mềm, mỏng
              và bồng bềnh như mây, vừa đẹp mắt vừa làm món canh thêm hấp dẫn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần quá nhiều thời gian chuẩn bị, chỉ với vài nguyên liệu cơ
              bản là bạn đã có thể nấu được một tô canh cà chua trứng ngon
              miệng. Đây cũng là món ăn phù hợp cho cả người lớn lẫn trẻ nhỏ,
              đặc biệt vào những ngày muốn ăn món gì đó nhẹ bụng nhưng vẫn đủ
              hấp dẫn.
            </p>
          </div>

          <Image
            src={appImages.blog24Banner}
            alt="Canh cà chua trứng – Món canh thanh nhẹ, quen thuộc của bữa ăn gia
            đình - Hình 1"
            priority
            height={324}
            width={576}
            className="rounded-[8px]"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Canh cà chua trứng là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Canh cà chua trứng là món canh thanh mát, phổ biến trong bữa cơm
              gia đình Việt. Điểm đặc trưng của món ăn này chính là sự kết hợp
              giữa vị chua nhẹ tự nhiên của cà chua chín đỏ và vị béo thơm, mềm
              mại của trứng gà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món canh này còn có một tên gọi rất mỹ miều là{' '}
              <span className="font-medium italic text-[#EB5E25]">
                &quot;canh mây&quot;
              </span>
              . Sở dĩ có tên gọi này là nhờ kỹ thuật đổ trứng vào nước dùng đang
              sôi, tạo nên những đường vân trứng mỏng, bồng bềnh và nhẹ tênh như
              những đám mây trôi trong bát canh. Không chỉ ngon miệng, canh cà
              chua trứng còn mang lại màu sắc bắt mắt với sắc đỏ của cà chua,
              sắc vàng của trứng và xanh mướt của hành lá.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu nấu canh cà chua trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để nấu canh cà chua trứng cho 2–3 người ăn, bạn có thể chuẩn bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>2-3 quả cà chua</li>
              <li>2 quả trứng gà</li>
              <li>Hành lá hoặc ngò rí</li>
              <li>Hành tím hoặc tỏi băm</li>
              <li>Hành lá cắt nhỏ</li>
              <li>Gia vị: muối, nước mắm, hạt nêm, tiêu</li>
              <li>Dầu ăn</li>
              <li>Nước lọc</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với món canh này, nhiều người thường chọn trứng tươi để phần trứng
              khi cho vào canh mềm hơn, lên màu đẹp hơn và có vị béo thanh tự
              nhiên. Nếu muốn món ăn trông bắt mắt hơn, bạn có thể dùng{' '}
              <span className="font-bold">Pinky Egg</span>.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách nấu canh cà chua trứng đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cà chua rửa sạch, bổ múi cau hoặc cắt nhỏ tùy thích. Hành lá rửa
              sạch rồi cắt nhỏ. Trứng đập ra tô và đánh nhẹ cho tan đều.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Xào cà chua
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho một ít dầu vào nồi, phi thơm hành tím hoặc tỏi băm. Sau đó cho
              cà chua vào xào sơ cùng một ít gia vị để cà chua mềm và lên màu
              đẹp hơn.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Nấu canh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi cà chua đã mềm, cho lượng nước vừa đủ vào nồi rồi đun sôi. Nêm
              nếm lại cho vừa khẩu vị.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Cho trứng vào canh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi nước canh sôi nhẹ, từ từ đổ trứng vào nồi và khuấy nhẹ để tạo
              vân trứng đẹp mắt. Đây cũng chính là lúc món canh tạo nên hiệu ứng
              “mây” mềm đặc trưng mà nhiều người vẫn quen gọi là canh mây. Nếu
              thích miếng trứng rõ hơn, bạn có thể đổ chậm tay và hạn chế khuấy
              mạnh.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Hoàn thành món ăn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho hành lá vào, tắt bếp và múc canh ra tô. Canh cà chua trứng
              ngon nhất khi dùng nóng, ăn cùng cơm trắng rất vừa miệng.
            </p>
          </div>

          <Image
            src={appImages.blog24Container1}
            alt="Canh cà chua trứng – Món canh thanh nhẹ, quen thuộc của bữa ăn gia
            đình - Hình 2"
            height={380}
            width={576}
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để canh cà chua trứng ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Xào cà chua trước khi nấu sẽ giúp nước canh có màu đẹp và vị đậm
                hơn.
              </li>
              <li>
                Đánh trứng nhẹ tay để trứng tan đều nhưng không bị nổi quá nhiều
                bọt.
              </li>
              <li>
                Cho trứng vào khi nước đang sôi nhẹ để tạo vân trứng mềm đẹp.
              </li>
              <li>
                Không nên nêm quá mặn để giữ vị thanh tự nhiên của món canh.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Canh cà chua trứng, hay còn được nhiều người gọi thân thuộc là
              canh mây, là món canh đơn giản, dễ nấu nhưng vẫn rất đưa cơm nhờ
              vị chua dịu, thanh nhẹ và dễ ăn. Chỉ với vài nguyên liệu quen
              thuộc, bạn đã có thể chuẩn bị một món canh nóng hổi cho bữa cơm
              gia đình.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món canh thêm đẹp mắt và tròn vị hơn, bạn có thể chọn
              trứng tươi như Pinky Egg để phần trứng mềm, thơm và lên màu hấp
              dẫn hơn.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content3
