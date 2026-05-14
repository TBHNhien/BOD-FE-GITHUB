'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content60 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 60)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container60.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Làm Đồ Thủ Công Từ Vỏ Trứng – Biến “Rác Bếp” Thành Sáng Tạo Xanh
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
                Tháng 10 24, 2025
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
              <strong>
                Đừng vội vứt vỏ trứng đi! Cùng khám phá cách tận dụng vỏ trứng
                sạch để làm phân bón, đồ trang trí và đồ chơi thân thiện môi
                trường cực thú vị.
              </strong>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Vỏ trứng – vật nhỏ bé nhưng đầy giá trị
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mỗi ngày, hàng triệu quả trứng được tiêu thụ trên khắp Việt Nam.
              Phần lòng đỏ và lòng trắng mang lại dinh dưỡng tuyệt vời, nhưng{' '}
              <strong>vỏ trứng lại thường bị bỏ đi như rác thải</strong>. Thực
              ra, <strong>vỏ trứng sạch</strong> chứa nhiều{' '}
              <strong>canxi cacbonat (CaCO₃)</strong> – một nguyên liệu tự nhiên
              có thể <strong>tái sử dụng vô cùng hữu ích</strong> trong đời
              sống.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thay vì vứt bỏ, bạn hoàn toàn có thể{' '}
              <strong>
                biến vỏ trứng thành những món đồ thủ công độc đáo, đồ chơi sáng
                tạo, hoặc vật liệu chăm sóc cây trồng tự nhiên
              </strong>
              . Vừa tiết kiệm, vừa góp phần bảo vệ môi trường.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Dùng vỏ trứng làm phân bón tự nhiên cho cây
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Công dụng:</strong> Vỏ trứng giàu canxi, giúp{' '}
              <strong>trung hòa độ chua của đất</strong>, tăng cường dưỡng chất,
              và ngăn ngừa sâu bệnh ở rễ cây.
            </p>
            <p className="text-sm font-bold">Cách thực hiện:</p>
            <ol className="ml-6 list-inside list-decimal text-sm leading-5 md:text-base md:leading-6">
              <li>Rửa sạch vỏ trứng sau khi sử dụng, phơi khô.</li>
              <li>Nghiền nhỏ thành bột (có thể dùng cối hoặc máy xay).</li>
              <li>
                Rắc trực tiếp lên mặt đất quanh gốc cây hoặc trộn vào đất trồng.
              </li>
            </ol>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Loại phân bón này{' '}
              <strong>an toàn – không hóa chất – cực kỳ hiệu quả</strong> cho
              rau, hoa, cây cảnh trong nhà.
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              <strong>Mẹo nhỏ:</strong> Bạn có thể ngâm bột vỏ trứng trong nước
              2–3 ngày rồi dùng nước đó tưới cây. Cây sẽ hấp thụ canxi dễ dàng
              hơn!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Làm đồ trang trí xinh xắn từ vỏ trứng
            </h3>
            <p className="text-sm font-bold">Ý tưởng:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Chậu cây mini bằng vỏ trứng:</strong> Đục khéo phần đầu
                vỏ, đổ đất và trồng cây nhỏ. Đặt trong khay trứng cũ – vừa đẹp,
                vừa thân thiện môi trường.
              </li>
              <li>
                <strong>Tranh khảm từ vỏ trứng:</strong> Dán vỏ trứng vỡ vụn lên
                nền gỗ hoặc canvas, tạo hình nghệ thuật.
              </li>
              <li>
                <strong>Đèn vỏ trứng:</strong> Khoét nhẹ đầu vỏ, cho bóng đèn
                LED nhỏ bên trong tạo hiệu ứng ấm áp.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Giá trị:</strong> Không chỉ làm đẹp không gian sống, đây
              còn là <strong>cách “tái sinh” vật liệu bỏ đi</strong>, lan tỏa
              thông điệp “sống xanh – sáng tạo – tiết kiệm”.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Biến vỏ trứng thành đồ chơi học tập cho trẻ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vỏ trứng có thể trở thành <strong>công cụ học tập thú vị</strong>{' '}
              cho trẻ nhỏ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Dạy trẻ <strong>nhận biết màu sắc</strong> bằng cách sơn, tô vỏ
                trứng.
              </li>
              <li>
                Làm <strong>nhân vật hoạt hình mini</strong> (dán mắt, vẽ miệng,
                tạo tóc bằng len).
              </li>
              <li>
                Thực hành <strong>môn khoa học nhỏ</strong> – ví dụ: quan sát
                cấu trúc vỏ trứng hoặc thí nghiệm hòa tan vỏ.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hoạt động này giúp trẻ rèn luyện sự khéo léo, óc sáng tạo và ý
              thức bảo vệ môi trường ngay từ sớm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Làm viên tẩy rửa tự nhiên từ vỏ trứng
            </h3>
            <p className="text-sm font-bold">Cách làm:</p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Nghiền mịn vỏ trứng.</li>
              <li>Trộn với baking soda và một chút nước chanh.</li>
              <li>
                Dùng để <strong>chà rửa nồi, chảo, bồn rửa</strong> – sạch bóng
                mà không cần hóa chất mạnh.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là <strong>giải pháp “zero waste”</strong> đơn giản cho căn
              bếp xanh, giảm thiểu rác thải nhựa và chất tẩy độc hại.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              5. Lan tỏa lối sống xanh từ những điều nhỏ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mỗi hành động nhỏ – như <strong>tái sử dụng vỏ trứng sạch</strong>{' '}
              – đều góp phần tạo nên một thói quen sống bền vững. Nếu mỗi gia
              đình Việt <strong>giảm bớt lượng rác thải hữu cơ</strong> mỗi
              ngày, môi trường xung quanh sẽ trong lành và đáng sống hơn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy thử bắt đầu từ <strong>chính gian bếp của bạn hôm nay</strong>
              : Từ quả trứng – bạn có thể tạo ra không chỉ món ăn ngon, mà còn
              vô vàn giá trị mới mẻ cho cuộc sống.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Kết luận
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>
                Vỏ trứng sạch không phải là rác – mà là nguồn nguyên liệu thiên
                nhiên tuyệt vời.
              </strong>{' '}
              Tận dụng nó để sáng tạo, trồng cây, hoặc dạy trẻ nhỏ về bảo vệ môi
              trường chính là cách sống văn minh, hiện đại và đầy ý nghĩa.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy lan tỏa thông điệp:
            </p>
            <blockquote className="text-sm italic leading-5 md:text-base md:leading-6">
              “Mỗi quả trứng – một cơ hội để sống xanh hơn.”
            </blockquote>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content60
