'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content38 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 38)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container38.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            5 ý tưởng đồ trang trí xinh xắn từ vỏ trứng Pinky Egg tái chế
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
                Tháng 01 02, 2026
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
              Vỏ trứng tưởng chừng chỉ là rác nhà bếp, nhưng chỉ cần làm sạch
              đúng cách là bạn đã có chất liệu cực rẻ để biến thành những món
              decor xinh xắn. Với Pinky Egg, chúng ta có một loạt ý tưởng tái
              chế vỏ trứng theo tông hồng pastel nhẹ nhàng, dễ thương, hợp để
              trang trí bàn học, góc làm việc, bệ cửa sổ hoặc làm quà handmade.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dưới đây là bài hướng dẫn chi tiết để bạn làm đồ trang trí từ vỏ
              trứng gà Pinky Egg tái chế theo nhiều phiên bản khác nhau: chậu
              cây mini, tóc cỏ, bình hoa, tiểu cảnh nấm và cây hoa nghệ thuật.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Chuẩn bị vỏ trứng Pinky Egg
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bạn cần
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Vỏ trứng gà, tách đôi hoặc tách theo sở thích</li>
              <li>Nước rửa chén, bàn chải mềm</li>
              <li>Giấm hoặc chanh để khử mùi</li>
              <li>Khăn giấy hoặc phơi nắng</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm chuẩn
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Rửa vỏ trứng với nước rửa chén, chà nhẹ.</li>
              <li>
                Bóc lớp màng trắng bên trong để giảm mùi và giúp vỏ bền hơn khi
                sơn hoặc dán keo.
              </li>
              <li>Ngâm nhanh với nước ấm và vài giọt giấm hoặc chanh, sau đó tráng lại.</li>
              <li>Để thật khô rồi bắt đầu trang trí.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Chậu sen đá mini từ vỏ trứng gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuẩn bị thêm đất trồng, sỏi nhỏ và sen đá hoặc cây mini.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Vẽ họa tiết nhỏ như mặt cười, sao, trái tim hoặc hoa bằng bút marker.</li>
              <li>Lót đáy bằng sỏi rồi thêm đất.</li>
              <li>
                Trồng sen đá, đặt vỏ trứng lên khay trứng để tạo thành một set
                decor xinh xắn.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container38}
                alt="5 ý tưởng đồ trang trí xinh xắn từ vỏ trứng Pinky Egg tái chế - Hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Tóc cỏ ngộ nghĩnh từ vỏ trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuẩn bị thêm bông gòn hoặc khăn giấy, hạt cỏ hoặc lúa mì và mắt
              nhựa.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Đặt vỏ trứng vào chén đựng trứng để đứng vững.</li>
              <li>Cho bông gòn vào trong, làm ẩm vừa đủ.</li>
              <li>Rắc hạt lên bề mặt, ấn nhẹ.</li>
              <li>Dán mắt nhựa, vẽ miệng, má hồng và thêm nơ để sáng tạo hơn.</li>
              <li>Đặt nơi có ánh sáng tán xạ, giữ ẩm nhẹ.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau 5-10 ngày, tóc mọc dài và bạn có thể tỉa tóc tạo kiểu.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container38}
                alt="5 ý tưởng đồ trang trí xinh xắn từ vỏ trứng Pinky Egg tái chế - Hình 2"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Tiểu cảnh vườn hoa mini từ vỏ trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuẩn bị thêm hoa nhỏ như cúc baby, cúc tana và khay sỏi.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Rải sỏi lên chậu cây nhỏ để cố định vỏ trứng.</li>
              <li>Cho ít nước và xốp cắm hoa mini rồi cắm hoa theo cụm nhỏ.</li>
              <li>Mix cao thấp để nhìn tự nhiên.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gợi ý tone Pinky Egg: hoa trắng kết hợp nhụy vàng nhạt sẽ rất hợp.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container38}
                alt="5 ý tưởng đồ trang trí xinh xắn từ vỏ trứng Pinky Egg tái chế - Hình 3"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Nấm chấm bi từ vỏ trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuẩn bị thêm que gỗ hoặc que xiên, rêu, keo nến, màu nước và bút
              xóa.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Dùng nửa vỏ trứng làm mũ nấm, sơn hồng hoặc đỏ, vàng tùy sở thích.</li>
              <li>Chấm bi trắng bằng bút xóa.</li>
              <li>Gắn vỏ trứng lên que gỗ làm cuống nấm.</li>
              <li>
                Làm đế rêu bằng xốp hoặc miếng gỗ, cắm nấm và thêm sỏi, lá mini
                để trông thật hơn.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri4Container38}
                alt="5 ý tưởng đồ trang trí xinh xắn từ vỏ trứng Pinky Egg tái chế - Hình 4"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Cây hoa nghệ thuật từ vỏ trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuẩn bị thêm dây đồng hoặc dây kẽm, kìm, chậu nhỏ, sỏi, rêu, keo,
              dây đèn led mini và hoa khô.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm
            </h3>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Uốn thân và nhánh bằng dây đồng.</li>
              <li>Cố định thân vào chậu bằng sỏi và keo, phủ rêu mặt chậu.</li>
              <li>Gắn vỏ trứng hồng lên các nhánh để tạo nụ hoa.</li>
              <li>
                Nếu muốn nổi bật hơn, có thể cho hoa khô nhỏ và đèn led vào vỏ
                trứng để làm điểm nhấn.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri5Container38}
                alt="5 ý tưởng đồ trang trí xinh xắn từ vỏ trứng Pinky Egg tái chế - Hình 5"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bí kíp để Pinky Egg bền đẹp lâu
            </h2>
            <ul className="pl-2 list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Phủ một lớp keo sữa pha loãng hoặc sơn bóng để vỏ trứng cứng và sạch hơn.</li>
              <li>Tránh nơi ẩm, hạn chế va chạm và vệ sinh nhẹ.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg với vỏ trứng gà tái chế có thể biến hóa thành chậu cây
              mini, bình hoa hồng pastel, tóc cỏ siêu cưng và cả tiểu cảnh cổ
              tích. Vừa đẹp, vừa xanh, lại dễ làm tại nhà. Hãy thử chọn một mẫu
              bạn thích và bắt tay làm ngay hôm nay.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content38