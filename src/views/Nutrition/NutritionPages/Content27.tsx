'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content27 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 27)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container27.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Ăn trứng gà có tốt cho người cần kiểm soát đường huyết?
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
                Tháng 02 03, 2026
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
              Trứng gà là thực phẩm quen thuộc trong bữa ăn hằng ngày, không chỉ
              giàu dinh dưỡng mà còn được nhiều tài liệu dinh dưỡng ghi nhận là{' '}
              <span className="font-bold">
                có thể hỗ trợ cho việc kiểm soát đường huyết
              </span>
              . Điều này đặc biệt quan trọng với những người ăn kiêng, eat clean
              hoặc cần duy trì đường huyết ổn định lâu dài.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc hiểu đúng vai trò của trứng gà sẽ giúp xây dựng chế độ ăn
              lành mạnh và phù hợp hơn cho sức khỏe.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà có làm tăng đường huyết không?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là thực phẩm{' '}
              <span className="font-bold">hầu như không chứa carbohydrate</span>
              , vì vậy{' '}
              <span className="font-bold">
                ít ảnh hưởng trực tiếp đến đường huyết sau ăn
              </span>
              . Do đó, trứng thường được xem là lựa chọn phù hợp trong các bữa
              ăn cần kiểm soát đường huyết.
            </p>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container27}
                alt="Ăn trứng gà có tốt cho người cần kiểm soát đường huyết? - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo các tài liệu dinh dưỡng,{' '}
              <span className="font-bold">
                khi trứng được bổ sung vào bữa ăn cân bằng
              </span>
              , đặc biệt là bữa ăn có carbohydrate, protein từ trứng có thể góp
              phần giúp{' '}
              <span className="font-bold">đường huyết sau ăn ổn định hơn </span>
              so với các bữa ăn giàu tinh bột nhưng thiếu protein.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng gà giúp hỗ trợ ổn định đường huyết?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà chứa{' '}
              <span className="font-bold">protein chất lượng cao</span> , có tác
              dụng làm chậm quá trình tiêu hóa và hấp thu carbohydrate. Khi
              carbohydrate được hấp thu từ từ, đường huyết sẽ tăng chậm và ổn
              định hơn, hạn chế tình trạng tăng đường huyết đột ngột sau bữa ăn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bên cạnh đó, một số nghiên cứu dinh dưỡng uy tín cho thấy việc bổ
              sung trứng hợp lý trong khẩu phần ăn có thể giúp hỗ trợ cải thiện
              đáp ứng <span className="font-bold">insulin</span>- hormone đóng
              vai trò quan trọng trong việc điều chỉnh đường huyết, đặc biệt ở
              người tiền tiểu đường hoặc tiểu đường type 2.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container27}
                alt="Ăn trứng gà có tốt cho người cần kiểm soát đường huyết? - Hình 2"
                width={400}
                height={400}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài protein, trứng gà còn cung cấp{' '}
              <span className="font-bold">choline và vitamin D</span> - những
              dưỡng chất tham gia vào quá trình chuyển hóa và hỗ trợ chức năng
              gan. Gan là cơ quan quan trọng trong việc điều hòa đường huyết, vì
              vậy việc bổ sung các vi chất này có ý nghĩa tích cực cho sức khỏe
              chuyển hóa lâu dài.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà phù hợp với những ai?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ đặc tính ít ảnh hưởng đến đường huyết, trứng gà phù hợp với:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Người cần{' '}
                <span className="font-bold">kiểm soát đường huyết</span>
              </li>
              <li>
                Người ăn theo chế độ{' '}
                <span className="font-bold">eat clean, low-carb</span>
              </li>
              <li>Người muốn duy trì năng lượng ổn định trong ngày</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Ăn trứng thế nào để hỗ trợ kiểm soát đường huyết tốt hơn?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để trứng gà phát huy tốt lợi ích, nên:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Ưu tiên các cách chế biến{' '}
                <span className="font-bold">đơn giản, ít dầu mỡ</span> như trứng
                luộc, trứng hấp
              </li>
              <li>
                Hạn chế ăn trứng chiên ngập dầu hoặc kết hợp với nhiều tinh bột
                tinh chế
              </li>
              <li>
                Ăn trứng với <span className="font-bold">lượng vừa phải</span>,
                kết hợp cùng rau xanh và thực phẩm giàu chất xơ
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài protein, trứng gà còn cung cấp{' '}
              <span className="font-bold">choline và vitamin D</span> - những
              dưỡng chất tham gia vào quá trình chuyển hóa và hỗ trợ chức năng
              gan. Gan là cơ quan quan trọng trong việc điều hòa đường huyết, vì
              vậy việc bổ sung các vi chất này có ý nghĩa tích cực cho sức khỏe
              chuyển hóa lâu dài.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Chất lượng trứng cũng là yếu tố quan trọng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bên cạnh cách ăn,{' '}
              <span className="font-bold">chất lượng trứng</span> ảnh hưởng trực
              tiếp đến giá trị dinh dưỡng của bữa ăn. Trứng tươi, sạch giúp cơ
              thể hấp thu dưỡng chất tốt hơn và an tâm khi sử dụng thường xuyên.
            </p>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container27}
                alt="Ăn trứng gà có tốt cho người cần kiểm soát đường huyết? - Hình 3"
                width={400}
                height={400}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với trứng gà Pinky Egg của Mebi Farm, quy trình chăn nuôi và kiểm
              soát chất lượng nghiêm ngặt giúp trứng giữ được độ tươi cao,
              protein chất lượng và vị béo nhẹ tự nhiên. Bên cạnh việc phù hợp
              với chế độ ăn kiểm soát đường huyết, trứng{' '}
              <span className="font-bold">Pinky Egg </span>
              còn{' '}
              <span className="font-bold">
                không sử dụng hormone tăng trưởng, không kháng sinh và không
                chất cấm
              </span>{' '}
              , phù hợp cho những bữa ăn cần chú trọng đến sức khỏe
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà không chỉ là thực phẩm giàu dinh dưỡng mà còn có thể góp
              phần hỗ trợ kiểm soát đường huyết khi được sử dụng đúng cách trong
              chế độ ăn cân bằng. Lựa chọn <strong>trứng gà sạch từ </strong>
              <span className="font-bold">Mebi Farm</span> là một bước đơn giản
              để xây dựng chế độ ăn lành mạnh và chăm sóc sức khỏe bền vững cho
              cả gia đình.
            </p>

            <div className="border-gray-100">
              <p className="text-sm italic leading-5 text-gray-500 md:text-base md:leading-6">
                Bài viết được tổng hợp từ các tài liệu và nghiên cứu dinh dưỡng
                uy tín
              </p>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content27
