'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content45 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 45)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container45.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng gà có giàu sắt không? Lợi ích của trứng gà đối với người thiếu sắt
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
                Tháng 12 17, 2025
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
              Sắt thường gợi nhắc đến thịt đỏ hay các loại rau xanh đậm, nhưng
              thực tế trứng gà cũng là một nguồn cung cấp tự nhiên, dễ tìm, dễ
              chế biến và phù hợp với hầu hết mọi gia đình.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc bổ sung trứng gà đúng cách mỗi ngày có thể giúp hỗ trợ nhu
              cầu sắt và duy trì năng lượng cho cơ thể.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao sắt quan trọng với cơ thể?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sắt là khoáng chất thiết yếu, cần được bổ sung đều đặn thông qua
              chế độ ăn uống hằng ngày. Khoáng chất này tham gia vào nhiều chức
              năng quan trọng như vận chuyển oxy trong máu, dự trữ oxy trong cơ
              bắp, hỗ trợ sản xuất năng lượng và tăng cường hệ miễn dịch.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, sắt còn đóng vai trò trong quá trình tăng trưởng và góp
              phần duy trì sức khỏe tinh thần ổn định.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi cơ thể không được cung cấp đủ sắt, bạn có thể cảm thấy mệt
              mỏi kéo dài, suy nhược, chóng mặt, tay chân lạnh hoặc khó tập
              trung trong sinh hoạt hằng ngày.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container45}
                alt="Trứng gà có bao nhiêu sắt? Bí quyết bổ sung sắt tự nhiên mỗi ngày - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà chứa bao nhiêu sắt?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo các nghiên cứu dinh dưỡng, một khẩu phần gồm 2 quả trứng gà
              khoảng 60g mỗi quả cung cấp khoảng 1,7mg sắt.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lượng này tương đương khoảng 14% nhu cầu sắt khuyến nghị cho
              người trưởng thành và gần 18% đối với trẻ em từ 9 đến 13 tuổi.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phần lớn lượng sắt trong trứng tập trung ở lòng đỏ, nơi chứa
              nhiều dưỡng chất quan trọng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà đặc biệt ở chỗ chứa cả hai dạng sắt là sắt heme và sắt
              non-heme, giúp trở thành thực phẩm bổ sung sắt linh hoạt trong
              chế độ ăn hằng ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Khả năng hấp thu sắt từ trứng gà
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khoảng 3 đến 4% lượng sắt trong trứng được cơ thể hấp thu, đây là
              mức phổ biến đối với nhiều thực phẩm chứa sắt.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nguyên nhân là do lòng đỏ trứng chứa một hợp chất tự nhiên làm
              giảm phần nào khả năng hấp thu sắt. Tuy nhiên điều này không làm
              giảm giá trị dinh dưỡng của trứng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bạn hoàn toàn có thể tăng khả năng hấp thu sắt từ trứng bằng cách
              kết hợp trứng với thực phẩm giàu vitamin C như cà chua, ớt
              chuông, rau xanh hoặc nước cam.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Đối tượng nên được bổ sung trứng gà mỗi ngày
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là lựa chọn phù hợp cho nhiều đối tượng như người thường
              xuyên mệt mỏi, người ăn uống không đều, phụ nữ, trẻ em trong độ
              tuổi phát triển hoặc những người muốn duy trì chế độ ăn cân bằng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với ưu điểm dễ chế biến, giá trị dinh dưỡng cao và dễ kết hợp
              cùng nhiều thực phẩm khác, trứng gà giúp bổ sung sắt một cách tự
              nhiên, an toàn và tiện lợi.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri2Container45}
                alt="Trứng gà có bao nhiêu sắt? Bí quyết bổ sung sắt tự nhiên mỗi ngày - Hình 2"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà – thực phẩm bổ sung sắt dễ áp dụng mỗi ngày
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bên cạnh sắt, trứng gà còn cung cấp protein chất lượng cao,
              omega-3, chất chống oxy hóa cùng nhiều vitamin và khoáng chất
              thiết yếu.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi được sử dụng trong chế độ ăn đa dạng, kết hợp với rau xanh,
              trái cây và ngũ cốc nguyên hạt, trứng gà không chỉ hỗ trợ bổ sung
              sắt mà còn góp phần nâng cao sức khỏe tổng thể cho cả gia đình.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bổ sung sắt đúng cách mỗi ngày không cần quá phức tạp. Chỉ với
              trứng gà chất lượng, dễ chế biến và giàu dưỡng chất, cả gia đình
              đã có thể chủ động chăm sóc sức khỏe một cách tự nhiên và bền
              vững.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt, việc lựa chọn trứng có nguồn gốc rõ ràng, được kiểm
              soát chất lượng nghiêm ngặt sẽ giúp tối ưu giá trị dinh dưỡng và
              sự an tâm khi sử dụng lâu dài.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg của Mebi Farm được tuyển chọn kỹ lưỡng, sản xuất theo
              quy trình an toàn, giữ trọn giá trị dinh dưỡng tự nhiên của trứng
              gà từ sắt, protein đến các vi chất thiết yếu.
            </p>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri3Container45}
                alt="Trứng gà có bao nhiêu sắt? Bí quyết bổ sung sắt tự nhiên mỗi ngày - Hình 3"
                priority
                width={576}
                height={324}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy để Pinky Egg – Mebi Farm đồng hành cùng bữa ăn mỗi ngày, giúp
              bạn chăm sóc sức khỏe cho cả gia đình một cách đơn giản, an toàn
              và bền vững.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content45
