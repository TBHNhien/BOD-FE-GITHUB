'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content51 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 51)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container51.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Bí Quyết 3 Bước Làm Cà Phê Trứng Chuẩn Vị, Thơm Béo, Không Tanh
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
                Tháng 12 01, 2025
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
              Cà phê trứng là một trong những thức uống làm nên nét tinh tế của
              ẩm thực Hà Nội. Vị cà phê đậm đà hòa quyện lớp kem trứng béo mịn
              đã chinh phục hàng triệu du khách ghé thăm Việt Nam.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bí quyết để tạo được lớp kem trứng thơm, không tanh nằm ở chất
              lượng trứng. Đó cũng là lý do trứng gà Pinky Egg, với lòng đỏ đậm,
              thơm và tươi sạch, là lựa chọn lý tưởng cho món cà phê trứng chuẩn
              ngon.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy cùng khám phá bí quyết làm cà phê trứng béo mịn, thơm lừng và
              không hề tanh ngay tại nhà.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm cà phê trứng
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuẩn bị nguyên liệu cho 1-2 ly:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>3 thìa bột cà phê nguyên chất</li>
              <li>4 thìa sữa đặc</li>
              <li>2 quả trứng gà Pinky Egg</li>
              <li>3 thìa mật ong</li>
              <li>2 thìa đường cát</li>
              <li>Nước sôi</li>
              <li>Bột quế hoặc cacao tùy thích</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dụng cụ cần có gồm phin pha cà phê, máy đánh trứng hoặc phới lồng,
              ly sứ hoặc ly thủy tinh và chén sứ để giữ ấm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm cà phê trứng với Pinky Egg
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              1. Pha cà phê đậm đà
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tráng phin và ly bằng nước sôi để làm nóng.</li>
              <li>Cho bột cà phê vào phin, gài nắp nhẹ để bột dàn đều.</li>
              <li>Rót 30ml nước sôi, chờ 2 phút cho cà phê nở.</li>
              <li>Rót tiếp 50ml nước sôi, đậy nắp và chờ cà phê nhỏ giọt.</li>
              <li>
                Bạn sẽ có ly cà phê đen đậm vị, làm nền hoàn hảo cho cà phê
                trứng Hà Nội.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container51}
                alt="Bí Quyết 3 Bước Làm Cà Phê Trứng Chuẩn Vị, Thơm Béo, Không Tanh - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              2. Đánh bông kem trứng
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng Pinky Egg với lòng đỏ đậm màu và mùi thơm tự nhiên giúp kem
              trứng béo mịn và hạn chế mùi tanh.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tách riêng lòng đỏ và lòng trắng.</li>
              <li>
                Cho lòng đỏ Pinky Egg vào chén, thêm 3 thìa mật ong và 2 thìa
                đường cát.
              </li>
              <li>
                Dùng máy đánh trứng đánh đến khi hỗn hợp chuyển màu vàng nhạt,
                mịn và bông nhẹ.
              </li>
              <li>
                Kem trứng đạt chuẩn khi có mùi thơm, dẻo mịn và độ sánh vừa
                phải.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container51}
                alt="Bí Quyết 3 Bước Làm Cà Phê Trứng Chuẩn Vị, Thơm Béo, Không Tanh - Hình 2"
                priority
                width={576}
                height={324}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              3. Pha ly cà phê trứng hoàn chỉnh
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Cho 4 thìa sữa đặc vào ly, có thể điều chỉnh theo khẩu vị.</li>
              <li>Rót cà phê đen vừa pha vào.</li>
              <li>
                Từ từ đổ lên trên lớp kem trứng Pinky Egg đã đánh bông để tạo
                thành 3 tầng rõ rệt.
              </li>
              <li>Rắc nhẹ bột quế hoặc cacao lên mặt.</li>
              <li>
                Đặt ly cà phê trứng vào một chén sứ có rót nước nóng để giữ ấm
                và tránh trứng bị nguội.
              </li>
            </ul>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đen: cà phê</li>
              <li>Nâu nhạt: sữa</li>
              <li>Vàng kem mịn: trứng</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container51}
                alt="Bí Quyết 3 Bước Làm Cà Phê Trứng Chuẩn Vị, Thơm Béo, Không Tanh - Hình 3"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thành phẩm
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ly cà phê trứng sánh mịn, dậy mùi thơm quyến rũ. Khi nhấp một
              ngụm nhỏ, bạn sẽ cảm nhận được:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Vị đắng nhẹ của cà phê.</li>
              <li>Độ ngọt thanh của sữa.</li>
              <li>
                Lớp kem trứng Pinky Egg béo mịn, thơm tự nhiên mà không hề
                tanh.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tất cả hòa quyện hài hòa, mang đến hương vị đúng chất Hà Nội xưa:
              tinh tế, sâu lắng và đầy cảm xúc.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách thưởng thức cà phê trứng
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để ly cà phê trứng ngon nhất, bạn nên:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Uống khi còn nóng.</li>
              <li>
                Trước khi uống, dùng thìa khuấy nhẹ phần cà phê phía dưới để hòa
                đều vị.
              </li>
              <li>
                Không khuấy quá nhiều để tránh làm nguội và ảnh hưởng lớp kem
                trứng.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số người thích dùng thìa múc sâu xuống đáy, lấy cả cà phê và
              kem trứng trong mỗi muỗng để cảm nhận trọn vẹn vị béo, thơm và
              đắng hài hòa.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lưu ý quan trọng khi làm cà phê trứng
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng phải tươi sạch, sử dụng Pinky Egg giúp kem trứng thơm,
                béo và không bị tanh.
              </li>
              <li>Dụng cụ đánh trứng phải sạch và khô hoàn toàn.</li>
              <li>Cà phê càng nóng thì kem trứng càng ngon.</li>
              <li>Ưu tiên cà phê nguyên chất để đảm bảo mùi thơm đặc trưng.</li>
              <li>Tránh khuấy mạnh tay để giữ trọn hương vị.</li>
            </ul>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content51