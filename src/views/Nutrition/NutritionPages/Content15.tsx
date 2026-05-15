'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content15 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 15);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog36Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            7 yếu tố quyết định chất lượng của một quả trứng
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi chọn trứng, điều người tiêu dùng quan tâm nhất rất đơn giản:
              trứng có tươi không, có ngon không và chất lượng có ổn định hay
              không.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, để tạo ra những quả trứng đạt chất lượng ổn định
              mỗi ngày, đàn gà được chăm sóc trong một hệ thống kiểm soát chặt
              chẽ từ đầu đến cuối.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ đó, trứng luôn giữ được những đặc điểm dễ nhận thấy:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Vỏ trứng chắc, ít nứt vỡ</li>
              <li>Lòng trắng sánh, không bị loãng</li>
              <li>Lòng đỏ tròn, màu sắc tự nhiên</li>
              <li>Chất lượng đồng đều giữa các quả trứng</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đằng sau những đặc điểm này là nhiều yếu tố được kiểm soát liên
              tục trong quá trình chăn nuôi.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Điều gì quyết định chất lượng của một quả trứng?
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              1. Gà được nuôi tốt ngay từ giai đoạn đầu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trước khi bắt đầu đẻ trứng, gà cần được phát triển trong điều kiện
              phù hợp để hoàn thiện cơ thể.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi giai đoạn này được chăm sóc tốt, đàn gà sẽ phát triển đồng
              đều, bắt đầu đẻ đúng thời điểm và duy trì chất lượng trứng ổn định
              hơn trong suốt chu kỳ.
            </p>
            <Image
              src={appImages.blog36Image1}
              alt="7 yếu tố quyết định chất lượng của một quả trứng - Hình 1"
              className="rounded-md"
              // height={380}
              // width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              2. Sức khỏe đàn gà trong quá trình đẻ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một đàn gà khỏe mạnh sẽ ăn tốt, hấp thu dinh dưỡng hiệu quả và duy
              trì chu kỳ đẻ đều đặn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi sức khỏe không ổn định, chất lượng trứng có thể bị ảnh hưởng
              như vỏ mỏng, lòng trắng loãng hoặc sản lượng giảm.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              3. Khẩu phần dinh dưỡng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các thành phần của trứng được hình thành từ dưỡng chất mà gà hấp
              thu mỗi ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một khẩu phần ăn cân đối sẽ giúp cải thiện độ chắc của vỏ trứng,
              độ sánh của lòng trắng và cấu trúc của lòng đỏ. Vì vậy, dinh dưỡng
              luôn là yếu tố được kiểm soát chặt chẽ trong chăn nuôi hiện đại.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              4. Chất lượng nước uống
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nước đóng vai trò quan trọng trong quá trình tiêu hóa và trao đổi
              chất của gà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi nguồn nước sạch và ổn định, gà sẽ hấp thu dinh dưỡng tốt hơn,
              từ đó giúp duy trì chất lượng trứng.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              5. Môi trường nuôi và mức độ ổn định
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Môi trường sống ảnh hưởng trực tiếp đến trạng thái sinh lý của gà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi nhiệt độ, ánh sáng và không khí được duy trì ổn định, gà sẽ ít
              bị tác động tiêu cực và duy trì năng suất tốt hơn. Ngược lại, môi
              trường không ổn định có thể làm giảm chất lượng trứng.
            </p>
            <Image
              src={appImages.blog36Image2}
              alt="7 yếu tố quyết định chất lượng của một quả trứng - Hình 2"
              className="rounded-md"
              // height={380}
              // width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              6. Hệ thống an toàn sinh học
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              An toàn sinh học giúp hạn chế mầm bệnh xâm nhập vào trang trại và
              bảo vệ sức khỏe đàn gà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc kiểm soát người ra vào, vệ sinh khu vực chăn nuôi và quản lý
              nguồn nước, thức ăn giúp giảm rủi ro bệnh tật và giữ cho đàn gà
              luôn khỏe mạnh.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              7. Quy trình thu hoạch và bảo quản
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi trứng được thu hoạch, cách xử lý và bảo quản có ảnh hưởng
              lớn đến độ tươi.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trứng được thu gom, làm sạch và bảo quản trong điều kiện phù
              hợp, chất lượng sẽ được giữ ổn định cho đến khi đến tay người tiêu
              dùng.
            </p>
            <Image
              src={appImages.blog36Image3}
              alt="7 yếu tố quyết định chất lượng của một quả trứng - Hình 3"
              className="rounded-md"
              // height={380}
              // width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chất lượng của một quả trứng không chỉ phụ thuộc vào một yếu tố
              riêng lẻ mà là kết quả của toàn bộ quá trình chăm sóc và kiểm soát
              trong chăn nuôi.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Từ việc nuôi gà, dinh dưỡng, môi trường sống đến quy trình thu
              hoạch và bảo quản, tất cả đều góp phần tạo nên những quả trứng có
              chất lượng ổn định.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, các yếu tố này được kiểm soát đồng bộ trong hệ
              thống chăn nuôi hiện đại nhằm đảm bảo mỗi quả trứng luôn đạt tiêu
              chuẩn chất lượng và độ tin cậy cho người sử dụng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content15
