'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content47 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 47)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container47.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            4 Cách bảo quản trứng trong tủ lạnh dài ngày mà vẫn tươi ngon –
            Mẹo chuẩn từ Mebi Farm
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
                Tháng 12 08, 2025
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
              <span className="text-xs text-[#737373] md:text-sm">
                Admin
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là nguồn thực phẩm quen thuộc trong gian bếp Việt, giàu dinh
              dưỡng và dễ chế biến. Tuy nhiên, trong điều kiện khí hậu nóng ẩm,
              trứng rất dễ xuống chất nếu bảo quản không đúng cách.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bảo quản trứng trong tủ lạnh là phương pháp phổ biến nhất, nhưng
              liệu bạn đã làm đúng để trứng giữ được độ tươi ngon lâu dài? Hãy
              cùng Mebi Farm tìm hiểu cách bảo quản trứng trong tủ lạnh chuẩn
              khoa học giúp trứng luôn sạch, an toàn và tươi lâu nhé.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Làm sạch vỏ trứng trước khi bảo quản
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người có thói quen cho trứng vào tủ lạnh ngay sau khi mua
              về, nhưng điều này khiến vi khuẩn dễ bám và ảnh hưởng đến chất
              lượng trứng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cách làm đúng
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Loại bỏ những quả nứt, vỡ hoặc có dấu hiệu bất thường.</li>
              <li>Lau trứng nhẹ nhàng bằng khăn mềm ẩm để sạch bụi bẩn.</li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container47}
                alt="4 Cách bảo quản trứng trong tủ lạnh dài ngày mà vẫn tươi ngon – Mẹo chuẩn từ Mebi Farm - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuyệt đối không nên rửa trứng trước khi bảo quản lạnh vì lớp màng
              bảo vệ tự nhiên trên vỏ sẽ bị mất đi, làm trứng dễ nhiễm khuẩn và
              nhanh hỏng hơn.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Lý do
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Mất lớp màng bảo vệ tự nhiên trên vỏ trứng khiến vi khuẩn dễ
                xâm nhập.
              </li>
              <li>
                Vi khuẩn như Salmonella có thể chui vào bên trong qua các lỗ
                nhỏ trên vỏ.
              </li>
              <li>
                Sự chênh lệch nhiệt độ có thể hút nước và vi khuẩn vào bên
                trong trứng.
              </li>
              <li>
                Tăng nguy cơ ngộ độc thực phẩm nếu vi khuẩn phát triển bên
                trong.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc làm sạch đúng cách giúp hạn chế vi khuẩn xâm nhập qua các lỗ
              khí nhỏ li ti trên vỏ trứng, giữ trứng tươi lâu hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Xếp trứng vào hộp đựng chuyên dụng
            </h2>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container47}
                alt="4 Cách bảo quản trứng trong tủ lạnh dài ngày mà vẫn tươi ngon – Mẹo chuẩn từ Mebi Farm - Hình 2"
                priority
                width={576}
                height={324}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng rất dễ bị dập hoặc nứt khi xô lệch trong tủ lạnh. Vì vậy,
              bạn nên dùng khay hoặc hộp đựng chuyên dụng có nắp để:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Cố định vị trí từng quả trứng.</li>
              <li>Hạn chế va đập.</li>
              <li>Tránh nhiễm khuẩn chéo từ thực phẩm khác.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hộp đựng trứng còn giúp không gian tủ lạnh gọn gàng và bảo quản
              trứng ổn định hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Xếp trứng đúng chiều để giữ độ tươi lâu hơn
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nên đặt đầu to của trứng hướng lên trên và đầu nhỏ quay xuống
              dưới.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong đầu to của trứng có một khoang khí nhỏ. Khi đặt đúng chiều,
              khoang khí giúp giữ lòng đỏ ở vị trí cân bằng và:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hạn chế lòng đỏ dính vào vỏ.</li>
              <li>Giữ cấu trúc bên trong ổn định.</li>
              <li>Bảo quản trứng được lâu hơn.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người thường đặt ngược lại khiến lòng đỏ nhanh bị lệch và
              trứng dễ hỏng hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Đặt trứng đúng khu vực trong tủ lạnh
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều gia đình có thói quen để trứng ở khay trên cánh cửa tủ
              lạnh. Đây là vị trí không tốt vì nhiệt độ thay đổi liên tục mỗi
              khi mở tủ.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vị trí lý tưởng là đặt hộp trứng sâu bên trong ngăn mát, sát phía
              sau lưng tủ. Đây là khu vực có nhiệt độ ổn định nhất, giúp bảo
              quản trứng hiệu quả trong nhiều tuần.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container47}
                alt="4 Cách bảo quản trứng trong tủ lạnh dài ngày mà vẫn tươi ngon – Mẹo chuẩn từ Mebi Farm - Hình 3"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Cách nhận biết trứng đã bị hỏng
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bạn có thể kiểm tra trứng bằng cách thả vào cốc nước lạnh:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng tươi sẽ chìm hoàn toàn.</li>
              <li>Trứng cũ sẽ chìm nhưng hơi dựng đứng.</li>
              <li>Trứng hỏng sẽ nổi lên mặt nước và cần bỏ ngay.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu khi đập trứng ra bạn thấy:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Mùi lạ.</li>
              <li>Lòng trắng quá loãng.</li>
              <li>Lòng đỏ sẫm màu hoặc bị vỡ.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuyệt đối không sử dụng để tránh gây hại cho sức khỏe.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bảo quản trứng trong tủ lạnh đúng cách sẽ giúp gia đình bạn luôn
              có nguồn trứng sạch, an toàn và tươi lâu để sử dụng mỗi ngày.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với các loại trứng Pinky Egg từ Mebi Farm, việc bảo quản càng trở
              nên dễ dàng hơn nhờ quy trình sản xuất khép kín và chất lượng
              vượt trội ngay từ đầu.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thời gian bảo quản trứng trong điều kiện thường khoảng 30 ngày và
              trong ngăn mát tủ lạnh có thể lên đến 45 ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content47