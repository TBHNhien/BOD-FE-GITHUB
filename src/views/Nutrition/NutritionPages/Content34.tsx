'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content34 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 34)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container34.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Lòng đỏ trứng luộc viền xanh: Hiểu đúng để dùng trứng gà Pinky Egg
            an toàn và trọn dưỡng chất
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
                Tháng 1 5, 2026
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
              Trứng gà là thực phẩm quen thuộc nhờ giàu dinh dưỡng và dễ chế
              biến. Tuy nhiên, khi luộc trứng, nhiều người nhận thấy lòng đỏ đôi
              khi xuất hiện một viền màu xanh xám bao quanh. Với trứng gà{' '}
              <span className="font-bold">Pinky Egg</span>, hiện tượng này cần
              được hiểu đúng để tránh những lo lắng không cần thiết.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Viền xanh trên lòng đỏ trứng luộc là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Viền xanh xám xuất hiện quanh lòng đỏ là kết quả của một{' '}
              <span className="font-bold">phản ứng hóa học tự nhiên</span>,
              thường xảy ra khi trứng bị luộc quá lâu hoặc ở nhiệt độ quá cao.
              Khi đó, khí hydro sulfide từ lòng trắng kết hợp với sắt trong lòng
              đỏ tạo thành sắt sulfide – hợp chất có màu xanh xám.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều quan trọng là{' '}
              <span className="font-bold">sắt sulfide không phải chất độc</span>{' '}
              và hoàn toàn không gây hại cho sức khỏe. Hiện tượng này không liên
              quan đến trứng kém chất lượng hay trứng cũ.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container34}
                alt="Hiện tượng viền xanh trên lòng đỏ trứng - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà luộc viền xanh có ăn được không?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Câu trả lời là{' '}
              <span className="font-bold">có thể ăn an toàn</span> nếu trứng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Còn tươi</li>
              <li>Không có mùi lạ</li>
              <li>Được bảo quản đúng cách trước khi chế biến</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Viền xanh chỉ ảnh hưởng đến{' '}
              <span className="font-bold">
                tính thẩm mỹ và độ mềm mịn của lòng đỏ
              </span>
              , khiến trứng có thể khô và bở hơn so với trứng luộc đúng chuẩn.
              Giá trị dinh dưỡng cốt lõi của trứng gà Pinky Egg như
              <span className="font-bold">
                {' '}
                protein chất lượng cao, chất béo lành mạnh và các khoáng chất
                thiết yếu (sắt, kẽm, phospho)
              </span>{' '}
              vẫn được giữ lại gần như đầy đủ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, việc luộc quá kỹ có thể làm giảm nhẹ một số vitamin
              nhạy cảm với nhiệt, đặc biệt là vitamin nhóm B.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao nên luộc trứng gà đúng cách?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà Pinky Egg được tuyển chọn và kiểm soát chất lượng từ khâu
              chăn nuôi đến thu hoạch, vì vậy cách chế biến đúng sẽ giúp phát
              huy tối đa:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Màu lòng đỏ vàng hồng tự nhiên</li>
              <li>Kết cấu mềm mịn</li>
              <li>Hương vị béo nhẹ đặc trưng</li>
              <li>Giá trị dinh dưỡng vốn có</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Luộc trứng quá lâu không làm trứng độc, nhưng không phải là cách
              tối ưu để thưởng thức trứng chất lượng cao như Pinky Egg.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách luộc trứng gà để lòng đỏ đẹp, không viền xanh
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để có quả trứng <span className="font-bold">Pinky Egg</span> luộc
              đạt độ chín lý tưởng:
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho trứng vào nồi nước lạnh, ngập trứng khoảng 2–3 cm
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đun đến khi nước sôi nhẹ, sau đó hạ lửa
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">Luộc:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">6–7 phút:</span> Trứng lòng đào béo
                ngậy.
              </li>
              <li>
                <span className="font-bold">8–9 phút:</span> Trứng chín vừa,
                lòng đỏ dẻo.
              </li>
              <li>
                <span className="font-bold">10 phút:</span> Trứng chín kỹ (không
                nên luộc lâu hơn).
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Vớt trứng và ngâm ngay vào nước lạnh hoặc nước đá để dừng quá
              trình chín
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container34}
                alt="Trứng luộc lòng đào Pinky Egg đạt chuẩn - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Cách này giúp lòng đỏ{' '}
              <span className="font-bold">vàng mịn, không viền xanh</span>, giữ
              được độ ẩm và vị ngon tự nhiên của trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Khi nào không nên sử dụng trứng luộc?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dù viền xanh không đáng lo, bạn{' '}
              <span className="font-bold">không nên sử dụng trứng</span> trong
              các trường hợp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng có mùi lạ, mùi sulfur nồng bất thường</li>
              <li>Lòng trắng nhớt, lòng đỏ đổi màu sẫm loang lổ</li>
              <li>
                Trứng đã luộc nhưng để ở nhiệt độ phòng quá lâu trong điều kiện
                nóng ẩm
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những dấu hiệu này liên quan đến an toàn thực phẩm,{' '}
              <span className="font-bold">khác hoàn toàn</span> với hiện tượng
              viền xanh do luộc quá chín.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ xuất hiện viền xanh không phải dấu hiệu nguy hiểm mà chỉ
              do luộc quá kỹ. Với <span className="font-bold">Pinky Egg</span>,
              việc hiểu đúng giúp bạn yên tâm thưởng thức nguồn dinh dưỡng sạch,
              đồng thời khuyến khích chế biến đúng cách để giữ trọn vị ngon.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content34
