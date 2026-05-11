'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content24 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 24)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container24.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Trứng ngon không chỉ nằm ở lòng đỏ: 4 yếu tố tạo nên sự ổn định của
            một quả trứng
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
                Tháng 2 26, 2026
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
              Khi mua trứng, nhiều người thường chọn theo thói quen: quả to hơn,
              vỏ sạch hơn, nhìn &ldquo;tươi&rdquo; hơn. Nhưng khi đập trứng ra,
              điều khiến nhiều người quan tâm nhất lại là lòng đỏ - có quả vàng
              nhạt, có quả cam đậm, có quả béo thơm hơn hẳn. Từ đó, không ít
              người tin rằng trứng ngon nằm ở lòng đỏ.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container24}
                alt="Trứng ngon không chỉ nằm ở lòng đỏ: 4 yếu tố tạo nên sự ổn định của
                  một quả trứng - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhưng thực tế,{' '}
              <span className="font-bold">
                chất lượng của trứng không chỉ nằm ở
              </span>{' '}
              lòng đỏ. Điều quan trọng hơn và bền vững hơn - chính là sự{' '}
              <span className="font-bold">ổn định</span>: ổn định về màu sắc,
              kết cấu, độ tươi và cảm giác an tâm khi sử dụng thường xuyên.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy điều gì tạo nên sự ổn định đó?
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Khẩu phần dinh dưỡng của đàn gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chất lượng trứng bắt đầu từ chế độ ăn của gà. Khẩu phần được xây
              dựng và kiểm soát ổn định sẽ giúp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Màu lòng đỏ đồng đều hơn giữa các lô trứng</li>
              <li>Kết cấu lòng trắng và lòng đỏ ổn định</li>
              <li>Hạn chế sự chênh lệch lớn về kích thước và chất lượng</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, nếu khẩu phần thay đổi thất thường, trứng có thể “đẹp
              hôm nay, khác ngày mai”.{' '}
              <span className="font-bold">
                Sự ổn định trong dinh dưỡng là nền tảng đầu tiên
              </span>{' '}
              của một quả trứng ổn định.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Môi trường chăn nuôi và điều kiện vệ sinh
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không gian sống của gà ảnh hưởng trực tiếp đến chất lượng trứng.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container18}
                alt="Trứng ngon không chỉ nằm ở lòng đỏ: 4 yếu tố tạo nên sự ổn định của
                  một quả trứng - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một môi trường được kiểm soát tốt sẽ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hạn chế nguy cơ nhiễm chéo từ các nguồn bệnh bên ngoài</li>
              <li>
                Giảm tác động tiêu cực từ sự thay đổi thất thường của thời tiết
              </li>
              <li>Duy trì chất lượng đồng đều xuyên suốt các mùa trong năm</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là thực phẩm dùng thường xuyên, vì vậy yếu tố vệ sinh và
              kiểm soát môi trường không chỉ ảnh hưởng đến hình thức, mà còn ảnh
              hưởng đến <span className="font-bold">cảm giác an tâm</span> của
              người sử dụng mỗi ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Thời gian và cách xử lý sau khi thu hoạch
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng sau khi được thu hoạch sẽ tiếp tục chịu ảnh hưởng từ
              các yếu tố vận hành kỹ thuật:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Thời gian lưu trữ</li>
              <li>Cách xử lý và phân loại</li>
              <li>Điều kiện đóng gói</li>
              <li>Nhiệt độ bảo quản</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Quy trình thu hoạch - xử lý - đóng gói càng nhanh và càng hạn chế
              tiếp xúc thủ công, nguy cơ nhiễm chéo càng được giảm thiểu.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sự ổn định vì thế không chỉ nằm ở khâu nuôi, mà còn nằm ở toàn bộ
              quy trình vận hành sau đó.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Kiểm soát chất lượng xuyên suốt
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sự ổn định không đến từ một bước duy nhất, mà đến từ việc{' '}
              <span className="font-bold">
                kiểm soát xuyên suốt toàn bộ chuỗi sản xuất
              </span>
              .
            </p>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container24}
                alt="Trứng ngon không chỉ nằm ở lòng đỏ: 4 yếu tố tạo nên sự ổn định của
                  một quả trứng - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Từ chăn nuôi, dinh dưỡng, môi trường, thu hoạch đến xử lý và phân
              phối - mỗi bước đều góp phần tạo nên một quả trứng có chất lượng
              đồng đều.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đó cũng là lý do vì sao người tiêu dùng ngày nay không chỉ quan
              tâm lòng đỏ có đẹp hay không, mà bắt đầu quan tâm nhiều hơn đến{' '}
              <span className="font-bold">quy trình phía sau quả trứng</span>.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, <span className="font-bold">Pinky Egg</span> đinh
              hướng không sử dụng hormone tăng trưởng, không sử dụng chất cấm
              trong chăn nuôi và quản lý rủi ro tồn dư kháng sinh theo quy trình
              cũng là một phần trong hệ thống kiểm soát này.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ vậy, Pinky Egg không chỉ được đánh giá qua màu lòng đỏ, mà còn
              qua sự ổn định khi sử dụng trong nhiều bữa ăn hằng ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ đẹp có thể là điểm cộng đầu tiên. Nhưng sự ổn định mới là
              yếu tố quyết định một quả trứng có thể dùng lâu dài hay không.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng ngon không chỉ nằm ở màu sắc bên trong, mà nằm ở cả
              quy trình phía sau - nơi mỗi bước đều được kiểm soát để đảm bảo
              chất lượng đồng đều và an tâm khi sử dụng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Và đó cũng là lý do ngày càng nhiều người chọn trứng dựa trên quy
              trình sản xuất, chứ không chỉ dựa vào cảm quan bên ngoài.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content24
