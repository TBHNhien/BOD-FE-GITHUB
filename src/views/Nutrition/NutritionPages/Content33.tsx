'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content33 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 33)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container33.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng gà bao nhiêu calo? So sánh trứng luộc – trứng chiên – trứng
            hấp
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
                Tháng 1 6, 2026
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
              Trứng gà là thực phẩm quen thuộc trong bữa ăn hằng ngày, đồng thời
              cũng là nguồn cung cấp protein chất lượng cao cho cơ thể. Tuy
              nhiên, với những người đang quan tâm đến cân nặng, câu hỏi được
              tìm kiếm nhiều nhất vẫn là:{' '}
              <span className="font-bold">
                trứng gà bao nhiêu calo và nên ăn thế nào cho hợp lý?
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cùng <span className="font-bold">Pinkky Egg</span> tìm hiểu lượng
              calo của trứng gà theo từng cách chế biến và cách sử dụng trứng
              sao cho vẫn đủ chất mà không lo tăng cân.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng gà bao nhiêu calo?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trung bình,{' '}
              <span className="font-bold">
                1 quả trứng gà cỡ vừa (khoảng 55–60 g)
              </span>{' '}
              cung cấp khoảng <span className="font-bold">65–75 kcal</span>.
              Phần lớn năng lượng tập trung ở lòng đỏ, nơi chứa chất béo tốt
              cùng nhiều vitamin và khoáng chất quan trọng như vitamin A, D, E,
              B12 và choline.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ mật độ dinh dưỡng cao nhưng lượng calo vừa phải, trứng gà được
              xem là thực phẩm phù hợp với nhiều chế độ ăn khác nhau, từ ăn uống
              hằng ngày đến kiểm soát cân nặng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. So sánh lượng calo theo từng cách chế biến trứng
            </h2>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container33}
                alt="Lượng calo theo từng cách chế biến - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cách chế biến ảnh hưởng trực tiếp đến lượng calo của trứng, đặc
              biệt là việc có sử dụng dầu mỡ hay không:
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng luộc
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lượng calo: khoảng{' '}
                <span className="font-bold">65–70 kcal/quả.</span>
              </li>
              <li>KKhông phát sinh thêm năng lượng.</li>
              <li>Giữ được hầu hết giá trị dinh dưỡng tự nhiên.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng luộc là lựa chọn{' '}
              <span className="*:font-bold">
                đơn giản, ít calo và dễ áp dụng nhất
              </span>{' '}
              trong chế độ ăn lành mạnh.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng hấp (70–75 kcal/quả)
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lượng calo: khoảng{' '}
                <span className="font-bold">70–75 kcal/quả.</span>
              </li>
              <li>Không sử dụng dầu mỡ.</li>
              <li>Kết cấu mềm, dễ ăn và dễ tiêu hóa.</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng hấp (hay trứng chưng) là phương pháp chế biến nhẹ nhàng, phù
              hợp cho cả trẻ em, người lớn tuổi và người đang ăn kiêng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng chiên
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lượng calo: khoảng{' '}
                <span className="font-bold">90–120 kcal/quả</span>, tùy lượng
                dầu sử dụng
              </li>
              <li>
                Giá trị dinh dưỡng vẫn cao nhưng năng lượng tăng lên đáng kể
              </li>
              <li>
                Nên kiểm soát lượng dầu để tránh làm tăng tổng calo nạp vào.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chiên vẫn có thể xuất hiện trong bữa ăn, tuy nhiên nên kiểm
              soát lượng dầu để tránh làm tăng tổng calo nạp vào cơ thể.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Ăn trứng thế nào để không tăng cân?
            </h2>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container33}
                alt="Chế độ ăn kiêng đủ chất với trứng - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà hoàn toàn có thể được sử dụng thường xuyên nếu ăn đúng
              cách và đúng lượng. Với{' '}
              <span className="font-bold">
                rứng gà Pinkky Egg – nguồn trứng tươi sạch, chất lượng ổn định
              </span>
              , bạn có thể yên tâm đưa trứng vào thực đơn hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số gợi ý giúp ăn trứng hợp lý:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Ưu tiên phương pháp{' '}
                <span className="font-bold">luộc hoặc hấp</span> để giảm calo.
              </li>
              <li>
                Kết hợp cùng{' '}
                <span className="font-bold">
                  rau xanh, salad hoặc ngũ cốc nguyên cám
                </span>{' '}
                để tăng chất xơ.
              </li>
              <li>
                Ăn vào <span className="font-bold">buổi sáng hoặc trưa</span> để
                tạo cảm giác no lâu, giảm ăn vặt.
              </li>
              <li>
                Duy trì khoảng{' '}
                <span className="font-bold">1–2 quả mỗi ngày</span> cho người
                trưởng thành khỏe mạnh.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Trứng gà Pinkky Egg – Lựa chọn cho lối sống lành mạnh
            </h2>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container33}
                alt="Trứng gà Pinkky Egg tươi sạch - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Pinkky Egg </span>được kiểm soát chặt
              chẽ từ nguồn nuôi đến khâu phân phối, mang đến những quả trứng
              tươi sạch, dễ chế biến và phù hợp với nhiều nhu cầu dinh dưỡng
              khác nhau.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dù là luộc, hấp hay chế biến thành các món ăn quen thuộc, trứng gà
              Pinkky Egg vẫn giữ được hương vị tự nhiên và giá trị dinh dưỡng,
              góp phần xây dựng thói quen ăn uống cân bằng cho cả gia đình.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà không phải là thực phẩm nhiều calo như nhiều người vẫn
              nghĩ. Khi lựa chọn cách chế biến phù hợp và sử dụng trứng chất
              lượng từ <span className="font-bold">MebiFarm</span>, bạn hoàn
              toàn có thể kiểm soát tốt cân nặng và sức khỏe của mình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content33
