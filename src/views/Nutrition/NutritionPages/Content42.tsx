'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content42 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 42)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container42.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Cách làm trứng hấp kiểu Hàn Quốc với Pinky Egg — Mềm mịn, bồng bềnh
            ngay tại nhà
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
                Tháng 12 23, 2025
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
              Trứng hấp Hàn Quốc đã trở thành món ăn &quot;quốc dân&quot; trong
              bữa cơm gia đình nhờ vào kết cấu mềm mịn, bồng bềnh và hương vị
              đậm đà, dễ làm nhưng lại vô cùng cuốn hút khi thưởng thức nóng
              hổi. Khi kết hợp cùng{' '}
              <span className="font-bold">trứng gà Pinky Egg</span>, món trứng
              hấp này càng trở nên nổi bật hơn bao giờ hết. Vị trứng thơm tự
              nhiên, không tanh, cùng màu sắc vàng óng ánh đẹp mắt, mang lại cảm
              giác vừa ngon miệng vừa bổ dưỡng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Vì sao trứng hấp ngon hơn khi dùng Pinky Egg?
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Chất lượng tươi ngon:</span> Trứng
                gà Pinky Egg được sản xuất theo quy trình khép kín, đảm bảo
                trứng luôn đạt tiêu chuẩn về sự tươi ngon, sạch sẽ và giàu dinh
                dưỡng, mang đến sự an tâm tuyệt đối cho người tiêu dùng.
              </li>
              <li>
                <span className="font-bold">Hương vị ngon đặc biệt:</span> Với
                Pinky Egg, bạn sẽ không còn lo lắng về mùi tanh của trứng. Lòng
                trắng trứng sánh mịn, lòng đỏ dẻo và béo ngậy, giúp món trứng
                hấp trở nên thơm ngon, hấp dẫn và đặc biệt hơn rất nhiều.
              </li>
              <li>
                <span className="font-bold">Dinh dưỡng vượt trội:</span> Cung
                cấp đầy đủ protein, vitamin và khoáng chất, trứng giúp tăng
                cường sức khỏe, duy trì thể trạng khỏe mạnh, và là lựa chọn
                tuyệt vời cho cả gia đình.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Nguyên liệu làm trứng hấp Hàn Quốc (dành cho 2–3 người):
            </h3>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà Pinky Egg (5 quả)</li>
              <li>Tảo bẹ Dashima: 10 g (hoặc mua gói dashi/tảo bẹ Hàn)</li>
              <li>Muối: ¼ hoặc ½ muỗng (tuỳ khẩu vị)</li>
              <li>Dầu mè: 1 muỗng canh</li>
              <li>Hành lá: 1 nhánh</li>
              <li>Vừng (mè): 10 g</li>
              <li>Tiêu: 1 muỗng cà phê</li>
              <li>Nước: 1,5 chén</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container42}
                alt="Cách làm trứng hấp kiểu Hàn Quốc với Pinky Egg — Mềm mịn, bồng bềnh ngay tại nhà - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng hấp Hàn Quốc với Pinky Egg
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Đánh trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập 5 quả Pinky Egg vào tô. Thêm muối và tiêu, đánh nhẹ tay đến
              khi trứng tan đều. Mẹo: Đánh vừa đủ để trứng hoà quyện, không cần
              đánh quá bông.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container42}
                alt="Trứng hấp Hàn Quốc bông mịn, thơm ngon với trứng Pinky Egg - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Nấu nước tảo bẹ (tạo vị ngọt thanh nhẹ nhàng)
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho 1,5 chén nước và tảo bẹ Dashima vào nồi. Đun lửa vừa đến khi
              nước sôi lăn tăn và thơm nhẹ mùi tảo. Khi hỗn hợp nước tảo bẹ sôi,
              vớt tảo bẹ ra.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container42}
                alt="TCách làm trứng hấp kiểu Hàn Quốc với Pinky Egg — Mềm mịn, bồng bềnh ngay tại nhà - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Nấu và khuấy trứng (tạo độ bông mịn)
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Giảm lửa vừa – nhỏ. Từ từ đổ hỗn hợp trứng vào nồi nước tảo bẹ.
              Dùng đũa hoặc muỗng khuấy đều liên tục đến khi trứng bắt đầu sệt
              lại. <span className="font-bold">Mẹo quan trọng:</span> Khuấy kỹ
              phần trứng ở đáy nồi để tránh cháy và giúp kết cấu mịn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container42}
                alt="Cách làm trứng hấp kiểu Hàn Quốc với Pinky Egg — Mềm mịn, bồng bềnh ngay tại nhà - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Hấp trứng (để trứng &quot;nở bồng bềnh&quot;)
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vặn lửa thật nhỏ. Đậy nắp nồi và hấp/om 2–3 phút để trứng nở
              phồng. Tắt bếp, mở nắp, rưới một ít dầu mè, rắc vừng và hành lá
              lên trên và món trứng hấp thơm ngon đã sẵn sàng thưởng thức. Nếu
              dùng nồi không kín hơi: có thể úp tô lên miệng nồi để giữ hơi tốt
              hơn và tạo không gian cho trứng nở.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container42}
                alt="Cách làm trứng hấp kiểu Hàn Quốc với Pinky Egg — Mềm mịn, bồng bềnh ngay tại nhà - Hình 5"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món trứng hấp càng tối giản càng cần trứng ngon. Với{' '}
              <span className="font-bold">Pinky Egg của Mebi Farm</span>, bạn dễ
              dàng có thành phẩm bông mịn, lên màu đẹp và thơm ngọt tự nhiên.
              Lưu lại công thức và bắt đầu &quot;nâng cấp&quot; bữa ăn mỗi ngày
              từ những điều nhỏ nhất — thử làm cùng Pinky Egg để cảm nhận trọn
              vẹn vị ngon tự nhiên trong từng muỗng trứng nóng hổi.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content42
