'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content61 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 61)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container61.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            5 Dấu Hiệu Nhận Biết Trứng Gà Bị Tiêm Hóa Chất Hoặc Bảo Quản Lâu –
            Cách Chọn Trứng Sạch Chuẩn Nhất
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
                Tháng 11 02, 2025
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
          {/* Intro Section */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>
                Làm sao phân biệt trứng gà sạch và trứng tiêm hóa chất, trứng để
                lâu? Cùng tìm hiểu 5 dấu hiệu nhận biết trứng kém chất lượng để
                bảo vệ sức khỏe gia đình.
              </strong>
            </p>
          </div>

          {/* Section 1 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Vỏ trứng bóng loáng, trơn bất thường
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn thấy <strong>vỏ trứng quá bóng, nhẵn mịn</strong>, nhìn
              như được phủ một lớp sáp, hãy cẩn thận! Đây thường là trứng đã
              được{' '}
              <strong>
                lau rửa bằng hóa chất hoặc phủ lớp bảo quản nhân tạo
              </strong>{' '}
              để trông tươi lâu hơn.
            </p>
            <p className="text-sm font-bold">Trứng sạch thật sự thường có:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Vỏ <strong>hơi nhám</strong>, <strong>màu tự nhiên</strong>{' '}
                (trắng ngà, nâu nhạt, không đều màu).
              </li>
              <li>
                Có thể <strong>dính chút bụi rơm hoặc bột đất nhẹ</strong> – dấu
                hiệu cho thấy trứng mới được thu gom từ trang trại, chưa qua xử
                lý công nghiệp.
              </li>
            </ul>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Vỏ trứng có mùi lạ hoặc ẩm ướt
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng bị tiêm hóa chất hoặc ngâm dung dịch bảo quản sẽ{' '}
              <strong>có mùi hắc nhẹ hoặc tanh bất thường</strong>. Nếu cầm lên
              cảm giác <strong>ẩm tay, dính</strong>, đó là dấu hiệu trứng đã bị{' '}
              <strong>ngâm dung dịch bảo quản hoặc rửa nhiều lần</strong>.
            </p>
            <p className="text-sm font-bold">Cách kiểm tra:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Dùng mũi ngửi sát vỏ trứng.</li>
              <li>
                Nếu có mùi “hóa học” nhẹ, không giống mùi trứng tươi –{' '}
                <em>hãy loại bỏ ngay.</em>
              </li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Lòng đỏ trứng nhạt màu hoặc dễ vỡ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch, mới thường có{' '}
              <strong>lòng đỏ đậm màu (vàng cam hoặc vàng sậm)</strong> và{' '}
              <strong>đứng chắc</strong> khi đập ra. Ngược lại, trứng bị để lâu
              hoặc tiêm hóa chất sẽ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lòng đỏ <strong>nhạt, mềm, dễ dập nát</strong>.
              </li>
              <li>
                Lòng trắng <strong>loãng, chảy nhanh</strong>, không còn độ
                sánh.
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              <strong>Mẹo nhỏ:</strong> Đập trứng ra đĩa – nếu lòng đỏ “xẹp lép”
              và không còn hình cầu, chứng tỏ trứng đã cũ hoặc bị xử lý.
            </p>
          </div>

          {/* Section 4 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Thử nghiệm bằng nước – trứng nổi là trứng cũ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là mẹo dân gian nhưng rất hiệu quả!
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Trứng tươi:</strong> Khi thả vào tô nước, trứng{' '}
                <strong>nằm ngang hoàn toàn</strong> dưới đáy.
              </li>
              <li>
                <strong>Trứng để lâu:</strong> Trứng{' '}
                <strong>ngẩng đầu lên</strong> hoặc <strong>đứng chênh</strong>.
              </li>
              <li>
                <strong>Trứng hỏng:</strong> Trứng{' '}
                <strong>nổi hẳn lên mặt nước</strong> – không nên ăn.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lý do: theo thời gian, không khí lọt vào bên trong vỏ trứng khiến
              trứng nhẹ hơn và nổi lên.
            </p>
          </div>

          {/* Section 5 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              5. Hạn sử dụng “bất thường” hoặc không có ngày đóng gói
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số loại trứng trôi nổi trên thị trường{' '}
              <strong>không in ngày thu hoạch hoặc hạn sử dụng</strong>, hoặc in
              mờ, sai quy cách. Thậm chí có nơi{' '}
              <strong>rửa lại trứng cũ, đóng hộp mới</strong> để đánh lừa người
              tiêu dùng.
            </p>
            <p className="text-sm font-bold">Khi mua, hãy chọn sản phẩm có:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Tem nhãn rõ ràng</strong>, có{' '}
                <strong>
                  thương hiệu, nguồn gốc, chứng nhận VietGAP hoặc hữu cơ.
                </strong>
              </li>
              <li>
                <strong>Ngày đóng gói – hạn sử dụng minh bạch.</strong>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 rounded-lg bg-orange-50 p-4 md:gap-4 md:p-6">
            <h3 className="text-base font-bold leading-6 text-[#EB5E25] md:text-xl md:leading-7">
              ✅ Gợi ý: Cách chọn trứng gà sạch chuẩn
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Mua tại{' '}
                <strong>
                  đại lý uy tín, siêu thị hoặc trang web của trang trại trứng
                  sạch.
                </strong>
              </li>
              <li>
                Chọn{' '}
                <strong>trứng vỏ nhám, đều màu, không nứt, không mùi.</strong>
              </li>
              <li>
                Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.
              </li>
            </ul>
            <p className="mt-2 text-sm md:text-base">
              Để sở hữu được những quả trứng tươi sạch cũng như thân thiện với
              người tiêu dùng, hãy ghé thăm trang trại{' '}
              <strong>Mebi Farm</strong> của chúng tôi.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container61}
              alt="Những quả trứng gà Pinky Egg tươi sạch"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Kết luận
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là thực phẩm quen thuộc, giàu dinh dưỡng, nhưng nếu mua
              phải <strong>trứng kém chất lượng hoặc bị xử lý hóa chất</strong>,
              sức khỏe cả gia đình sẽ bị ảnh hưởng nghiêm trọng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy là người tiêu dùng thông thái –{' '}
              <strong>chọn trứng sạch, có nguồn gốc rõ ràng</strong>, để mỗi bữa
              ăn vừa ngon vừa an toàn.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content61
