'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content16 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 16)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog37Container2.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Gà hậu bị là gì? Vì sao giai đoạn này ảnh hưởng lâu dài đến chất
            lượng trứng?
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
              Khi nói đến chất lượng trứng, nhiều người thường chỉ quan tâm đến
              giai đoạn gà bắt đầu đẻ. Tuy nhiên, trong chăn nuôi gia cầm hiện
              đại, các chuyên gia lại đặc biệt chú trọng đến{' '}
              <span className="font-bold">
                giai đoạn trước khi gà đẻ – tức giai đoạn gà hậu bị
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là thời kỳ quyết định nền tảng sức khỏe, khả năng sinh sản và
              năng suất của gà trong suốt vòng đời đẻ trứng. Nếu giai đoạn này
              được quản lý tốt, đàn gà sẽ có sức đề kháng ổn định, tỷ lệ đẻ cao
              và chất lượng trứng đồng đều hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Gà hậu bị là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà hậu bị là những con gà mái được nuôi trong giai đoạn{' '}
              <span className="font-bold">
                từ khi còn nhỏ cho đến trước khi bắt đầu đẻ trứng
              </span>
              , thường kéo dài khoảng{' '}
              <span className="font-bold">16-18 tuần tuổi</span>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong thời gian này, cơ thể gà trải qua nhiều thay đổi quan trọng:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Hệ tiêu hóa hoàn thiện dần</li>
              <li>Khung xương và hệ cơ phát triển</li>
              <li>Hệ miễn dịch được hình thành và củng cố</li>
              <li>Cơ quan sinh sản bắt đầu phát triển</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Có thể nói, giai đoạn hậu bị giống như{' '}
              <span className="font-bold">nền móng của một tòa nhà</span>. Nền
              móng càng vững chắc, khả năng vận hành ổn định sau này càng cao.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog37Container2}
                alt="Gà hậu bị là gì? Vì sao giai đoạn này ảnh hưởng lâu dài đến chất lượng trứng? - Hình 1"
                priority
                width={400}
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một đàn gà hậu bị được chăm sóc tốt thường sẽ:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Bắt đầu đẻ đúng thời điểm</li>
              <li>Duy trì chu kỳ đẻ ổn định</li>
              <li>Cho trứng có kích thước và chất lượng đồng đều hơn</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Nếu giai đoạn hậu bị không được chuẩn bị tốt thì sao?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu giai đoạn hậu bị bị quản lý kém, những ảnh hưởng này có thể
              kéo dài suốt cả chu kỳ đẻ trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số vấn đề thường gặp bao gồm:
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Tỷ lệ đẻ thấp hoặc không ổn định
            </h3>{' '}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà phát triển không đồng đều sẽ dẫn đến việc bước vào giai đoạn đẻ
              trứng không cùng thời điểm. Điều này khiến sản lượng trứng của đàn
              gà biến động và khó kiểm soát.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Trứng nhỏ hoặc không đồng đều
            </h3>{' '}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu gà hậu bị không đạt trọng lượng chuẩn khi bước vào giai đoạn
              đẻ, kích thước trứng có thể nhỏ hơn và không ổn định.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Trứng nhỏ hoặc không đồng đều
            </h3>{' '}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Giai đoạn hậu bị là thời điểm hình thành khung xương và khả năng
              hấp thu khoáng chất. Nếu dinh dưỡng không cân đối, khả năng tạo vỏ
              trứng sau này cũng sẽ bị ảnh hưởng.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Sức đề kháng kém
            </h3>{' '}
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hệ miễn dịch của gà được hình thành chủ yếu trong giai đoạn đầu
              đời. Nếu môi trường nuôi không được kiểm soát tốt, gà dễ bị bệnh
              hơn khi bước vào thời kỳ đẻ trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Vì sao nói &quot;chất lượng đầu vào quyết định chất lượng đầu
              ra&quot;?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong chăn nuôi gia cầm, câu nói{' '}
              <span className="font-bold">
                &quot;chất lượng đầu vào quyết định chất lượng đầu ra&quot;
              </span>{' '}
              không chỉ là một nguyên tắc sản xuất mà còn là một quy luật sinh
              học.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một đàn gà hậu bị khỏe mạnh sẽ:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Bắt đầu đẻ đúng tuổi sinh lý</li>
              <li>Duy trì sản lượng trứng ổn định</li>
              <li>Cho trứng có chất lượng đồng đều</li>
              <li>Ít gặp các vấn đề về sức khỏe trong giai đoạn đẻ</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, nếu giai đoạn hậu bị không được chăm sóc đúng cách,
              những hạn chế ban đầu sẽ rất khó khắc phục ở các giai đoạn sau.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog37Container1}
                alt="Gà hậu bị là gì? Vì sao giai đoạn này ảnh hưởng lâu dài đến chất lượng trứng? - Hình 1"
                priority
                height={324}
                width={576}
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chính vì vậy, trong chăn nuôi hiện đại, giai đoạn hậu bị luôn được
              quản lý nghiêm ngặt từ dinh dưỡng, môi trường nuôi cho đến chương
              trình phòng bệnh. Đây được xem là bước chuẩn bị quan trọng để đàn
              gà bước vào giai đoạn đẻ trứng với thể trạng tốt nhất.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà hậu bị không tạo ra trứng, nhưng lại quyết định rất lớn đến
              chất lượng trứng sau này.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một đàn gà được chuẩn bị tốt ngay từ giai đoạn hậu bị sẽ có:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Sức khỏe ổn định</li>
              <li>Chu kỳ đẻ bền vững</li>
              <li>Chất lượng trứng đồng đều</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vì vậy, trong chăn nuôi trứng hiện đại, việc đầu tư vào giai đoạn
              hậu bị không chỉ nhằm tăng năng suất mà còn giúp đảm bảo chất
              lượng trứng lâu dài.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chính vì lý do đó, tại Mebi Farm, giai đoạn nuôi gà hậu bị được
              xem là bước nền quan trọng trong toàn bộ quy trình sản xuất trứng.
              Từ dinh dưỡng, môi trường nuôi đến chương trình quản lý đàn đều
              được kiểm soát chặt chẽ, nhằm giúp đàn gà phát triển khỏe mạnh
              trước khi bước vào giai đoạn đẻ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bởi phía sau những quả trứng chất lượng cao luôn là một quá trình
              chuẩn bị kỹ lưỡng ngay từ những ngày đầu của đàn gà.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content16
