'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content28 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 10)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container28.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Vì sao ăn trứng đều giúp hỗ trợ ngủ ngon và giảm căng thẳng?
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
                Tháng 1 28, 2026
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người thắc mắc liệu ăn trứng giúp ngủ ngon có đúng
              không, đặc biệt trong bối cảnh căng thẳng và mất ngủ ngày càng phổ
              biến. Bên cạnh việc điều chỉnh sinh hoạt, dinh dưỡng hằng ngày cũng
              đóng vai trò quan trọng trong việc giúp hệ thần kinh thư giãn và
              cải thiện chất lượng giấc ngủ.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà – một thực phẩm quen thuộc trong bữa ăn gia đình – không
              chỉ cung cấp năng lượng mà còn mang lại nhiều lợi ích tích cực cho
              hệ thần kinh và giấc ngủ, nếu được sử dụng đều đặn và đúng cách.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng gà hỗ trợ hệ thần kinh như thế nào?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà chứa tryptophan, một
              axit amin thiết yếu tham gia vào quá trình hình thành các chất dẫn
              truyền thần kinh liên quan đến cảm giác thư giãn và chu kỳ ngủ –
              thức. Khi cơ thể được bổ sung tryptophan từ thực phẩm tự nhiên, hệ
              thần kinh có xu hướng dịu lại, giảm căng thẳng và dễ đi vào trạng
              thái nghỉ ngơi hơn.
            </p>
          </div>

          <Image
            src={appImages.nutri1Container28}
            alt="Vì sao ăn trứng đều giúp hỗ trợ ngủ ngon và giảm căng thẳng?"
            width={576}
            height={324}
            className=""
          />

          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bên cạnh đó, trứng gà còn giàu{' '}
              vitamin nhóm B và{' '}
              choline – những dưỡng chất cần
              thiết cho hoạt động ổn định của não bộ. Vitamin nhóm B hỗ trợ giảm
              mệt mỏi và giúp cơ thể thích nghi tốt hơn với áp lực tinh thần kéo
              dài.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong khi đó, choline tham gia vào quá trình sản sinh{' '}
              acetylcholine, một chất dẫn
              truyền thần kinh quan trọng liên quan đến trí nhớ, cảm xúc và các
              giai đoạn giấc ngủ sâu. Nhờ vậy, trứng gà có thể góp phần cải thiện
              chất lượng giấc ngủ một cách tự nhiên.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao ăn trứng đều đặn lại hỗ trợ giấc ngủ?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không giống các biện pháp tức thời, dinh dưỡng tác động đến hệ thần
              kinh theo hướng{' '}
              tích lũy và bền vững. Việc ăn
              trứng đều đặn giúp cung cấp dưỡng chất ổn định cho não bộ, hỗ trợ
              cân bằng cảm xúc và giảm dần căng thẳng kéo dài.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, protein chất lượng cao trong trứng còn giúp{' '}
              ổn định năng lượng về đêm, hạn
              chế cảm giác đói hoặc uể oải khiến giấc ngủ bị gián đoạn.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Ăn trứng thế nào để hỗ trợ giấc ngủ tốt hơn?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nên ưu tiên các cách chế biến đơn giản như trứng luộc hoặc trứng
              hấp để bữa ăn nhẹ bụng, dễ tiêu hơn vào buổi tối. Tránh ăn trứng
              chiên nhiều dầu mỡ và chỉ nên ăn{' '}
              1 quả, trước giờ ngủ khoảng{' '}
              2–3 tiếng.
            </p>
          </div>
          <div className="flex justify-center">
            <Image
              src={appImages.nutri2Container28}
              alt="Vì sao ăn trứng đều giúp hỗ trợ ngủ ngon và giảm căng thẳng?"
              width={400}
              height={400}
              className="overflow-hidden"
            />
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bên cạnh cách chế biến,{' '}
              chất lượng trứng cũng là yếu tố
              quan trọng. Trứng tươi, sạch và ít mùi tanh giúp bữa ăn cuối ngày
              trở nên nhẹ nhàng và dễ chịu hơn.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với trứng gà Pinky Egg của Mebi Farm,
              quy trình chăn nuôi và kiểm soát chất lượng nghiêm ngặt giúp trứng
              giữ được độ tươi cao, lòng đỏ đậm màu và vị béo nhẹ tự nhiên – rất
              phù hợp cho những bữa ăn giúp cơ thể thư giãn.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Giấc ngủ ngon không chỉ đến từ việc ngủ đúng giờ mà còn bắt đầu từ
              những lựa chọn dinh dưỡng hằng ngày. Trứng gà, khi được sử dụng đều
              đặn và đúng cách, có thể hỗ trợ hệ thần kinh hoạt động ổn định hơn,
              giúp cơ thể bớt căng thẳng và ngủ sâu hơn mỗi đêm.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6 italic">
              Bài viết có tham khảo thông tin từ các nguồn dinh dưỡng uy tín.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer >
  )
}

export default Content28