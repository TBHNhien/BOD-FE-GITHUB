'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content18 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 18)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutriBanner18.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Không chỉ dinh dưỡng, môi trường sống cũng là yếu tố quan trọng
            quyết định chất lượng trứng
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
                Tháng 3 12, 2026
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
              Tại Mebi Farm, đàn gà không chỉ được nuôi để đẻ trứng - mà đang
              <span className="font-bold">
                {' '}
                sống trong một môi trường sống ổn định, thoải mái và gần như
                không có stress
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các &ldquo;cô gà&rdquo; được chăm sóc trong điều kiện nhiệt độ phù
              hợp, không khí thông thoáng, chuồng trại luôn sạch sẽ. Khẩu phần
              ăn hoàn toàn từ thực vật như bắp, đậu nành và các nguồn đạm thực
              vật giúp hệ tiêu hóa ổn định hơn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt, môi trường nuôi được duy trì yên tĩnh với những âm thanh
              nhẹ nhàng, giúp đàn gà giữ trạng thái thư giãn tự nhiên mỗi ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một đàn gà{' '}
              <span className="font-bold">
                ăn tốt - sống ổn định - ít áp lực
              </span>{' '}
              chính là nền tảng để tạo ra những quả trứng chất lượng.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container18}
              alt="Không chỉ dinh dưỡng, môi trường sống cũng là yếu tố quan trọng
              quyết định chất lượng trứng - Hình 1"
              priority
              width={576}
              height={324}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Khi gà không bị stress, trứng sẽ tốt hơn như thế nào?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi gà sống trong môi trường ổn định và thoải mái, cơ thể sẽ tập
              trung vào quá trình tạo trứng một cách tự nhiên và hiệu quả hơn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ đó, trứng đạt được chất lượng đồng đều:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Vỏ trứng chắc và dày hơn</span>, ít
                nứt vỡ
              </li>
              <li>Lòng trắng sánh và giữ được độ tươi lâu</li>
              <li>Lòng đỏ tròn, màu sắc tự nhiên</li>
              <li>Giá trị dinh dưỡng ổn định qua từng quả trứng</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là những yếu tố mà người tiêu dùng có thể cảm nhận rõ khi sử
              dụng trứng mỗi ngày.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao Mebi Farm chú trọng “môi trường sống” cho gà?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong chăn nuôi hiện đại, chất lượng trứng không chỉ đến từ thức
              ăn mà còn đến từ
              <span className="font-bold">
                qcách chăm sóc và môi trường sống của đàn gà
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, mọi yếu tố đều được kiểm soát để hạn chế tối đa các
              tác nhân gây stress:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Nhiệt độ được duy trì ổn định</li>
              <li>Hệ thống thông gió giúp không khí luôn trong lành</li>
              <li>Ánh sáng được điều chỉnh phù hợp</li>
              <li>Mật độ nuôi hợp lý, không gây áp lực cho gà</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container18}
                alt="Không chỉ dinh dưỡng, môi trường sống cũng là yếu tố quan trọng
                quyết định chất lượng trứng - Hình 2"
                priority
                height={324}
                width={576}
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những điều này giúp đàn gà duy trì trạng thái khỏe mạnh và ổn định
              trong suốt quá trình sinh trưởng và đẻ trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Điều gì xảy ra nếu gà bị stress?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, khi gà sống trong môi trường không ổn định, dễ bị tác
              động bởi nhiệt độ, tiếng ồn hoặc thay đổi đột ngột, cơ thể sẽ phải
              “ưu tiên thích nghi” thay vì tạo trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều này có thể dẫn đến:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Gà đẻ ít hơn hoặc gián đoạn chu kỳ đẻ</li>
              <li>Vỏ trứng mỏng, dễ nứt</li>
              <li>Lòng trắng loãng hơn</li>
              <li>Chất lượng trứng không còn đồng đều</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vì vậy, việc giữ cho đàn gà{' '}
              <span className="font-bold">
                luôn trong trạng thái ổn định và ít stress
              </span>{' '}
              là yếu tố then chốt để đảm bảo chất lượng trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng ngon không chỉ đến từ dinh dưỡng, mà còn đến từ{' '}
              <span className="font-bold">
                cách đàn gà được chăm sóc mỗi ngày
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, chúng tôi xây dựng môi trường nuôi nơi gà được ăn
              uống cân đối, sống trong điều kiện ổn định và hạn chế tối đa
              stress.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chính điều đó giúp mỗi quả trứng được tạo ra luôn đạt chất lượng
              tốt, đồng đều và đáng tin cậy cho bữa ăn hàng ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content18
