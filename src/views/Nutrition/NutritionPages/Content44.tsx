'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content44 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 44)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container44.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng ngâm tương cùng với Pinky Egg - 4 bước siêu dễ, thấm vị chuẩn
            Hàn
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
                Tháng 12 17, 2025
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
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng ngâm tương Pinky Egg chính là gợi ý tuyệt vời nếu bạn đang
              muốn &quot;đổi gió&quot; cho bữa cơm gia đình bằng một món ăn vừa
              giản dị lại có sức hút khó cưỡng. Điểm nhấn nằm ở những quả trứng
              luộc lòng đào dẻo quánh, tan chảy trong miệng, được ngâm thấm đẫm
              gia vị trong nước tương mặn ngọt cân bằng. Vào những ngày bận rộn,
              chỉ cần một quả trứng ngâm tương đậm đà ăn kèm bát cơm nóng hổi là
              đã đủ để gắn kết các thành viên bên mâm cơm ấm cúng.
            </p>
          </div>

          {/* Vì sao dùng Pinky Egg */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Vì sao trứng ngâm tương ngon hơn khi dùng Pinky Egg?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không phải trứng nào làm lòng đào cũng ra đẹp và ổn định. Với
              Pinky Egg, món trứng ngâm tương thường &quot;ăn điểm&quot; nhờ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lòng đỏ dẻo – béo – mềm mượt, lên màu đẹp và giữ kết cấu tốt khi
                luộc lòng đào.
              </li>
              <li>
                Vỏ trứng chắc tự nhiên, hạn chế nứt trong quá trình luộc và bóc
                vỏ.
              </li>
              <li>Trứng tươi, không có mùi tanh, tốt cho sức khỏe.</li>
            </ul>
          </div>

          {/* Nguyên liệu */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Nguyên liệu
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>10 trứng gà Pinky Egg</li>
              <li>Nước tương (xì dầu): 200 ml</li>
              <li>Nước lọc: 250 ml</li>
              <li>Hành tây: 1/2 củ</li>
              <li>Tỏi: 1 củ</li>
              <li>Hành tím: 3 củ</li>
              <li>Hành lá: 5 nhánh</li>
              <li>Ớt tươi: ~10 quả (gia giảm theo khẩu vị)</li>
              <li>Mè rang: 10 g</li>
              <li>Gia vị: đường, muối, rượu trắng, giấm ăn</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container44}
                alt="Trứng ngâm tương Pinky Egg - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
          </div>

          {/* Cách làm */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng ngâm tương Pinky Egg
            </h2>

            {/* Bước 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 1: Luộc trứng lòng đào
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bắc nồi nước, cho 1 thìa canh giấm và 1 thìa cà phê muối để trứng
              dễ bóc vỏ hơn. Khi nước sôi, hạ lửa nhỏ, thả trứng vào luộc khoảng
              6–7 phút để đạt mức lòng đào dẻo. Vớt trứng ra cho ngay vào tô
              nước đá, chờ nguội rồi bóc vỏ và để ráo.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container44}
                alt="Trứng ngâm tương Pinky Egg - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 2: Nấu nước tương ngâm
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho vào nồi: 250 ml nước lọc, 200 ml nước tương, 2 thìa canh đường
              và 1 thìa canh rượu trắng. Đun sôi nhẹ, khuấy đến khi đường tan
              hoàn toàn. Nếm lại cho vừa miệng rồi tắt bếp.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container44}
                alt="Trứng ngâm tương Pinky Egg - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 3: Trộn topping hành, tỏi, ớt
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chờ phần nước tương nguội hẳn, sau đó cho hành tây, hành lá, tỏi,
              hành tím, ớt tươi và mè rang vào. Trộn đều để nước sốt dậy mùi
              thơm đúng kiểu trứng ngâm tương Hàn Quốc.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container44}
                alt="Trứng ngâm tương Pinky Egg - Hình 4"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Bước 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Bước 4: Ngâm trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Xếp trứng vào hũ hoặc hộp sạch có nắp. Đổ hỗn hợp nước tương vào
              ngập trứng. Đậy kín và ngâm khoảng 6 tiếng — ngon nhất thường rơi
              vào 6–8 tiếng để trứng thấm vị mà không quá mặn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri5Container44}
                alt="Trứng ngâm tương Pinky Egg - Hình 5"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Hoàn thiện */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Hoàn thiện và thưởng thức
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng ngâm tương Pinky Egg ngon nhất khi dùng với cơm trắng nóng,
              mì hoặc bánh mì. Ăn kèm đồ chua, rau luộc hoặc rong biển để bớt
              ngán và cân vị.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri6Container44}
                alt="Trứng ngâm tương Pinky Egg - Hình 6"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cắt đôi quả trứng, bạn sẽ thấy phần lòng đỏ dẻo sệt hòa cùng nước
              tương mặn ngọt, thơm hành tỏi và mè rang — cực kỳ bắt cơm.
            </p>

            {/* Mẹo nhỏ */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo nhỏ lưu ý để món ngon hơn
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chỉ ngâm khi nước tương đã nguội hẳn để lòng đỏ giữ độ dẻo đẹp.
              </li>
              <li>
                Trứng phải ngập hoàn toàn để thấm đều (nếu trứng nổi, chèn nhẹ
                bằng vật sạch).
              </li>
              <li>
                Nếu bạn thích vị thanh hơn: giảm ớt, giảm chút đường hoặc ngâm ở
                mốc 6 giờ thay vì để qua đêm.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy thử{' '}
              <span className="font-bold">Trứng Ngâm Tương Pinky Egg</span> để
              cảm nhận vị ngon mặn ngọt hài hòa, thơm hành tỏi và lòng đỏ dẻo
              béo chuẩn &quot;ăn là mê&quot; — vừa ngon miệng, vừa yên tâm cho
              bữa ăn gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content44
