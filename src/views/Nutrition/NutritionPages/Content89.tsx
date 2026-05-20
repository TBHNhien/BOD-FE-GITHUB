'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content89 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 89)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container89.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Bánh tart trứng - Vỏ giòn thơm, nhân mềm mịn béo ngậy dễ làm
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
                Tháng 05 14, 2025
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
              Bánh tart trứng là món bánh được nhiều người yêu thích nhờ lớp vỏ
              giòn nhẹ kết hợp với phần nhân trứng sữa mềm mịn, béo thơm và ngọt
              dịu. Món bánh này có hình thức nhỏ xinh, dễ ăn, rất hợp để dùng
              làm món tráng miệng, bữa xế hoặc ăn kèm trà, cà phê.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu chọn cách làm đơn giản tại nhà, bạn không cần chuẩn bị quá
              nhiều kỹ thuật phức tạp. Chỉ cần có vỏ tart, trứng, sữa và một vài
              nguyên liệu cơ bản là đã có thể làm ra những chiếc bánh tart trứng
              thơm ngon, đẹp mắt.
            </p>
          </div>
          <div className="flex w-full justify-center overflow-hidden rounded-lg">
            <Image
              src={appImages.nutri1Container89}
              alt="Bánh tart trứng - Vỏ giòn thơm, nhân mềm mịn béo ngậy dễ làm - Hình 1"
              width={400}
              height={324}
              priority
              className="rounded-lg"
              sizes="400px"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm bánh tart trứng
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm khoảng 8-10 bánh tart trứng cỡ nhỏ, bạn có thể chuẩn bị:
            </p>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>2 quả trứng gà nguyên</li>
              <li>1 lòng đỏ trứng</li>
              <li>200ml sữa tươi không đường</li>
              <li>100ml whipping cream</li>
              <li>60-70g đường</li>
              <li>1/2 muỗng cà phê vani</li>
              <li>8-10 vỏ tart nhỏ làm sẵn</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với món bánh này, phần nhân quyết định khá nhiều đến màu sắc và độ
              thơm béo nên nhiều người thường chọn trứng tươi, chất lượng ổn
              định. Những loại trứng có lòng đỏ đậm màu tự nhiên, lòng trắng
              sánh và vị béo thanh như Pinky Egg sẽ giúp phần nhân nhìn hấp dẫn
              hơn sau khi nướng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm bánh tart trứng đơn giản tại nhà
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Chuẩn bị vỏ bánh
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng vỏ tart làm sẵn, bạn chỉ cần xếp vỏ bánh vào khay nướng.
              Nên đặt sẵn khay trước khi pha nhân để khi rót xong có thể đem
              nướng ngay, tránh phải di chuyển nhiều làm nhân bị sóng hoặc tràn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu vỏ tart đang để đông, nên lấy ra trước vài phút cho bớt cứng,
              nhưng không để mềm quá.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Đun hỗn hợp sữa
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho sữa tươi, whipping cream và đường vào nồi. Đun trên lửa nhỏ,
              khuấy nhẹ cho đường tan hoàn toàn. Chỉ cần đun đến khi hỗn hợp ấm
              nóng, có hơi bốc lên nhẹ là được, không để sôi mạnh vì sẽ làm hỗn
              hợp dễ tách béo và khi trộn với trứng sẽ khó mịn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau đó tắt bếp, để nguội bớt khoảng vài phút rồi mới trộn với
              trứng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Đánh trứng đúng cách
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập 2 quả trứng và 1 lòng đỏ vào tô. Dùng phới lồng hoặc nĩa khuấy
              nhẹ tay cho lòng đỏ và lòng trắng hòa quyện. Không đánh quá mạnh
              vì sẽ tạo nhiều bọt khí, khi nướng mặt tart dễ bị rỗ.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho vani vào tô trứng, tiếp tục khuấy nhẹ.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Trộn hỗn hợp trứng sữa
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Từ từ đổ hỗn hợp sữa ấm vào tô trứng, vừa đổ vừa khuấy nhẹ tay
              theo một chiều. Làm chậm để trứng hòa quyện dần với sữa, tránh bị
              chín lợn cợn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng trứng tươi như Pinky Egg, phần nhân thường sẽ có màu sắc
              bắt mắt và mùi vị hài hòa hơn sau khi nướng. Khi hỗn hợp đã đều,
              để nghỉ 1-2 phút cho bọt khí nổi lên bề mặt.
            </p>
            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container89}
                alt="Bánh tart trứng - Vỏ giòn thơm, nhân mềm mịn béo ngậy dễ làm - Hình 2"
                width={400}
                height={324}
                className="rounded-lg"
                sizes="400px"
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Lọc hỗn hợp
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lọc hỗn hợp qua rây ít nhất 1 lần, tốt nhất là 2 lần để phần nhân
              mịn hơn. Đây là bước rất quan trọng vì giúp nhân bánh sau khi
              nướng mượt, không bị lợn cợn và mặt bánh đẹp hơn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu trên mặt vẫn còn bọt khí, bạn có thể dùng muỗng hớt nhẹ bỏ đi.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 6: Rót nhân vào vỏ tart
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Rót từ từ phần nhân vào từng vỏ bánh. Chỉ nên rót khoảng 80-90%
              khuôn để tránh bị tràn khi đem vào lò.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn thao tác gọn hơn, bạn có thể dùng ca có miệng rót hoặc
              rót khi khay đã đặt sẵn gần lò nướng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 7: Nướng bánh
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm nóng lò trước ở 180 độ C trong khoảng 10 phút. Cho khay bánh
              vào rãnh giữa lò, nướng ở 170-180 độ C trong khoảng 18-25 phút,
              tùy kích thước bánh và nhiệt lò.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi thấy phần viền vỏ hơi vàng, nhân bánh chín, mặt bánh có màu
              vàng nhẹ hoặc hơi sậm loang nhẹ là được. Nếu thích kiểu tart trứng
              có mặt cháy nhẹ đẹp mắt hơn, cuối thời gian nướng có thể tăng
              nhiệt thêm chút trong vài phút cuối, nhưng cần canh kỹ để bánh
              không bị khô.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 8: Kiểm tra bánh chín
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bánh đạt là khi phần nhân đã đông lại nhưng vẫn còn độ mềm nhẹ,
              lắc khẽ khuôn thấy mặt bánh chỉ rung rất nhẹ ở giữa. Không nên
              nướng quá lâu vì nhân sẽ bị khô, mất độ mềm mịn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi lấy ra khỏi lò, để bánh nguội bớt là có thể dùng.
            </p>
          </div>

          <div className="flex w-full justify-center overflow-hidden rounded-lg">
            <Image
              src={appImages.nutri3Container89}
              alt="Bánh tart trứng - Vỏ giòn thơm, nhân mềm mịn béo ngậy dễ làm - Hình 3"
              width={400}
              height={324}
              className="rounded-lg"
              sizes="400px"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để bánh tart trứng ngon hơn
            </h2>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Dùng hỗn hợp sữa ấm, không quá nóng khi trộn với trứng.</li>
              <li>Đánh trứng nhẹ tay để hạn chế bọt khí.</li>
              <li>Lọc hỗn hợp 1-2 lần để nhân bánh mịn.</li>
              <li>Không rót nhân quá đầy khuôn.</li>
              <li>Nướng vừa tới để nhân còn mềm, không bị khô.</li>
              <li>
                Nếu dùng trứng tươi có lòng đỏ đẹp, phần nhân bánh sẽ lên màu
                bắt mắt hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bánh tart trứng là món bánh hấp dẫn nhờ lớp vỏ giòn nhẹ và phần
              nhân trứng sữa mềm mịn, béo thơm. Chỉ cần vài nguyên liệu cơ bản
              và thao tác đúng ở phần pha nhân, lọc hỗn hợp và canh nhiệt lò,
              bạn hoàn toàn có thể làm ra mẻ bánh tart trứng ngon tại nhà.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn phần nhân bánh có màu đẹp, thơm và tròn vị hơn, bạn có
              thể ưu tiên chọn trứng tươi như Pinky Egg để thành phẩm hấp dẫn
              hơn sau khi nướng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content89
