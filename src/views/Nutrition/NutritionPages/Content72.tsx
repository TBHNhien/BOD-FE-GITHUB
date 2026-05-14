'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content72 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 72)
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
            Lợi Ích Lâu Dài Khi Dùng Trứng Sạch – Đặc Biệt Đối Với Trẻ Em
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
                Tháng 9 29, 2025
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
              Trứng là một trong những thực phẩm giàu dinh dưỡng và được sử dụng
              phổ biến nhất trong khẩu phần ăn của trẻ em. Từ khi bắt đầu ăn dặm
              cho đến giai đoạn phát triển thể chất và trí tuệ,{' '}
              <strong>trứng luôn là “người bạn đồng hành” quan trọng</strong>.
              Tuy nhiên, giữa vô vàn lựa chọn trứng trên thị trường,{' '}
              <strong>trứng sạch</strong> đang được nhiều chuyên gia dinh dưỡng
              khuyến khích sử dụng – nhất là cho trẻ nhỏ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy <strong>trứng sạch khác gì trứng thường?</strong> Và{' '}
              <strong>lợi ích lâu dài mà nó mang lại cho trẻ em là gì?</strong>{' '}
              Hãy cùng tìm hiểu ngay trong bài viết dưới đây.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng sạch là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Trứng sạch</strong> là loại trứng được sản xuất theo quy
              trình{' '}
              <strong>
                an toàn sinh học, không dùng kháng sinh, không chất tăng trưởng
              </strong>
              , có kiểm soát chất lượng nghiêm ngặt từ{' '}
              <strong>
                con giống – thức ăn – môi trường chăn nuôi – đóng gói – vận
                chuyển
              </strong>
              .
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Trẻ em – đối tượng cần được bảo vệ khỏi thực phẩm kém chất
              lượng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trẻ em, đặc biệt là giai đoạn từ 6 tháng đến 6 tuổi, có{' '}
              <strong>hệ tiêu hóa và miễn dịch chưa hoàn thiện</strong>. Bất kỳ
              thực phẩm nào không đảm bảo vệ sinh, tồn dư hóa chất hay kháng
              sinh đều có thể gây ra nhiều hệ lụy:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Gây rối loạn tiêu hóa, tiêu chảy kéo dài.</li>
              <li>Gây dị ứng, nổi mẩn, mề đay.</li>
              <li>
                Tích tụ lâu dài dẫn đến <strong>suy giảm miễn dịch</strong>, ảnh
                hưởng tăng trưởng.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Do đó, việc lựa chọn trứng sạch cho trẻ{' '}
              <strong>
                không chỉ là lựa chọn hiện tại, mà còn là đầu tư cho tương lai
                sức khỏe của con.
              </strong>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Lợi ích lâu dài của việc dùng trứng sạch cho trẻ
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              a. Hỗ trợ phát triển trí não tối ưu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng sạch thường có{' '}
              <strong>
                hàm lượng Choline, Omega-3, vitamin D và DHA cao hơn
              </strong>{' '}
              nhờ vào nguồn thức ăn tự nhiên của gà. Những dưỡng chất này đóng
              vai trò:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tăng khả năng ghi nhớ và học tập.</li>
              <li>Phát triển hệ thần kinh và thị lực.</li>
              <li>Tăng chỉ số IQ nếu dùng đều đặn từ nhỏ.</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              b. Giúp trẻ phát triển thể chất toàn diện
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Protein trong trứng sạch có độ tinh khiết cao, dễ hấp thu:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Giúp tăng trưởng chiều cao, phát triển cơ bắp.</li>
              <li>Cung cấp năng lượng bền vững cho các hoạt động hàng ngày.</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              c. Tăng cường sức đề kháng, giảm bệnh vặt
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không chứa tồn dư kháng sinh nên không ảnh hưởng đến hệ miễn dịch
              non yếu của trẻ. Dùng trứng sạch lâu dài giúp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Cơ thể trẻ phát triển “tự nhiên” mà không bị lệ thuộc kháng
                sinh.
              </li>
              <li>
                Hạn chế các vấn đề về tiêu hóa, hô hấp liên quan đến thực phẩm
                bẩn.
              </li>
            </ul>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              d. Tạo nền tảng thói quen ăn uống lành mạnh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc lựa chọn trứng sạch là cách phụ huynh{' '}
              <strong>dạy trẻ về sự tử tế với cơ thể và thực phẩm</strong>, tạo
              thói quen ăn sạch – sống khỏe từ sớm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Chuyên gia nói gì?
            </h2>
            <blockquote className="rounded-lg border-l-4 border-[#EB5E25] bg-gray-50 p-4 text-sm italic md:text-base">
              &ldquo;Việc sử dụng trứng sạch trong bữa ăn của trẻ không chỉ giúp
              bổ sung dinh dưỡng hiệu quả mà còn hạn chế tối đa nguy cơ nhiễm
              khuẩn, ngộ độc và kháng thuốc do thực phẩm bẩn gây ra.&rdquo;
              <br />
              <strong>
                — ThS. Nguyễn Thị Thu Hương – Chuyên gia Dinh dưỡng Nhi khoa
              </strong>
            </blockquote>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Mẹ nên chọn trứng sạch như thế nào?
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Ưu tiên <strong>các thương hiệu uy tín</strong>, có kiểm định,
                tem nhãn rõ ràng.
              </li>
              <li>
                Chọn trứng có <strong>mã QR</strong>, có thể truy xuất thông tin
                nông trại.
              </li>
              <li>
                Đặt mua ở{' '}
                <strong>
                  siêu thị, cửa hàng thực phẩm sạch hoặc farm uy tín
                </strong>
                .
              </li>
            </ul>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri3Container32}
              alt="Trứng gà sạch Pinky Egg - Hình 1"
              width={500}
              height={333}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dinh dưỡng cho trẻ nhỏ là một hành trình dài hơi, và từng bữa ăn
              là một mảnh ghép quan trọng.{' '}
              <strong>Chọn trứng sạch không chỉ là để “ăn ngon – ăn bổ”</strong>
              , mà còn là cách{' '}
              <strong>
                bảo vệ con khỏi những nguy cơ tiềm ẩn từ thực phẩm không an toàn
              </strong>
              .
            </p>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Đừng để những quả trứng rẻ tiền nhưng thiếu an toàn đánh đổi bằng
              sức khỏe lâu dài của con trẻ. Hãy chọn đúng – chọn sạch – chọn vì
              tương lai con yêu!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content72
