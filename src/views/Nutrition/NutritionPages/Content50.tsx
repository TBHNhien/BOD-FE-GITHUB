'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content50 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 50)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container50.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Ăn Trứng Hàng Tuần: Bí Quyết Giảm Nguy Cơ Alzheimer Gần 50%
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
                Tháng 12 02, 2025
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
              Alzheimer là căn bệnh thoái hóa thần kinh phổ biến nhất ở người
              cao tuổi. Một nghiên cứu mới đăng trên Journal of Nutrition cho
              thấy việc ăn một quả trứng hoặc nhiều hơn mỗi tuần có thể giúp
              giảm tới 47% nguy cơ mắc bệnh này.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Kết quả này mở ra góc nhìn mới về vai trò của trứng đối với sức
              khỏe não bộ và chức năng nhận thức.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng – món ăn đơn giản nhưng giàu giá trị cho não bộ
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chỉ là nguồn protein chất lượng cao, trứng còn chứa nhiều
              dưỡng chất thiết yếu tốt cho sức khỏe não bộ. Trong đó, choline
              đóng vai trò quan trọng trong việc hỗ trợ dẫn truyền thần kinh,
              giúp cải thiện khả năng ghi nhớ.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bên cạnh đó, omega-3 trong trứng giúp giảm viêm và tăng cường sức
              khỏe tế bào não. Trứng cũng giàu lutein, một chất chống oxy hóa
              mạnh mẽ, giúp bảo vệ tế bào thần kinh khỏi tổn thương do stress
              oxy hóa.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, trứng cung cấp vitamin B12, folate và nguồn protein tự
              nhiên giúp nuôi dưỡng cơ thể, hỗ trợ quá trình phục hồi tế bào và
              hạn chế nguy cơ suy giảm trí nhớ khi tuổi tác ngày một tăng.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container50}
                alt="Ăn Trứng Hàng Tuần: Bí Quyết Giảm Nguy Cơ Alzheimer Gần 50% - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo một nghiên cứu tiến cứu quan sát được thực hiện tại Chicago,
              nhóm nghiên cứu đã theo dõi 1.024 người cao tuổi trong thời gian
              trung bình 6,7 năm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết quả đạt được
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Những người ăn từ 1 quả trứng mỗi tuần có nguy cơ Alzheimer thấp
                hơn 47% so với nhóm hiếm khi ăn trứng.
              </li>
              <li>
                Trong suốt nghiên cứu, có 280 người, tương đương 27,3%, được
                chẩn đoán Alzheimer.
              </li>
              <li>
                Phân tích não của 578 người đã qua đời cho thấy người ăn trứng
                tích tụ ít hơn loại protein liên quan đến Alzheimer.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là lần đầu tiên một nghiên cứu ghi nhận mối liên hệ mạnh mẽ,
              rõ ràng và có ý nghĩa thống kê giữa việc ăn trứng hằng tuần và
              nguy cơ mắc Alzheimer.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bằng cách theo dõi hơn 1.000 người cao tuổi trong gần 7 năm, công
              trình này đã cung cấp bằng chứng đáng tin cậy hơn, cho thấy tần
              suất ăn trứng đều đặn có thể tạo ra sự khác biệt rõ rệt trong nguy
              cơ phát triển bệnh Alzheimer.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container50}
                alt="Ăn Trứng Hàng Tuần: Bí Quyết Giảm Nguy Cơ Alzheimer Gần 50% - Hình 2"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Không chỉ riêng choline, trứng mang đến cả bộ dưỡng chất nuôi não bộ
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mei Chung từ Đại học Tufts, Mỹ nhấn mạnh rằng choline chỉ là một
              phần của bức tranh lớn, bởi trứng là thực phẩm chứa nhiều dưỡng
              chất tương tác với nhau để tạo nên lợi ích toàn diện cho sức khỏe
              não bộ.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo bà, không thể chỉ nhìn vào choline mà cần xem xét hiệu ứng
              cộng hưởng dinh dưỡng, khi các thành phần trong trứng phối hợp giúp
              cải thiện chức năng thần kinh và hỗ trợ hoạt động nhận thức.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phân tích trung gian của nhóm nghiên cứu cho thấy khoảng 39% tác
              dụng giảm nguy cơ Alzheimer đến từ choline, dưỡng chất tham gia
              vào việc hình thành acetylcholine, chất dẫn truyền thần kinh quan
              trọng cho trí nhớ và học tập.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, 61% lợi ích còn lại không đến từ choline mà từ hệ sinh
              thái dinh dưỡng phong phú có trong trứng.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Omega-3 giúp giảm viêm và bảo vệ màng tế bào thần kinh.</li>
              <li>Lutein giúp bảo vệ mô não khỏi tổn thương oxy hóa.</li>
              <li>
                Vitamin B12 và folate góp phần duy trì cấu trúc hệ thần kinh và
                ngăn ngừa teo não do thiếu hụt vitamin.
              </li>
              <li>
                Nhiều vi chất sinh học khác hỗ trợ chuyển hóa năng lượng và hoạt
                động của tế bào não.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sự kết hợp giữa các dưỡng chất này tạo nên một hiệu ứng bảo vệ
              mạnh mẽ, giúp giảm stress oxy hóa, duy trì kết nối thần kinh và hỗ
              trợ trí nhớ theo thời gian.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Từ nghiên cứu mới, có thể thấy trứng không chỉ là thực phẩm giàu
              dinh dưỡng mà còn là trợ thủ đắc lực giúp bảo vệ não bộ.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc ăn trứng đều đặn hằng tuần có thể mang đến nhiều lợi ích:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Giảm gần một nửa nguy cơ Alzheimer.</li>
              <li>Cải thiện sức khỏe não bộ.</li>
              <li>Hỗ trợ trí nhớ và khả năng tư duy.</li>
              <li>Cung cấp nhiều dưỡng chất thiết yếu.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với trứng gà Pinky Egg của Mebi Farm, thói quen ăn đơn giản mỗi
              ngày có thể trở thành giải pháp tự nhiên giúp tăng cường sức khỏe
              não bộ và bảo vệ trí nhớ hiệu quả.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content50