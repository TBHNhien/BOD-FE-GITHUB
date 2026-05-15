'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content8 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 8);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.image1Blog29.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Lá mơ chiên trứng Pinky Egg – món ăn đơn giản, tốt cho xương khớp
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
              Lá mơ chiên trứng là món ăn quen thuộc trong bữa cơm gia đình.
              Không chỉ dễ làm, món này còn được nhiều người lựa chọn vì tốt cho
              tiêu hóa và hỗ trợ giảm đau nhức xương khớp.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lá mơ có tính ấm, giúp giảm đầy bụng, đồng thời hỗ trợ giảm đau
              khi trời lạnh. Khi kết hợp với trứng gà – thực phẩm giàu dinh
              dưỡng, tốt cho xương – món ăn này trở thành lựa chọn phù hợp cho
              người lớn tuổi hoặc người hay bị đau khớp khi thay đổi thời tiết.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, đây chỉ là món ăn hỗ trợ, không phải thuốc, nên dùng
              đều đặn trong bữa ăn hàng ngày sẽ tốt hơn.
            </p>
          </div>

          <Image
            src={appImages.image1Blog29}
            alt="Lá mơ chiên trứng Pinky Egg – món ăn đơn giản, tốt cho xương khớp - Hình 1"
            priority
            height={324}
            width={576}
            className="rounded-lg"
          />

          {/* <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bột chiên trứng là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bột chiên trứng được chế biến từ những khối bột đã hấp chín, cắt
              miếng vừa ăn rồi áp chảo nóng cho đến khi vàng đều các mặt. Khi
              lớp vỏ bột bắt đầu giòn cạnh, trứng gà sẽ được thêm vào, bao bọc
              lấy từng miếng bột để tạo nên sự hòa quyện béo thơm, hấp dẫn khó
              cưỡng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn này thường được dùng kèm với đu đủ bào sợi giòn sần sật,
              hành lá xanh mướt cùng nước tương pha chua ngọt hoặc tương ớt đậm
              đà. Đây là lựa chọn lý tưởng cho một món ăn chơi thú vị, nhưng
              cũng đủ năng lượng cho một bữa xế hay bữa tối nhẹ nhàng.
            </p>
          </div> */}

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm lá mơ chiên trứng
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>2–3 quả trứng gà</li>
              <li>1 nắm lá mơ</li>
              <li>Hành tím</li>
              <li>Hành lá, ngò (nếu thích)</li>
              <li>Gia vị: muối, tiêu, nước mắm</li>
              <li>Dầu ăn</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món ăn ngon và béo hơn, nên chọn trứng tươi, chất lượng.
              Các loại trứng sạch như Pinky Egg của Mebi Farm thường có lòng đỏ
              đậm, ít tanh, khi chiên sẽ thơm và dễ ăn hơn .
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm lá mơ chiên trứng
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế
            </h3>
            <div className="flex flex-col">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Lá mơ rửa sạch, để ráo nước rồi thái nhỏ.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Hành tím bóc vỏ, băm nhuyễn.
              </p>
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Đánh trứng
            </h3>
            <div className="flex flex-col">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Đập trứng vào tô, cho một ít muối, tiêu.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Đánh nhẹ tay cho trứng tan đều, không cần đánh quá mạnh.
              </p>
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Trộn nguyên liệu
            </h3>
            <div className="flex flex-col">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Cho lá mơ và hành tím vào trứng.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Nếu thích có thể thêm hành lá, ngò để tăng mùi thơm.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Trộn đều hỗn hợp.
              </p>
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Chiên trứng
            </h3>
            <div className="flex flex-col">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Bắc chảo lên bếp, cho dầu vào đun nóng.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Đổ hỗn hợp trứng vào chảo, dàn đều.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Chiên lửa vừa, không nên để lửa quá lớn.
              </p>
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi mặt dưới vàng thì lật lại, chiên thêm khoảng 1–2 phút cho chín
              đều.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Hoàn thành
            </h3>
            <div className="flex flex-col">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Gắp ra đĩa, có thể cắt miếng vừa ăn.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Ăn khi còn nóng sẽ ngon hơn.
              </p>
            </div>

            <Image
              src={appImages.image2Blog29}
              alt="Lá mơ chiên trứng Pinky Egg – món ăn đơn giản, tốt cho xương khớp - Hình 2"
              priority
              height={324}
              width={576}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo nhỏ để món ăn ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Không cho quá nhiều lá mơ để tránh bị đắng</li>
              <li>Chiên lửa vừa để trứng không bị khô</li>
              <li>Dùng trứng tươi sẽ giúp món ăn thơm và không tanh</li>
              <li>Có thể thêm chút nước mắm vào trứng để đậm vị hơn</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lá mơ chiên trứng là món ăn dễ làm, nguyên liệu đơn giản nhưng lại
              rất dễ ăn và tốt cho sức khỏe. Chỉ cần vài bước cơ bản là đã có
              ngay một món ăn ngon cho bữa cơm gia đình, đặc biệt phù hợp với
              người hay đau nhức xương khớp hoặc cần món ăn nhẹ, dễ tiêu.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content8
