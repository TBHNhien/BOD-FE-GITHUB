'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content49 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 49)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container49.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng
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
                Tháng 12 06, 2025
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
              Nếu bạn đang muốn đổi vị cho bữa cơm gia đình, trứng lòng đào bọc
              thịt chiên xù là món vừa đẹp mắt, vừa ngon khó cưỡng. Khi sử dụng
              trứng gà Pinky Egg, món ăn càng trở nên trọn vẹn hơn nhờ độ tươi
              cao, lòng đỏ đậm màu và vị béo tự nhiên đặc trưng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg không chỉ giúp trứng lòng đào đạt độ sệt chuẩn mà còn
              mang lại cảm giác an tâm về chất lượng, vệ sinh và giá trị dinh
              dưỡng. Chỉ cần vài nguyên liệu đơn giản và chút khéo léo, bạn đã
              có ngay một món ăn hấp dẫn từ cái nhìn đầu tiên.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao món này ngon hơn khi dùng Pinky Egg?
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Lòng đỏ dẻo, béo, mềm mượt, giữ hình dáng đẹp khi làm lòng đào.</li>
              <li>Vỏ trứng chắc tự nhiên, hạn chế nứt khi luộc.</li>
              <li>Không tanh, tươi sạch nhờ quy trình chăn nuôi khép kín tại Mebi Farm.</li>
              <li>Hương vị thanh, làm nổi bật phần thịt và lớp chiên xù bên ngoài.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg không chỉ là trứng sạch, mà còn là nguồn cảm hứng để bạn
              sáng tạo món ngon mỗi ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>6 trứng gà Pinky Egg</li>
              <li>300g thịt heo băm</li>
              <li>100g bột chiên xù</li>
              <li>50g bột mì</li>
              <li>Gia vị: muối, bột canh, tiêu</li>
              <li>1 trứng Pinky Egg đánh tan để làm lớp áo</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng lòng đào bọc thịt chiên xù
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              1. Luộc trứng Pinky Egg lòng đào
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Luộc 4 trứng theo độ chín bạn thích:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>4 phút: lòng đào chảy.</li>
              <li>6 phút: lòng đào mềm dẻo.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngâm trứng trong nước lạnh 10 phút để dễ dàng tách vỏ.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 2"
                priority
                width={576}
                height={380}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              2. Trộn phần nhân thịt
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trộn thịt xay với muối, bột canh và tiêu. Đậy màng bọc thực phẩm
              rồi để vào tủ lạnh 15 phút cho thịt ngấm gia vị.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 3"
                priority
                width={576}
                height={380}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              3. Bọc trứng
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lấy một phần thịt vừa đủ, đặt lên tay và ấn nhẹ cho dẹt. Đặt
                quả trứng lòng đào vào chính giữa rồi từ từ ôm thịt lại, miết
                đều để viên trứng được bọc kín và tròn đẹp.
              </li>
              <li>Lăn lần lượt qua bột mì, trứng đánh tan rồi bột chiên xù.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri4Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 4"
                priority
                width={576}
                height={380}
              />
            </div>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri5Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 5"
                priority
                width={576}
                height={380}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              4. Chiên giòn
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Có 2 cách chiên cho món thịt bọc trứng lòng đào này:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chiên ngập dầu: làm nóng dầu rồi nhẹ nhàng thả viên trứng bọc
                thịt vào chiên. Chiên lửa nhỏ đến khi lớp ngoài chuyển sang màu
                vàng rụm đẹp mắt, sau đó vớt ra để ráo dầu.
              </li>
              <li>
                Nồi chiên không dầu: làm nóng nồi trước, xếp trứng vào và xịt
                qua một lớp dầu ăn. Chiên ở 200°C trong khoảng 10 phút, sau đó
                làm tương tự với mặt tiếp theo để món ăn giòn nhẹ mà không bị
                ngấy.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri6Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 6"
                priority
                width={576}
                height={380}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Hoàn thiện và thưởng thức
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cắt đôi ra sẽ thấy lòng đỏ Pinky Egg óng ánh, hòa quyện với thịt
              thơm ngọt và lớp ngoài giòn rụm, tạo nên cảm giác hấp dẫn từ trong
              ra ngoài.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món này có thể thưởng thức cùng salad, tương ớt hoặc sốt
              mayonnaise đều ngon.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri7Container49}
                alt="Trứng Lòng Đào Bọc Thịt Chiên Xù Từ Pinky Egg Với 4 Bước Siêu Dễ Dàng - Hình 7"
                priority
                width={576}
                height={380}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy thử món trứng lòng đào bọc thịt chiên xù từ Pinky Egg để cảm
              nhận sự khác biệt, vừa ngon vừa an tâm cho cả gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content49