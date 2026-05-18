'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content78 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 78)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri3Container32.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Mẹo Bảo Quản Trứng Gà Sạch Đúng Cách – Đừng Vô Tình Làm Hỏng Trứng!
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
                Tháng 09 24, 2025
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
              Trứng gà sạch là thực phẩm giàu dinh dưỡng, được nhiều gia đình
              tin dùng mỗi ngày. Tuy nhiên,{' '}
              <span className="font-bold">nếu không bảo quản đúng cách</span>,
              trứng có thể <span className="font-bold">giảm chất lượng</span>,
              thậm chí gây ảnh hưởng đến sức khỏe người sử dụng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy bảo quản trứng như thế nào là{' '}
              <span className="font-bold">đúng và an toàn nhất</span>? Cùng tìm
              hiểu những mẹo đơn giản nhưng cực kỳ hữu ích dưới đây!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Có nên bảo quản trứng trong tủ lạnh?
            </h3>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Có – nhưng không phải lúc nào cũng cần thiết.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Nếu bạn{' '}
                <span className="font-bold">
                  mua trứng gà sạch đã được xử lý và đóng gói đúng chuẩn
                </span>
                , thì{' '}
                <span className="font-bold">
                  bảo quản trong tủ lạnh là lựa chọn tốt nhất
                </span>
                , giúp giữ trứng tươi lâu (từ 2–4 tuần).
              </li>
              <li>
                Tuy nhiên, nếu{' '}
                <span className="font-bold">
                  trứng chưa qua xử lý (trứng tươi mới đẻ)
                </span>{' '}
                và{' '}
                <span className="font-bold">
                  bề mặt còn lớp màng bảo vệ tự nhiên (gọi là “bloom”)
                </span>
                , thì bạn{' '}
                <span className="font-bold">có thể để ở nhiệt độ phòng</span>{' '}
                trong khoảng <span className="font-bold">7–10 ngày</span>, miễn
                là nơi đó{' '}
                <span className="font-bold">
                  thoáng mát, tránh ánh nắng và nhiệt độ cao
                </span>
                .
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Lưu ý:{' '}
              <span className="font-bold not-italic">
                Khi đã cho trứng vào tủ lạnh, không nên lấy ra – để ngoài quá
                lâu – rồi lại cất vào
              </span>
              , vì dễ tạo điều kiện cho vi khuẩn phát triển do thay đổi nhiệt độ
              liên tục.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Trứng để ngoài được bao lâu?
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trong điều kiện{' '}
                <span className="font-bold">
                  nhiệt độ phòng mát mẻ (~25°C trở xuống)
                </span>
                : trứng sạch có thể{' '}
                <span className="font-bold">giữ được từ 7 đến 10 ngày</span>.
              </li>
              <li>
                Tuy nhiên đối với trứng Pinky Egg,{' '}
                <span className="font-bold">
                  thời gian bảo quản lên đến 30 ngày ở nhiệt độ phòng và lên đến
                  45 ngày
                </span>{' '}
                khi để trong tủ lạnh.
              </li>
              <li>
                Vào mùa hè hoặc những nơi nóng ẩm,{' '}
                <span className="font-bold">
                  trứng nên dùng trong vòng 3–5 ngày
                </span>{' '}
                nếu không bảo quản lạnh.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với khí hậu Việt Nam, nếu không chắc chắn về điều kiện bảo quản,{' '}
              <span className="font-bold">
                nên cho trứng vào ngăn mát tủ lạnh càng sớm càng tốt
              </span>{' '}
              để giữ độ tươi.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Có nên rửa trứng trước khi bảo quản?
            </h3>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Không nên rửa trứng trước khi cất vào tủ lạnh.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Vỏ trứng có một lớp màng bảo vệ tự nhiên giúp{' '}
                <span className="font-bold">
                  ngăn vi khuẩn xâm nhập vào bên trong
                </span>
                .
              </li>
              <li>
                Khi rửa trứng (đặc biệt với nước lạnh hoặc chà mạnh), bạn có thể{' '}
                <span className="font-bold">làm mất lớp màng này</span>, khiến
                trứng dễ bị hỏng hơn.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="italic">Nếu vỏ trứng bẩn:</span> Dùng{' '}
              <span className="font-bold">
                khăn giấy khô hoặc khăn ẩm lau nhẹ
              </span>
              , chỉ rửa{' '}
              <span className="font-bold">ngay trước khi chế biến</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Tóm lại – Bảo quản trứng đúng cách như sau:
            </h3>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>Không rửa trứng trước khi cất</li>
              <li>Nếu thời tiết nóng → cho vào tủ lạnh càng sớm càng tốt</li>
              <li>
                Giữ trứng trong khay riêng, không đặt gần thực phẩm có mùi nặng
              </li>
              <li>Dùng trứng theo thứ tự “trứng cũ trước – trứng mới sau</li>
              <li>
                Kiểm tra trứng trước khi dùng: nếu có mùi lạ, lòng trắng lỏng
                loãng, vỏ nứt → không nên sử dụng
              </li>
            </ul>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri3Container32}
                alt="Trứng gà sạch Pinky Egg"
                width={500}
                height={333}
                className="rounded-lg"
              />
              <span className="text-sm italic text-gray-500">
                Trứng gà sạch Pinky Egg
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Lời kết:
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng sạch không chỉ là nguồn dinh dưỡng quý giá, mà còn
              là{' '}
              <span className="font-bold">
                sự lựa chọn an toàn cho sức khỏe gia đình
              </span>
              . Nhưng đừng quên rằng,{' '}
              <span className="font-bold">
                cách bạn bảo quản trứng cũng quan trọng không kém
              </span>{' '}
              việc chọn mua trứng loại tốt.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy áp dụng ngay những mẹo trên để{' '}
              <span className="font-bold">
                giữ trứng luôn tươi ngon, an toàn và đầy đủ dinh dưỡng
              </span>{' '}
              nhé!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content78
