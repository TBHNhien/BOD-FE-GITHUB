'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content11 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 11)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog32Container1.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khổ qua xào trứng là món ăn dân dã quen thuộc trong bữa cơm gia
              đình Việt. Vị đăng đắng nhẹ của khổ qua kết hợp với độ béo mềm của
              trứng tạo nên hương vị hài hòa, thanh mát và rất đưa cơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, nhiều người vẫn e ngại vì khổ qua dễ bị đắng hoặc xào
              không khéo sẽ bị mềm nhũn, mất ngon. Chỉ cần một vài mẹo nhỏ và
              nguyên liệu tươi như trứng gà Pinky Egg, bạn hoàn toàn có thể làm
              ra món{' '}
              <span className="font-bold">
                khổ qua xào trứng thơm ngon, không đắng, ai cũng ăn được
              </span>
              .
            </p>
          </div>
          <div className=" flex w-full justify-center">
            <Image
              src={appImages.blog32Container1}
              alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 1"
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao khổ qua xào trứng dễ bị đắng?
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Không sơ chế kỹ khổ qua</li>
              <li>Giữ lại phần ruột trắng bên trong</li>
              <li>Xào quá lâu khiến vị đắng đậm hơn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhưng nếu biết cách xử lý, khổ qua sẽ chỉ còn vị{' '}
              <span className="font-bold">đắng nhẹ dễ chịu</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao nên dùng trứng Pinky Egg?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Không tanh:</span>
              <br />
              Giúp món xào thơm hơn, đặc biệt khi kết hợp với rau củ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Lòng đỏ béo nhẹ:</span>
              <br />
              Tạo độ mềm và cân bằng vị đắng của khổ qua.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Kết cấu đẹp:</span>
              <br />
              Trứng bông nhẹ, không bị khô khi xào.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Chuẩn bị nguyên liệu (Cho 2–3 phần)
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món bột chiên trứng tại nhà, bạn có thể chuẩn bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Khổ qua (mướp đắng): 2 quả</li>
              <li>Trứng gà Pinky Egg: 3 quả</li>
              <li>Tỏi: 2–3 tép</li>
              <li>Dầu ăn: 1 muỗng canh</li>
              <li>Muối: ½ muỗng cà phê</li>
              <li>Nước mắm: 1 muỗng cà phê</li>
              <li>Tiêu: ½ muỗng cà phê</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog32Container2}
                alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 2"
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm khổ qua xào trứng ngon, không đắng
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế khổ qua
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khổ qua rửa sạch, bổ đôi, bỏ hết phần ruột trắng bên trong. Thái
              lát mỏng vừa ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mẹo giảm đắng:
              <br />
              Ngâm khổ qua với nước muối loãng 10–15 phút, sau đó rửa lại.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog32Container3}
                alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 3"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Đánh trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập trứng vào tô, thêm chút muối và tiêu, khuấy nhẹ tay cho hòa
              quyện.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần đánh quá mạnh để giữ trứng mềm khi xào.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog32Container4}
                alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 4"
                height={383}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Xào khổ qua
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phi thơm tỏi với dầu ăn. Cho khổ qua vào xào nhanh trên lửa lớn
              khoảng 2–3 phút.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không xào quá lâu để khổ qua giữ được độ giòn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog32Container5}
                alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 5"
                height={383}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Cho trứng vào
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Giảm lửa vừa, đổ trứng vào chảo.
              <br />
              Đảo nhẹ tay đến khi trứng vừa chín tới, bám đều khổ qua.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Nêm nếm và hoàn thành
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thêm nước mắm, tiêu, đảo nhẹ lần cuối rồi tắt bếp.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng nên mềm, không bị khô – khổ qua còn độ giòn nhẹ là ngon
              nhất.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog32Container6}
                alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 6"
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo giúp món ăn ngon hơn
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Cắt khổ qua mỏng để dễ ăn hơn</li>
              <li>Không xào quá lâu để tránh bị đắng và mềm</li>
              <li>Cho trứng vào sau cùng để giữ độ béo</li>
              <li>Có thể thêm chút đường nếu muốn vị dịu hơn</li>
            </ul>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog32Container7}
              alt="Khổ qua xào trứng – Món quen thuộc thanh mát, không đắng, dễ ăn - Hình 7"
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Giá trị dinh dưỡng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khổ qua xào trứng không chỉ ngon mà còn tốt cho sức khỏe:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Giúp thanh nhiệt, giải độc</li>
              <li>Hỗ trợ tiêu hóa</li>
              <li>Bổ sung protein từ trứng</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phù hợp cho bữa cơm gia đình nhẹ nhàng, cân bằng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một món ăn đơn giản nhưng nếu làm đúng cách sẽ trở nên rất cuốn.
              Với khổ qua tươi và trứng gà Pinky Egg, bạn có thể dễ dàng chuẩn
              bị món khổ qua xào trứng không đắng, mềm béo, thanh mát cho cả
              nhà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu lại công thức và thử ngay để &quot;đổi gió&quot; cho bữa cơm
              quen thuộc mỗi ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content11
