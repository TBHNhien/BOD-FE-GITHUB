'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content93 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 93)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container93.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng nướng Pinky Egg - Món ăn lạ miệng, thơm béo và dễ làm tại nhà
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
            {/* Intro */}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu đã quen với các món trứng luộc, trứng chiên hay trứng hấp,
              trứng nướng sẽ là một lựa chọn khá thú vị để đổi vị cho thực đơn
              hằng ngày. Điểm đặc biệt của món ăn này nằm ở cách chế biến độc
              đáo: giữ nguyên phần vỏ trứng, nêm nếm trực tiếp phần nhân bên
              trong rồi nướng chín.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi hoàn thành, trứng có kết cấu dẻo mềm, thơm nhẹ và phần
              lòng đỏ vàng ươm bắt mắt. Với những món tối giản như trứng nướng,
              chất lượng nguyên liệu ảnh hưởng khá rõ đến thành phẩm cuối cùng.
              Nhiều người thường ưu tiên chọn trứng tươi, ổn định để món ăn lên
              màu đẹp hơn và giữ được vị béo nhẹ tự nhiên. Nếu thích phần lòng
              đỏ đậm màu và hương vị thanh nhẹ, bạn có thể tham khảo{' '}
              <span className="font-bold">
                Pinky Egg - trứng sạch từ Mebi Farm
              </span>
              .
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container93}
                alt="Trứng nướng Pinky Egg - Hình 1"
                width={576}
                height={383}
                className="rounded-lg"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Nguyên liệu */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng nướng Pinky Egg
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              (Cho 4-5 quả)
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>5 quả trứng gà Pinky Egg</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gia vị:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>1 muỗng cà phê mật ong</li>
              <li>1 muỗng cà phê nước mắm</li>
              <li>1/2 muỗng cà phê hạt nêm</li>
              <li>1/2 muỗng cà phê tiêu</li>
              <li>1/4 muỗng cà phê muối</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ăn kèm:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Rau răm</li>
              <li>Muối tiêu chanh hoặc muối tiêu quất</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Cách làm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng nướng Pinky Egg tại nhà
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Sơ chế trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chọn trứng tươi, rửa sạch rồi để ráo nước. Với các món giữ gần như
              trọn vẹn hương vị nguyên bản như trứng nướng, nhiều người thường
              ưu tiên chọn trứng có độ tươi ổn định để thành phẩm thơm hơn và ít
              bị tanh khi nướng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dùng dao nhọn hoặc cán thìa nhỏ{' '}
              <span className="font-bold">
                đục một lỗ ở phần đầu to của quả trứng
              </span>
              , sau đó nhẹ nhàng đổ phần trứng ra bát.
            </p>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Nêm gia vị và lọc hỗn hợp
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho vào bát trứng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>1 muỗng cà phê mật ong</li>
              <li>1 muỗng cà phê nước mắm</li>
              <li>1/2 muỗng cà phê hạt nêm</li>
              <li>1/2 muỗng cà phê tiêu</li>
              <li>1/4 muỗng cà phê muối</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đánh nhẹ tay cho hỗn hợp hòa quyện rồi{' '}
              <span className="font-bold">lọc qua rây</span>. Bước này giúp phần
              trứng sau khi nướng mịn hơn, hạn chế lợn cợn và có{' '}
              <span className="font-bold">kết cấu mềm dẻo đẹp mắt</span> hơn.
            </p>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Rót trứng lại vào vỏ
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đặt các vỏ trứng lên cốc hoặc chén nhỏ để cố định.</li>
              <li>
                Rót phần hỗn hợp trứng đã lọc ngược trở lại từng quả, khoảng{' '}
                <span className="font-bold">3/4 dung tích</span>.
              </li>
              <li>
                Không nên rót quá đầy để tránh trứng bị trào trong quá trình
                nướng.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu sử dụng trứng có lòng đỏ đậm màu tự nhiên như Pinky Egg, thành
              phẩm sau khi nướng thường sẽ{' '}
              <span className="font-bold">lên màu vàng đẹp và bắt mắt hơn</span>
              .
            </p>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Nướng trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Xếp trứng vào nồi chiên không dầu hoặc lò nướng. Nướng theo 2 giai
              đoạn:
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nướng lần 1:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">90°C trong 45-50 phút</span>
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau đó tăng nhiệt lên:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">100°C trong 15 phút</span>
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nướng ở nhiệt độ thấp trước giúp trứng chín từ từ, giữ được{' '}
              <span className="font-bold">độ mềm mịn</span> và hạn chế nứt vỏ.
              Nhờ vị béo thanh nhẹ và kết cấu ổn định của trứng tươi, phần trứng
              nướng sau khi hoàn thành thường dẻo mềm, thơm nhẹ và không bị khô.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container93}
                alt="Trứng nướng Pinky Egg - Hình 2"
                width={576}
                height={576}
                className="rounded-lg"
                sizes="100vw"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Thành phẩm */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thành phẩm
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng nướng đạt chuẩn thường giữ nguyên được hình dáng vỏ, không
              bị nứt hoặc trào ra ngoài. Khi bóc, phần trứng róc vỏ,{' '}
              <span className="font-bold">
                mềm dẻo nhẹ, thơm và có màu vàng ươm hấp dẫn
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món này ăn kèm rau răm và muối tiêu chanh sẽ ngon hơn, đặc biệt
              phù hợp cho những hôm muốn đổi vị với một món ăn nhẹ nhưng lạ
              miệng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng nướng là món ăn đơn giản nhưng khá thú vị nhờ cách chế biến
              độc đáo và hương vị khác biệt so với các món trứng quen thuộc. Chỉ
              với vài bước đơn giản, bạn đã có thể tạo nên một món ăn vừa thơm
              ngon vừa bắt mắt ngay tại nhà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một món ăn nhỏ nhưng đủ để làm mới thực đơn hằng ngày theo cách
              nhẹ nhàng hơn.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content93
