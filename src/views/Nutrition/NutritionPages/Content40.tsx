'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content40 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 40)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container40.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            6 mẹo kiểm tra và nhận biết trứng hỏng ai cũng làm được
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
                Tháng 12 30, 2025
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
              Kiểm tra kỹ xem trứng còn tươi hay không là điều cần thiết, bởi dù
              trứng gà rất quen thuộc nhưng lớp vỏ bên ngoài lại che giấu hoàn
              toàn tình trạng bên trong. Việc vô tình sử dụng một quả trứng hỏng
              có thể gây hại cho sức khỏe và làm hỏng hương vị món ăn. Để tránh
              rủi ro này, bạn có thể áp dụng 6 mẹo nhận biết đơn giản sau đây.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Kiểm tra hạn sử dụng và ngày đóng gói trên vỉ trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cách an toàn và đáng tin cậy nhất để biết trứng còn dùng được hay
              không là xem thông tin in trên vỉ trứng. Tại Việt Nam và nhiều
              quốc gia, trứng đạt chuẩn đều có ngày đóng gói và hạn sử dụng rõ
              ràng. Thông thường, trứng gà có thể bảo quản trong tủ lạnh khoảng
              sáu tuần kể từ ngày đóng gói nếu được giữ đúng cách. Việc giữ
              trứng trong vỉ gốc không chỉ giúp bạn dễ kiểm soát thời gian sử
              dụng mà còn hạn chế trứng bị ám mùi từ thực phẩm khác trong tủ
              lạnh.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Ngửi mùi trứng – “Báo động” nhanh nhất
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn đã bỏ trứng ra khỏi vỉ và không nhớ hạn dùng, khứu giác sẽ
              là trợ thủ đắc lực.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Trứng tươi:</span> gần như không mùi
              </li>
              <li>
                Chỉ cần có mùi lạ → <span className="font-bold">bỏ ngay</span>,
                rửa sạch dụng cụ để tránh nhiễm khuẩn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Thử trứng vằng cách thả vào nước
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là cách kiểm tra trứng tươi rất phổ biến và chính xác.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Cách làm</span>: Cho trứng vào tô nước
              lạnh
              <br />
              <span>Kết quả</span>:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Chìm và nằm ngang</span> → Trứng còn
                rất tươi
              </li>
              <li>
                <span className="font-bold">Chìm nhưng dựng đứng</span> → Trứng
                đã cũ (vẫn có thể luộc)
              </li>
              <li>
                <span className="font-bold">Nổi lên mặt nước</span> → Trứng đã
                hỏng, <span className="font-bold">không nên ăn</span>
              </li>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri1Container40}
                  alt="6 mẹo kiểm tra và nhận biết trứng hỏng ai cũng làm được - Hình 1"
                  width={576}
                  height={324}
                  className="rounded-lg"
                />
              </div>{' '}
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Lý do:</span> trứng càng để lâu, túi
              khí bên trong càng lớn khiến trứng nổi lên.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Lắc nhẹ trứng để nghe âm thanh
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cầm trứng đưa gần tai và lắc nhẹ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 text-[#282828] md:text-base md:leading-6">
              <li>Nghe tiếng chất lỏng sóng sánh → trứng đã cũ</li>
              <li>Không nghe gì → trứng còn ổn</li>
              <li>Trứng cũ có lòng trắng bị loãng, dễ tạo tiếng khi lắc</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container40}
                alt="6 mẹo kiểm tra và nhận biết trứng hỏng ai cũng làm được - Hình 2"
                width={364}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Soi trứng bằng đèn pin điện thoại
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cách này có vẻ hơi cầu kì:
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng tươi:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Bên trong đục nhẹ, cấu trúc rõ</li>
              <li>Túi khí nhỏ</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng cũ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Túi khí lớn hơn</li>
              <li>Hình ảnh mờ</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng hỏng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Màu đục, không thấy rõ lòng đỏ – lòng trắng</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              6. Quan sát sau khi đập trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi đã đập trứng ra:
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container40}
                alt="6 mẹo kiểm tra và nhận biết trứng hỏng ai cũng làm được - Hình 3"
                width={576}
                height={150}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng Luộc Để Được Bao Lâu?
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Trứng luộc còn vỏ</span>: tối đa{' '}
                <span className="font-bold">7 ngày</span> trong tủ lạnh
              </li>
              <li>
                <span className="font-bold">Trứng luộc đã bóc vỏ</span>: khoảng{' '}
                <span className="font-bold">5 ngày</span>
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi luộc,{' '}
              <span className="font-bold">
                nên cho trứng vào tủ lạnh trong vòng 2 giờ
              </span>{' '}
              để tránh vi khuẩn phát triển.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách bảo quản trứng không bị hỏng nhanh
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để trứng luôn tươi ngon và an toàn, bạn nên:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Chọn mua trứng không nứt, không dơ</li>
              <li>Không để trứng trong xe nóng quá lâu</li>
              <li>Bảo quản trứng trong vỉ gốc, đặt ở ngăn mát tủ lạnh</li>
              <li>
                hông để trứng ở cánh cửa tủ lạnh (nhiệt độ thay đổi liên tục)
              </li>
              <li>Không để trứng ngoài nhiệt độ phòng quá 2 giờ</li>
              <li>
                Luôn ưu tiên dùng trứng theo nguyên tắc nhập trước – dùng trước
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Ăn phải trứng hỏng có sao không?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng hỏng có thể chứa vi khuẩn như E.coli
              <span className="font-bold">, gây:</span>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tiêu chảy</li>
              <li>Đau bụng</li>
              <li>Sốt</li>
              <li>Buồn nôn, nôn ói</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Triệu chứng thường xuất hiện sau{' '}
              <span className="font-bold">6–48 giờ</span> và kéo dài vài ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết Luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần vài thao tác đơn giản, bạn hoàn toàn có thể nhận biết
              trứng gà đã hỏng hay còn tươi để đảm bảo an toàn cho cả gia đình.
              Hãy lựa chọn{' '}
              <span className="font-bold">
                gà Pinky Egg có nguồn gốc rõ ràng
              </span>{' '}
              cho mỗi bữa ăn luôn trọn vẹn dinh dưỡng
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content40
