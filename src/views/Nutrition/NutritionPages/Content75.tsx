'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content75 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 75)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container75.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Có Nên Mua Trứng Không Rõ Nguồn Gốc Ngoài Chợ?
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
                Tháng 09 29, 2025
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
              Trứng là thực phẩm quen thuộc trong mọi căn bếp Việt. Từ bữa sáng
              nhanh gọn đến các món ngon bổ dưỡng, trứng luôn góp mặt nhờ vào
              giá trị dinh dưỡng cao và tính tiện lợi. Tuy nhiên,{' '}
              <span className="font-bold">
                việc mua trứng không rõ nguồn gốc ngoài chợ
              </span>{' '}
              đang đặt ra nhiều câu hỏi về{' '}
              <span className="font-bold">an toàn thực phẩm</span> và{' '}
              <span className="font-bold">sức khỏe lâu dài</span> cho người tiêu
              dùng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Vì sao trứng ngoài chợ hấp dẫn người mua?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không thể phủ nhận, trứng bán ngoài chợ dân sinh có những điểm
              “hấp dẫn”:
            </p>
            <ul className="ml-2 list-inside list-disc text-left text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Giá rẻ hơn</span> từ 15–30% so với
                siêu thị hoặc cửa hàng thực phẩm sạch.
              </li>
              <li>Dễ mua, tiện đường đi chợ mỗi ngày.</li>
              <li>
                Một số loại “trứng quê”, “trứng gà ta” được quảng cáo là trứng
                nhà nuôi, không có tem mác nhưng trông có vẻ tự nhiên.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên,{' '}
              <span className="font-bold">liệu rẻ có thực sự tốt?</span>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Nguy cơ tiềm ẩn từ trứng không rõ nguồn gốc
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Tồn dư kháng sinh & hóa chất
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều hộ nuôi nhỏ lẻ sử dụng{' '}
              <span className="font-bold">
                kháng sinh, tăng trọng hoặc chất kích thích sinh sản
              </span>{' '}
              cho gà mái nhưng không tuân thủ thời gian cách ly. Điều này có thể
              khiến <span className="font-bold">trứng tồn dư hóa chất</span>,
              ảnh hưởng đến gan, thận, thậm chí gây nguy cơ kháng kháng sinh ở
              người.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Nguy cơ nhiễm khuẩn, salmonella
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng không được kiểm tra vệ sinh thú y có thể nhiễm{' '}
              <span className="font-bold">vi khuẩn Salmonella</span> – tác nhân
              gây rối loạn tiêu hóa, tiêu chảy, đặc biệt nguy hiểm với trẻ nhỏ
              và người lớn tuổi.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Không kiểm soát được độ tươi
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng có thể đã để nhiều ngày,{' '}
              <span className="font-bold">không được bảo quản đúng cách</span>,
              hoặc tệ hơn là{' '}
              <span className="font-bold">
                bị luộc qua rồi “làm lại” như trứng tươi
              </span>{' '}
              để đánh lừa người mua. Rủi ro ngộ độc thực phẩm là có thật.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Mẹo nhận biết trứng không an toàn
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu bạn vẫn mua trứng ngoài chợ, hãy lưu ý một số dấu hiệu sau:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Vỏ trứng có mùi hôi nhẹ</span>, dính
                hoặc ẩm là dấu hiệu trứng hỏng.
              </li>
              <li>
                <span className="font-bold">Vỏ mỏng, dễ nứt</span>, màu quá
                trắng hoặc bóng lạ thường có thể là trứng công nghiệp xử lý qua
                hóa chất.
              </li>
              <li>
                Không có{' '}
                <span className="font-bold">tem, mã QR, ngày thu hoạch</span> –
                không thể truy xuất nguồn gốc.
              </li>
              <li>Người bán không rõ trại nuôi, không có giấy kiểm dịch.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Vậy có nên mua trứng không rõ nguồn gốc?
            </h2>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Câu trả lời ngắn gọn là: KHÔNG NÊN.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mặc dù không phải tất cả trứng ngoài chợ đều là &ldquo;trứng
              bẩn&rdquo;, nhưng{' '}
              <span className="font-bold">
                rủi ro quá lớn so với số tiền tiết kiệm được
              </span>
              . Một quả trứng chỉ chênh vài trăm đến nghìn đồng, nhưng hậu quả
              nếu ăn phải trứng kém chất lượng có thể là:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Ngộ độc cấp tính.</li>
              <li>Tích lũy độc tố lâu dài gây bệnh mãn tính.</li>
              <li>Ảnh hưởng tiêu hóa và miễn dịch của trẻ nhỏ.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Mua trứng ở đâu thì an toàn?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bạn nên chọn mua:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng có <span className="font-bold">nguồn gốc rõ ràng</span>,
                có <span className="font-bold">tem nhãn, mã QR</span> truy xuất.
              </li>
              <li>
                Các <span className="font-bold">thương hiệu trứng sạch</span>:
                đạt tiêu chuẩn VietGAP, GlobalGAP, hữu cơ...
              </li>
              <li>
                <span className="font-bold">
                  Siêu thị, cửa hàng thực phẩm sạch
                </span>
                , hoặc trại nuôi uy tín có giấy kiểm dịch.
              </li>
            </ul>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri1Container62}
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
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lời kết:
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sức khỏe không thể mua lại bằng tiền, và{' '}
              <span className="font-bold">
                mỗi bữa ăn là một lần chúng ta lựa chọn giữa an toàn và rủi ro
              </span>
              . Hãy là người tiêu dùng thông minh: đừng vì rẻ hơn vài nghìn đồng
              mà đánh đổi chất lượng và sự an tâm của cả gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content75
