'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content19 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 19)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutriBanner19.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Nước uống của gà có thật sự ảnh hưởng đến chất lượng trứng?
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
                Tháng 3 11, 2026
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
              Trong chăn nuôi gà đẻ trứng, thức ăn thường được nhắc đến như yếu
              tố quan trọng quyết định chất lượng trứng. Tuy nhiên, một yếu tố
              khác cũng đóng vai trò không kém phần quan trọng nhưng thường ít
              được chú ý hơn:{' '}
              <span className="font-bold">nước uống của gà</span>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nước tham gia vào hầu hết các quá trình sinh lý của cơ thể gà, từ
              tiêu hóa, hấp thu dinh dưỡng cho đến hình thành cấu trúc của quả
              trứng. Vì vậy, chất lượng nguồn nước và lượng nước gà tiêu thụ mỗi
              ngày có thể ảnh hưởng trực tiếp đến sức khỏe đàn gà cũng như chất
              lượng trứng được tạo ra.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Gà uống nước nhiều hơn ăn
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một điều ít người biết là{' '}
              <span className="font-bold">
                lượng nước gà tiêu thụ mỗi ngày thường nhiều gấp khoảng 2–3 lần
                lượng thức ăn
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nước đóng vai trò quan trọng trong nhiều quá trình của cơ thể gà:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Hỗ trợ tiêu hóa và hấp thu dinh dưỡng</li>
              <li>Điều hòa thân nhiệt</li>
              <li>Vận chuyển khoáng chất và vitamin</li>
              <li>Tham gia vào quá trình hình thành trứng</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container19}
                alt="Nước uống của gà có thật sự ảnh hưởng đến chất lượng trứng? - Hình 1"
                priority
                width={576}
                height={380}
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi gà không được cung cấp đủ nước sạch hoặc nguồn nước không ổn
              định, khả năng hấp thu dinh dưỡng của gà có thể bị ảnh hưởng. Điều
              này gián tiếp làm giảm năng suất đẻ và chất lượng trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Nước bẩn ảnh hưởng gì đến đàn gà?{' '}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nguồn nước không đảm bảo vệ sinh có thể chứa vi khuẩn, tạp chất
              hoặc kim loại nặng. Khi gà sử dụng nguồn nước này trong thời gian
              dài, một số vấn đề có thể xảy ra:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Rối loạn tiêu hóa</li>
              <li>Suy giảm hệ miễn dịch</li>
              <li>Giảm khả năng hấp thu dinh dưỡng</li>
              <li>Tăng nguy cơ bệnh tật trong đàn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi sức khỏe của gà bị ảnh hưởng, quá trình tạo trứng cũng trở nên
              kém ổn định. Trứng có thể nhỏ hơn, vỏ yếu hơn hoặc chất lượng
              không đồng đều.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chính vì vậy, trong chăn nuôi hiện đại, nguồn nước uống của gà
              thường được xử lý và kiểm soát chặt chẽ để đảm bảo an toàn sinh
              học cho đàn gia cầm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Nước uống ảnh hưởng đến cấu trúc trứng như thế nào?{' '}
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phần lớn khối lượng của trứng là nước, đặc biệt lòng trắng trứng
              chứa đến khoảng <span className="font-semibold">85-90% nước</span>
              . Vì vậy, nước đóng vai trò quan trọng trong việc hình thành cấu
              trúc và độ ổn định của trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi gà được cung cấp nguồn nước sạch và ổn định:{' '}
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Lòng trắng trứng có độ sánh tốt hơn</li>
              <li>
                Quá trình vận chuyển khoáng chất để hình thành vỏ trứng diễn ra
                hiệu quả hơn
              </li>
              <li>Chất lượng trứng đồng đều hơn theo thời gian</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container19}
                alt="Nước uống của gà có thật sự ảnh hưởng đến chất lượng trứng? - Hình 2"
                priority
                height={300}
                width={576}
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, nếu nguồn nước bị ô nhiễm hoặc thiếu ổn định, quá trình
              chuyển hóa dinh dưỡng có thể bị ảnh hưởng, từ đó tác động đến cấu
              trúc và giá trị dinh dưỡng của trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Hệ thống xử lý nước trong chăn nuôi hiện đại
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để đảm bảo sức khỏe đàn gà và chất lượng trứng ổn định, nhiều mô
              hình chăn nuôi hiện đại áp dụng các hệ thống xử lý nước tiên tiến
              trước khi đưa vào sử dụng.
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Rối loạn tiêu hóa</li>
              <li>Suy giảm hệ miễn dịch</li>
              <li>Giảm khả năng hấp thu dinh dưỡng</li>
              <li>Tăng nguy cơ bệnh tật trong đàn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại <span className="font-bold">Mebi Farm</span>, nước uống của gà
              được xử lý bằng{' '}
              <span className="font-bold italic">
                hệ thống lọc công nghệ UF (Ultrafiltration)
              </span>
              . Công nghệ này giúp{' '}
              <span className="font-bold">
                loại bỏ tạp chất, vi khuẩn và các yếu tố gây hại trong nguồn
                nước
              </span>
              , đồng thời{' '}
              <span className="font-bold">
                giữ lại các khoáng chất cần thiết cho cơ thể gà
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ đó, nguồn nước sau xử lý vừa đảm bảo{' '}
              <span className="font-bold">độ tinh khiết</span>, vừa cung cấp{' '}
              <span className="font-bold">
                những khoáng chất quan trọng hỗ trợ quá trình trao đổi chất và
                hấp thu dinh dưỡng của đàn gà
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc kiểm soát chất lượng nước uống không chỉ giúp đàn gà khỏe
              mạnh hơn mà còn góp phần duy trì sự ổn định của quá trình tạo
              trứng và chất lượng trứng theo thời gian.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong chăn nuôi gà đẻ trứng, nước uống không chỉ đơn giản là yếu
              tố giúp gà giải khát mà còn đóng vai trò quan trọng trong nhiều
              quá trình sinh học của cơ thể.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nguồn nước sạch và ổn định giúp:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm font-medium md:text-base">
              <li>Hỗ trợ quá trình tiêu hóa và hấp thu dinh dưỡng</li>
              <li>Duy trì sức khỏe đàn gà</li>
              <li>Góp phần đảm bảo cấu trúc và chất lượng trứng</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vì vậy, bên cạnh thức ăn và môi trường nuôi, việc kiểm soát chất
              lượng nước uống cũng là một yếu tố quan trọng trong hệ thống sản
              xuất trứng hiện đại.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content19
