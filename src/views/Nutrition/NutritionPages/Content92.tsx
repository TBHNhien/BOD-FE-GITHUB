'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content92 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 92)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container92.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Pizza làm từ trứng Pinky Egg - Món ăn mới lạ, đủ chất và cực bắt mắt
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
                Tháng 05 19, 2026
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
                sizes="(max-width: 640px) 100vw, 576px"
              />
              <span className="text-xs text-[#737373] md:text-sm">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-2 md:gap-4">
            {/* Intro */}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu đã quá quen với các món trứng chiên, trứng xào hay súp trứng,
              pizza trứng sẽ là một lựa chọn thú vị để đổi vị cho thực đơn hằng
              ngày. Không cần bột làm đế cầu kỳ, món ăn này sử dụng trứng làm
              nền chính, kết hợp cùng các loại rau củ và topping nhiều màu sắc
              để tạo nên phiên bản &ldquo;pizza&rdquo; vừa ngon mắt vừa dễ thực
              hiện.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phần trứng mềm béo, thơm nhẹ kết hợp cùng lạp xưởng, đậu que, cà
              rốt và một chút phô mai tan chảy tạo nên món ăn vừa hấp dẫn vừa đủ
              dinh dưỡng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi sử dụng{' '}
              <span className="font-bold">
                trứng gà Pinky Egg - trứng sạch từ Mebi Farm
              </span>
              , món ăn càng nổi bật hơn nhờ nền trứng vàng óng tự nhiên, mềm mịn
              và vị béo thanh nhẹ, giúp tổng thể món ăn hài hòa hơn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container92}
                alt="Pizza làm từ trứng Pinky Egg - Hình 1"
                width={576}
                height={384}
                className="rounded-lg"
                priority
                sizes="576px"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ với vài nguyên liệu quen thuộc, bạn đã có thể làm ngay món
              pizza trứng đẹp mắt tại nhà.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Vì sao Pinky Egg */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao pizza trứng &ldquo;hợp&rdquo; Pinky Egg?
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Lòng đỏ đậm màu tự nhiên</strong>, giúp nền pizza vàng
                đẹp và hấp dẫn hơn
              </li>
              <li>
                <strong>Trứng tươi, mềm mịn</strong>, dễ tạo lớp nền chắc nhưng
                không bị khô
              </li>
              <li>
                <strong>Vị béo thanh nhẹ</strong>, kết hợp hài hòa với topping
                mặn và rau củ
              </li>
              <li>
                <strong>Không tanh</strong>, phù hợp cho các món áp chảo hoặc
                nướng
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với những món có nguyên liệu đơn giản như pizza trứng, chất lượng
              trứng ảnh hưởng khá rõ đến màu sắc và độ ngon của thành phẩm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Nguyên liệu */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm pizza trứng Pinky Egg
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              (Khẩu phần: 2-3 người)
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>4 quả trứng gà Pinky Egg</li>
              <li>2 cây lạp xưởng</li>
              <li>50g đậu que</li>
              <li>1/2 củ cà rốt</li>
              <li>1/4 củ hành tây</li>
              <li>30-50g phô mai bào sợi</li>
              <li>1 ít ngô ngọt (tùy thích)</li>
              <li>1 ít hành lá hoặc oregano khô</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gia vị:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>1/2 muỗng cà phê muối</li>
              <li>1/2 muỗng cà phê tiêu</li>
              <li>1 muỗng canh dầu ăn hoặc bơ lạt</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Cách làm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm pizza trứng Pinky Egg đơn giản tại nhà
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <div className="space-y-1 text-sm leading-5 md:space-y-2 md:text-base md:leading-6">
              <p>Lạp xưởng cắt lát mỏng hoặc cắt hạt nhỏ.</p>
              <p>Đậu que rửa sạch rồi cắt nhỏ.</p>
              <p>Cà rốt và hành tây cắt hạt lựu.</p>
              <p>
                Trứng Pinky Egg đập ra tô, thêm muối và tiêu rồi đánh nhẹ cho
                tan đều
              </p>
            </div>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Xào sơ topping
            </h3>
            <div className="space-y-1 text-sm leading-5 md:space-y-2 md:text-base md:leading-6">
              <p>Làm nóng chảo với một ít dầu hoặc bơ.</p>
              <p>
                Cho lạp xưởng, đậu que, cà rốt và hành tây vào đảo nhanh khoảng
                2-3 phút để topping chín sơ.
              </p>
              <p>Không cần xào quá lâu để giữ màu sắc đẹp mắt.</p>
            </div>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Tạo nền pizza trứng
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>Giảm nhỏ lửa.</p>
              <p>
                Đổ phần trứng đã đánh vào chảo, dàn đều tạo thành lớp nền tròn.
              </p>
              <p>Rải đều topping đã xào lên trên mặt trứng.</p>
              <p>Thêm phô mai bào sợi và ngô ngọt nếu thích.</p>
              <p>Đậy nắp khoảng 4-5 phút để trứng chín và phô mai tan chảy.</p>
              <p>
                Nhờ lòng đỏ đậm màu tự nhiên của Pinky Egg, phần nền pizza sau
                khi hoàn thành sẽ vàng đẹp và hấp dẫn hơn.
              </p>
            </div>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Hoàn thành món ăn
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                Khi mặt trứng đã chín và phô mai tan đều, lấy pizza trứng ra
                đĩa.
              </p>
              <p>
                Dùng dao cắt thành{' '}
                <span className="font-bold">6-8 miếng tam giác</span> giống
                pizza.
              </p>
              <p>Rắc thêm hành lá hoặc oregano khô để tăng hương thơm.</p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container92}
                alt="Pizza làm từ trứng Pinky Egg - Hình 2"
                width={576}
                height={456}
                className="rounded-lg"
                sizes="576px"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Mẹo */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để pizza trứng ngon hơn
            </h2>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>Cắt topping nhỏ để dễ bám mặt trứng hơn</li>
              <li>Không cho quá nhiều topping để nền trứng không bị nặng</li>
              <li>Nên dùng chảo chống dính để tạo hình pizza đẹp hơn</li>
              <li>Có thể thêm xúc xích, nấm hoặc thanh cua tùy khẩu vị</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pizza trứng là món ăn đơn giản nhưng khá thú vị nhờ hình thức bắt
              mắt, cách làm nhanh gọn và dễ tùy biến nguyên liệu. Chỉ với vài
              quả trứng cùng rau củ quen thuộc, bạn đã có thể tạo nên một món ăn
              vừa ngon miệng vừa mới lạ cho thực đơn hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với màu vàng óng tự nhiên, vị béo thanh nhẹ và độ tươi ổn định,{' '}
              <span className="font-bold">Pinky Egg của Mebi Farm</span> giúp
              món pizza trứng thêm hấp dẫn và ngon mắt hơn trong từng miếng cắt.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content92
