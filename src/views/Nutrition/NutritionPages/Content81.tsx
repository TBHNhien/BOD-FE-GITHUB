'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content81 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 81)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container81.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Những Hiểu Lầm Phổ Biến Về Trứng Gà: Sự Thật Bạn Nên Biết!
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
                Tháng 09 22, 2025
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
              Trứng gà là một trong những thực phẩm quen thuộc và giàu dinh
              dưỡng. Tuy nhiên, quanh quả trứng nhỏ bé này lại có không ít hiểu
              lầm phổ biến, ảnh hưởng đến cách sử dụng và sức khỏe người tiêu
              dùng. Dưới đây là những hiểu lầm thường gặp và những sự thật bạn
              nên biết.
            </p>
          </div>

          {/* Phần I */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              I. Hiểu Lầm Về Giá Trị Dinh Dưỡng & Độ An Toàn
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Trứng sống tốt hơn trứng chín?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người tin rằng ăn trứng sống giữ được trọn vẹn chất dinh
              dưỡng. Tuy nhiên, điều này{' '}
              <span className="font-bold">không chính xác</span>.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng sống chứa <span className="font-bold">avidin</span>, một
                loại protein ức chế hấp thụ{' '}
                <span className="font-bold">biotin (vitamin B7)</span> – cần
                thiết cho tóc, da và chuyển hóa năng lượng.
              </li>
              <li>
                Nguy hiểm hơn, trứng sống có nguy cơ chứa{' '}
                <span className="font-bold">vi khuẩn Salmonella</span>, gây ngộ
                độc thực phẩm nghiêm trọng.
              </li>
            </ul>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              <span className="font-bold">Lời khuyên</span>: Hãy nấu chín trứng
              trước khi ăn để đảm bảo an toàn và hấp thu tối đa dinh dưỡng.
            </p>

            <div className="flex w-full justify-center py-4">
              <Image
                src={appImages.nutri1Container81}
                alt="Trứng Pinky sau khi đã luộc - Hình 1"
                width={500}
                height={365}
                className="rounded-lg"
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Đốm máu trong trứng là trứng đã thụ tinh?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thực tế, đốm máu là do{' '}
              <span className="font-bold">một mạch máu nhỏ bị vỡ</span> trong
              quá trình hình thành trứng, hoàn toàn{' '}
              <span className="font-bold">
                không liên quan đến việc thụ tinh
              </span>
              . Đây là hiện tượng tự nhiên và trứng vẫn{' '}
              <span className="font-bold">có thể ăn được bình thường</span> nếu
              không có mùi lạ hoặc dấu hiệu hư hỏng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Trứng sẫm màu bổ hơn trứng trắng?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Màu sắc của vỏ trứng (trắng, nâu, xanh…) là do{' '}
              <span className="font-bold">giống gà</span> quy định,{' '}
              <span className="font-bold">
                không liên quan đến giá trị dinh dưỡng
              </span>
              . Chất lượng trứng phụ thuộc vào{' '}
              <span className="font-bold">
                chế độ ăn uống và môi trường sống của gà mái
              </span>
              , chứ không phải màu vỏ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              II. Hiểu Lầm Về Cách Chế Biến & Bảo Quản Trứng
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Luộc trứng càng chín càng tốt?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Luộc trứng quá lâu sẽ tạo thành{' '}
              <span className="font-bold">hợp chất sắt sulfide</span> (vành xanh
              ở lòng đỏ), gây <span className="font-bold">khó tiêu hóa</span> và
              có thể ảnh hưởng đến khả năng hấp thụ sắt của cơ thể.
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              <span className="font-bold">Lời khuyên</span>: Luộc trứng vừa chín
              tới (khoảng 8–10 phút) là lựa chọn tối ưu.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              5. Hâm nóng trứng thừa sau khi để qua đêm?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng đã nấu chín để lâu có thể bị phân hủy protein và tạo điều
              kiện cho vi khuẩn phát triển. Việc hâm nóng không triệt tiêu được
              hết độc tố sinh ra, tiềm ẩn nguy cơ ngộ độc thực phẩm. Nên ăn
              trứng trong ngày và tránh để qua đêm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              III. Hiểu Lầm Về Thực Phẩm Kỵ Trứng
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              6. Trứng kỵ với đường, tỏi?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là quan niệm dân gian{' '}
              <span className="font-bold">
                không có căn cứ khoa học rõ ràng
              </span>
              . Các kết hợp như trứng + đường (làm bánh, nấu chè), hoặc trứng +
              tỏi trong món ăn là{' '}
              <span className="font-bold">an toàn và phổ biến</span>.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              7. Một số thực phẩm thực sự không nên ăn cùng trứng:
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Quả hồng</span>: chứa nhiều tanin,
                có thể kết hợp với protein trong trứng gây kết tủa khó tiêu hóa.
              </li>
              <li>
                <span className="font-bold">Thịt ngỗng, thịt thỏ</span>: dễ gây
                đầy bụng, rối loạn tiêu hóa khi ăn cùng trứng.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              IV. Những Lưu Ý Khi Ăn Trứng
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              8. Nên ăn cả lòng trắng và lòng đỏ
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lòng trắng chứa nhiều{' '}
                <span className="font-bold">protein & lecithin</span> – giúp
                chuyển hóa cholesterol.
              </li>
              <li>
                Lòng đỏ chứa{' '}
                <span className="font-bold">vitamin D, B12, choline</span> – rất
                quan trọng cho não và hệ thần kinh.
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              9. Trẻ nhỏ không nên ăn trứng quá sớm
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Hệ tiêu hóa của trẻ dưới 6 tháng còn yếu, ăn trứng sớm dễ gây
                đầy bụng, tiêu chảy, thậm chí dị ứng.
              </li>
              <li>
                Nên tham khảo ý kiến bác sĩ trước khi bổ sung trứng vào chế độ
                ăn dặm của bé.
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              10. Người mắc bệnh lý nên cẩn trọng
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Người có cholesterol cao, bệnh gan, sỏi mật, tim mạch, tiêu chảy
                nên hạn chế ăn trứng hoặc chỉ ăn lòng trắng.
              </li>
              <li>
                Tốt nhất nên tham khảo chuyên gia dinh dưỡng để có chế độ ăn phù
                hợp.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết Luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là{' '}
              <span className="font-bold">một thực phẩm bổ dưỡng</span>, nhưng
              cũng như bất kỳ thực phẩm nào khác, bạn cần{' '}
              <span className="font-bold">hiểu đúng và sử dụng đúng cách</span>.
              Hãy tránh những hiểu lầm phổ biến để tận dụng tối đa giá trị của
              trứng, đồng thời bảo vệ sức khỏe cho bản thân và gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content81
