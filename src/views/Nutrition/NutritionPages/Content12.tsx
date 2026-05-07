'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content12 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 12);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.image1Blog33.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm
            được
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
              Bánh flan trứng là món tráng miệng quen thuộc với vị béo nhẹ, mềm
              mịn và thơm dịu. Tuy nhiên, không ít người gặp tình trạng bánh bị
              rỗ, lỗ khí hoặc tanh khi tự làm tại nhà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần nắm đúng vài nguyên tắc cơ bản và chọn nguyên liệu chất
              lượng như trứng gà Pinky Egg, bạn hoàn toàn có thể tạo ra những
              chiếc bánh flan{' '}
              <span className="font-bold">
                mịn mượt – không rỗ – không tanh
              </span>
              , ngon không kém ngoài tiệm
            </p>
          </div>

          <Image
            src={appImages.image1Blog33}
            alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 1"
            priority
            height={324}
            width={576}
            className="rounded-lg"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao bánh flan dễ bị rỗ?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bánh flan bị rỗ thường do một số nguyên nhân phổ biến:
            </p>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Đánh trứng quá mạnh → tạo nhiều bọt khí</li>
              <li>Nhiệt độ hấp quá cao → bánh sôi bên trong</li>
              <li>Không lọc hỗn hợp → còn cặn và bọt</li>
              <li>Hấp không che nắp → nước nhỏ xuống mặt bánh</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hiểu rõ những lỗi này sẽ giúp bạn tránh được 90% nguyên nhân làm
              bánh thất bại.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao nên dùng trứng Pinky Egg để làm flan?
            </h2>

            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Ít tanh, vị thơm tự nhiên:
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Giúp bánh có mùi dễ chịu, không cần thêm nhiều hương liệu.
              </p>
            </div>

            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Lòng đỏ đậm, béo nhẹ:
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Tạo màu vàng đẹp và kết cấu mịn hơn.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Chất lượng ổn định:
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Giúp bánh lên form đều, không bị tách lớp.
              </p>
            </div>

            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Chuẩn bị nguyên liệu (Cho 4-5 phần)
            </h2>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà Pinky Egg: 4 quả</li>
              <li>Sữa tươi không đường: 400 ml</li>
              <li>Sữa đặc: 80–100 ml</li>
              <li>Đường: 50 g</li>
              <li>Nước: 30 ml (làm caramel)</li>
              <li>Vanili: 1 ống (tùy chọn)</li>
            </ul>
            <Image
              src={appImages.image2Blog33}
              alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 2"
              height={383}
              width={576}
              className="rounded-lg"
            />

            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm bánh flan trứng mềm mịn
            </h2>
            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                Bước 1: Làm caramel
              </h3>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  Cho đường và nước vào nồi, đun lửa nhỏ đến khi chuyển màu cánh
                  gián.
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  Nhanh tay đổ vào khuôn, tráng đều đáy.{' '}
                </p>
              </div>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Không khuấy khi đang đun để tránh bị lại đường.
              </p>
              <Image
                src={appImages.image3Blog33}
                alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 3"
                height={383}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                Bước 2: Đánh trứng
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Đập trứng vào tô, khuấy nhẹ tay cho lòng đỏ và lòng trắng hòa
                quyện.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                <span className="italic">Mẹo:</span> Không đánh mạnh để tránh
                tạo bọt khí gây rỗ bánh.{' '}
              </p>
              <Image
                src={appImages.image4Blog33}
                alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 4"
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                Bước 3: Pha hỗn hợp sữa
              </h3>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  Đun ấm sữa tươi (không để sôi), sau đó cho sữa đặc vào khuấy
                  đều.
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  Từ từ đổ hỗn hợp sữa vào trứng, vừa đổ vừa khuấy nhẹ.{' '}
                </p>
              </div>
              <Image
                src={appImages.image5Blog33}
                alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 5"
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                Bước 4: Lọc hỗn hợp
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Dùng rây lọc 1–2 lần để loại bỏ cặn và bọt.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Đây là bước quan trọng giúp bánh mịn.{' '}
              </p>

              <Image
                src={appImages.image6Blog33}
                alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 6"
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
                Bước 5: Hấp bánh
              </h3>
              <div>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  Đổ hỗn hợp vào khuôn đã có caramel.{' '}
                </p>
                <p className="text-sm leading-5 md:text-base md:leading-6">
                  Đậy nắp hoặc phủ khăn lên khuôn.{' '}
                </p>
              </div>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Hấp lửa nhỏ trong 25–30 phút.{' '}
              </p>
              <p className="text-sm italic leading-5 md:text-base md:leading-6">
                Mẹo quan trọng:{' '}
              </p>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>Không để nước sôi mạnh</li>
                <li>Có thể mở nắp nồi mỗi 10 phút để lau hơi nước</li>
              </ul>

              <Image
                src={appImages.image7Blog33}
                alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 7"
                height={324}
                width={576}
                className="rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                Cách kiểm tra bánh chín
              </h2>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>Dùng tăm xiên vào, nếu không dính là đạt</li>
                <li>Lắc nhẹ thấy bánh đông, không bị lỏng</li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Bí quyết để bánh flan không rỗ, không tanh
              </p>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>Đánh trứng nhẹ tay</li>
                <li>Luôn lọc hỗn hợp trước khi hấp</li>
                <li>Hấp lửa nhỏ, đều</li>
                <li>Che nắp để tránh nước rơi vào bánh</li>
                <li>Dùng trứng tươi, chất lượng</li>
              </ul>
            </div>
            <Image
              src={appImages.image8Blog33}
              alt="Bánh flan trứng mềm mịn, không rỗ – Bí quyết đơn giản ai cũng làm được - Hình 8"
              height={324}
              width={576}
              className="rounded-lg"
            />
            <div className="flex flex-col gap-4">
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Thưởng thức
              </p>
              <div>
                <p className="text-sm  leading-5 md:text-base md:leading-6">
                  Để bánh nguội, cho vào tủ lạnh 2–3 tiếng trước khi ăn.
                </p>
                <p className="text-sm  leading-5 md:text-base md:leading-6">
                  Có thể dùng kèm:
                </p>
              </div>
              <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
                <li>Cà phê (flan cà phê)</li>
                <li>Sữa đặc</li>
                <li>Đá bào</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một chiếc bánh flan ngon không cần kỹ thuật phức tạp, chỉ cần đúng
              cách và nguyên liệu tốt. Với trứng gà Pinky Egg của{' '}
              <span className="font-bold">Mebi Farm</span>, bạn sẽ dễ dàng tạo
              ra món bánh{' '}
              <span className="font-bold">mềm mịn – thơm béo – không rỗ</span>{' '}
              ngay tại nhà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu lại công thức và thử làm ngay để chiêu đãi cả gia đình với món
              tráng miệng quen thuộc nhưng luôn hấp dẫn này.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content12
