'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content2 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 2);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog23Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình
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
              Mắm chưng thịt trứng là món ăn quen thuộc trong nhiều gia đình
              Việt nhờ hương vị đậm đà, cách làm không quá cầu kỳ và rất bắt
              cơm. Sự kết hợp giữa thịt băm, trứng gà, mắm và gia vị tạo nên món
              ăn mềm thơm, béo nhẹ, ăn cùng cơm nóng rất hợp.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ hấp dẫn bởi mùi vị đặc trưng, mắm chưng thịt trứng còn
              là món ăn phù hợp cho những bữa cơm hằng ngày khi bạn muốn đổi vị
              mà vẫn giữ được cảm giác gần gũi, quen thuộc. Chỉ với vài nguyên
              liệu cơ bản, bạn đã có thể làm ra một chén mắm chưng thơm ngon
              ngay tại nhà.
            </p>
          </div>

          <Image
            src={appImages.blog23Banner}
            alt="Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình - Hình 1"
            priority
            height={324}
            width={576}
            className="rounded-[8px]"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm mắm chưng thịt trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm mắm chưng thịt trứng cho 2-3 người ăn, bạn có thể chuẩn bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>200g thịt heo xay</li>
              <li>2-3 quả trứng gà</li>
              <li>2-3 muỗng canh mắm cá linh hoặc mắm cá sặc đã lọc</li>
              <li>Hành tím băm</li>
              <li>Tiêu xay</li>
              <li>Đường</li>
              <li>Hành lá</li>
              <li>Ớt cắt lát để trang trí nếu thích</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với món này, nhiều người thường chọn trứng tươi để phần mắm chưng
              mềm hơn, mặt trứng lên màu đẹp hơn và vị cũng béo thơm hơn. Nếu
              muốn món ăn nhìn bắt mắt hơn, bạn có thể dùng{' '}
              <span className="font-bold">Pinky Egg</span>.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm mắm chưng thịt trứng đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thịt xay cho vào tô. Nếu dùng mắm cá nguyên con hoặc còn xác, bạn
              nên lọc lấy phần mắm mịn để món ăn mềm và dễ ăn hơn. Hành tím bóc
              vỏ rồi băm nhỏ. Hành lá rửa sạch, cắt nhỏ.
            </p>
            <Image
              src={appImages.blog23Container2}
              alt="Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình - Hình 2"
              height={324}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Trộn hỗn hợp mắm chưng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho thịt xay, mắm, hành tím, tiêu, một ít đường và trứng vào tô
              rồi trộn đều. Có thể chừa lại một lòng đỏ để đặt lên mặt chén mắm
              chưng giúp món ăn đẹp hơn sau khi hấp.
              <br /> Nếu thích hỗn hợp mềm mịn hơn, bạn có thể đánh trứng nhẹ
              trước rồi mới trộn vào thịt.
            </p>
            <Image
              src={appImages.blog23Container3}
              alt="Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình - Hình 3"
              height={324}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Cho vào chén và trang trí
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đổ hỗn hợp vào chén hoặc tô nhỏ chịu nhiệt. Dàn mặt cho đều rồi
              đặt lòng đỏ trứng lên trên. Có thể thêm vài lát ớt và một ít hành
              lá để món ăn trông hấp dẫn hơn.
            </p>
            <Image
              src={appImages.blog23Container1}
              alt="Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình - Hình 4"
              height={324}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Hấp mắm chưng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho chén mắm chưng vào nồi hấp khoảng 20-30 phút tùy độ dày của
              hỗn hợp. Hấp đến khi mắm chưng chín đều, mặt săn lại và dậy mùi
              thơm là được.
            </p>
            <Image
              src={appImages.blog23Container4}
              alt="Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình - Hình 5"
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Hoàn thành món ăn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lấy mắm chưng ra, để nguội bớt rồi dùng với cơm nóng. Món này ăn
              kèm dưa leo, rau sống hoặc cà chua cũng rất hợp.
            </p>
            <Image
              src={appImages.blog23Container5}
              alt="Mắm chưng thịt trứng – Món ăn đậm đà, mềm thơm cho bữa cơm gia đình - Hình 6"
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để mắm chưng thịt trứng ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Lọc mắm kỹ sẽ giúp món ăn mịn và dễ ăn hơn.</li>
              <li>Không nên cho quá nhiều mắm để tránh món ăn bị mặn gắt.</li>
              <li>Hấp lửa vừa để mắm chưng chín đều và không bị rỗ mặt.</li>
              <li>
                Có thể chừa lòng đỏ trứng để trang trí, giúp món ăn đẹp mắt hơn.
              </li>
              <li>
                Dùng trứng tươi sẽ giúp phần mặt mắm chưng vàng đẹp và thơm hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mắm chưng thịt trứng là món ăn dân dã nhưng rất cuốn cơm nhờ vị
              đậm đà, mềm thơm và dễ ăn. Chỉ với vài nguyên liệu quen thuộc, bạn
              đã có thể chuẩn bị một món ngon cho bữa cơm gia đình.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món ăn thêm tròn vị và đẹp mắt hơn, bạn có thể chọn trứng
              tươi như Pinky Egg để phần mắm chưng mềm hơn và có màu hấp dẫn
              hơn.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content2
