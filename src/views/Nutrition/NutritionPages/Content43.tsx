'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content43 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 43)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container43.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ ai cũng làm được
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
              Trứng luộc là món ăn quen thuộc, tưởng như rất dễ làm nhưng chỉ
              cần sơ suất nhỏ, trứng có thể bị nứt vỏ, lòng trắng bám chặt khiến
              việc bóc trở nên khó khăn, làm món ăn kém đẹp và giảm hương vị.
              Thực tế, chỉ với vài mẹo đơn giản và cách làm đúng, bạn hoàn toàn
              có thể luộc được trứng gà chín vừa, lòng đỏ đẹp mắt và bóc vỏ
              nhanh gọn, không bị vỡ nát. Dưới đây là những mẹo luộc và bóc
              trứng dễ áp dụng, giúp tiết kiệm thời gian và đặc biệt phù hợp với
              các bà nội trợ bận rộn trong cuộc sống hàng ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Các mẹo luộc và bóc trứng hiệu quả
            </h2>

            {/* Mẹo 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 1: Ngâm trứng trong nước lạnh trước khi luộc
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi rửa sạch trứng gà, cho trứng vào nồi nước lạnh và ngâm vài
              phút rồi mới bật bếp. Việc này giúp trứng thích nghi dần với nhiệt
              độ nước, hạn chế tình trạng sốc nhiệt khi đun, từ đó giúp{' '}
              <span className="font-bold">
                trứng không bị nứt vỏ trong quá trình luộc
              </span>
              .
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 2: Luộc trứng với lửa vừa
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bạn không nên dùng lửa lớn để luộc trứng. Luộc với{' '}
              <span className="font-bold">lửa vừa</span> giúp nước và trứng nóng
              lên từ từ, áp suất bên trong vỏ không tăng đột ngột, nhờ đó trứng
              chín đều, giữ nguyên hình dáng và hạn chế nứt vỡ.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 3: Nhỏ vài giọt giấm trắng hoặc baking soda
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong lúc luộc, bạn có thể cho vào nồi:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Vài giọt giấm trắng</span> để giúp
                lòng trắng đông kết tốt hơn, hạn chế trứng bị vỡ.
              </li>
              <li>
                Hoặc{' '}
                <span className="font-bold">1 muỗng cà phê baking soda</span>{' '}
                khi nước bắt đầu sôi. Baking soda làm tăng độ kiềm của nước,
                giúp lòng trắng ít bám vào vỏ hơn, rất tiện khi luộc trứng để
                làm salad hoặc chuẩn bị bữa ăn cho bé.
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 4: Ngâm trứng vào nước lạnh ngay sau khi luộc
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi ủ nóng xong, bạn vớt trứng ra và cho ngay vào tô nước
              lạnh. Nhờ sự co giãn nhiệt, lớp vỏ sẽ tách khỏi lòng trắng, giúp{' '}
              <span className="font-bold">
                bóc vỏ trứng dễ hơn và không bị dính
              </span>
              .
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 5 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 5: Bóc trứng trong tô nước – cách đơn giản mà hiệu quả
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi trứng luộc chín và để nguội, bạn chuẩn bị{' '}
              <span className="font-bold">một tô nước ở nhiệt độ phòng</span>.
              Thả trứng vào tô, gõ nhẹ trứng vào thành tô để vỏ nứt ra rồi bóc
              trực tiếp <span className="font-bold">ngay trong nước</span>. Nước
              sẽ len vào giữa lớp vỏ và lòng trắng, giúp vỏ{' '}
              <span className="font-bold">trượt ra dễ hơn</span>, hạn chế tình
              trạng vỏ dính chặt làm rách trứng.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 5"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 6 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 6: Lăn trứng trên mặt bàn – bóc nhanh, không tốn sức
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặt trứng lên mặt bàn,{' '}
              <span className="font-bold">gõ nhẹ cho nứt vỏ</span>, sau đó dùng
              lòng bàn tay <span className="font-bold">lăn trứng qua lại</span>{' '}
              với lực vừa phải. Những vết nứt nhỏ sẽ lan đều quanh vỏ, giúp{' '}
              <span className="font-bold">
                lớp màng bám bên trong tự bong ra
              </span>
              . Khi đó, bạn chỉ cần bóc từ{' '}
              <span className="font-bold">đầu to của trứng</span>, nơi thường có
              khoảng không khí, sẽ dễ hơn rất nhiều.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri6Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 6"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 7 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 7: Lắc trứng trong hộp nhựa đậy nắp kín
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu không có nhiều thời gian, bạn chỉ cần:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Cho trứng luộc vào{' '}
                <span className="font-bold">ly hoặc hũ có nắp</span>
              </li>
              <li>Thêm nước lạnh</li>
              <li>
                Đậy nắp và <span className="font-bold">lắc mạnh vài giây</span>
              </li>
              <li>
                Vỏ trứng sẽ nứt và bong ra nhanh chóng. Lấy trứng ra bóc lại lần
                nữa là xong.
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri7Container43}
                alt="7 Mẹo luộc trứng không nứt vỏ, bóc siêu dễ - Hình 7"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với{' '}
              <span className="font-bold">
                trứng gà Pinky Egg của Mebi Farm
              </span>{' '}
              được sản xuất theo quy trình khép kín, đảm bảo độ tươi, vỏ chắc,
              lòng trắng dai mịn và lòng đỏ có màu tự nhiên đẹp mắt. Nhờ chất
              lượng ổn định, trứng ít bị nứt khi luộc, dễ bóc vỏ và giữ trọn
              hương vị thơm ngon. Khi kết hợp cùng các mẹo luộc trên, Pinky Egg
              không chỉ giúp món trứng luộc thêm hấp dẫn mà còn mang lại sự tiện
              lợi và an tâm cho các bà nội trợ bận rộn trong cuộc sống hàng
              ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content43
