'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content30 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 30)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container30.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Bỏ túi 4 công thức mặt nạ lòng trắng trứng gà Pinky Egg dưỡng da
            hiệu quả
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
                Tháng 2 21, 2026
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
              Lợi ích của mặt nạ lòng trắng trứng gà Pinky Egg với làn da
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng trắng trứng gà, đặc biệt là từ{' '}
              <span className="font-bold">trứng Pinky Egg</span> giàu protein,
              vitamin nhóm B như B2, B3, B5, B6… và khoáng chất, là nguyên liệu
              thiên nhiên tuyệt vời trong chăm sóc da mặt. Khi dùng làm mặt nạ,
              lòng trắng trứng giúp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Săn chắc da và hỗ trợ thu nhỏ lỗ chân lông.</li>
              <li>
                Kiểm soát dầu thừa và giảm bã nhờn – rất hữu ích cho da dầu, da
                mụn.
              </li>
              <li>Hỗ trợ làm sáng da nhờ protein và vitamin.</li>
              <li>
                Giảm thâm, ngừa lão hóa khi kết hợp với các nguyên liệu khác.
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Với Pinky Egg – những trái trứng gà được lựa chọn kỹ lưỡng – bạn
              có thể an tâm về chất lượng lòng trắng, sạch và an toàn hơn cho
              da.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Mặt nạ Pinky Egg + mật ong + chanh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">✨ Công dụng:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Giúp da sáng, mịn màng và hạn chế vết thâm.</li>
              <li>Mật ong có tác dụng chống oxy hóa, dưỡng ẩm.</li>
              <li>Chanh giúp tẩy tế bào chết nhẹ và sáng da hơn.</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container30}
                alt="Mặt nạ trứng gà mật ong - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Cách làm:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Tách 1 lòng trắng trứng Pinky Egg và đánh nhẹ đến khi nổi bọt.
              </li>
              <li>
                Thêm 1 thìa mật ong + vài giọt nước cốt chanh (nếu da nhạy cảm
                có thể bỏ chanh).
              </li>
              <li>Rửa sạch mặt, thoa hỗn hợp và giữ 10–15 phút.</li>
              <li>Rửa lại với nước ấm.</li>
              <li>
                Làm <span className="font-bold">2–3 lần/tuần</span> để thấy da
                sáng rõ hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Mặt nạ Pinky Egg + sữa chua
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">✨ Công dụng:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Axit lactic trong sữa chua giúp tẩy tế bào chết nhẹ nhàng, hỗ
                trợ làm sáng da.
              </li>
              <li>
                Lòng trắng trứng giúp làm sạch sâu và giảm tình trạng bít tắc lỗ
                chân lông.
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container30}
                alt="Mặt nạ trứng gà sữa chua - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Cách làm:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trộn 1 lòng trắng trứng Pinky Egg với 1 thìa sữa chua không
                đường.
              </li>
              <li>Thoa lên mặt đã rửa sạch, massage nhẹ.</li>
              <li>Giữ 10 phút rồi rửa lại.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Áp dụng <span className="font-bold">2–3 lần/tuần</span> để da sáng
              đều.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Mặt nạ Pinky Egg + yến mạch
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">✨ Công dụng:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Yến mạch giàu vitamin, axit amin và chất xơ, có tác dụng dưỡng
                ẩm và làm mềm da, đồng thời hỗ trợ làm sạch và giảm dầu thừa.
              </li>
              <li>
                Khi kết hợp với lòng trắng trứng Pinky Egg, công thức này giúp
                da thông thoáng và khỏe mạnh hơn nhờ khả năng tăng tuần hoàn và
                làm sạch sâu.
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container30}
                alt="Mặt nạ trứng gà yến mạch - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Cách làm:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đánh bông lòng trắng trứng Pinky Egg.</li>
              <li>Thêm 2 thìa yến mạch, trộn đều thành hỗn hợp sền sệt.</li>
              <li>
                Thoa lên mặt sau khi rửa sạch; đắp 15–20 phút rồi rửa lại.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm <span className="font-bold">2–3 lần/tuần</span> để da sáng
              đều.
            </p>
          </div>
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Mặt nạ Pinky Egg + tinh bột nghệ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">✨ Công dụng:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Tinh bột nghệ giúp hỗ trợ làm mờ thâm và cải thiện sắc da.
              </li>
              <li>
                Kết hợp cùng lòng trắng trứng sẽ giúp da trắng hồng và săn mịn
                hơn.
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container30}
                alt="Mặt nạ trứng gà tinh bột nghệ - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Cách làm:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đánh lòng trắng trứng Pinky Egg đến bông.</li>
              <li>Trộn với 1 thìa tinh bột nghệ đến khi hoà đều.</li>
              <li>Thoa lên mặt và thư giãn 15 phút rồi rửa sạch.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sử dụng <span className="font-bold">2–3 lần/tuần</span> để cải
              thiện thâm nám và da sạm màu.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chăm sóc da từ thiên nhiên không cần quá cầu kỳ, chỉ cần bạn kiên
              trì và chọn đúng nguồn nguyên liệu sạch. Với những quả trứng gà
              Pinky Egg tươi mới từ Mebi Farm, bạn hoàn toàn có thể tự tin nuôi
              dưỡng làn da mịn màng, trắng sáng ngay tại nhà một cách an toàn
              nhất.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy thử áp dụng các công thức trên ngay hôm nay để cảm nhận sự
              thay đổi tích cực của làn da nhé!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content30
