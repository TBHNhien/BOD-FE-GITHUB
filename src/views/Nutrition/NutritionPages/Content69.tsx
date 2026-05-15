'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content69 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 69)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container63.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Ho ăn trứng gà được không? Trứng gà có gây đờm hoặc khiến ho nặng
            hơn không?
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
                Tháng 10 15, 2025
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
              <strong>Trứng gà</strong> là thực phẩm phổ biến, giàu dinh dưỡng
              và thường xuyên có mặt trong bữa ăn hằng ngày. Tuy nhiên, khi bị{' '}
              <strong>ho</strong>, nhiều người lo ngại rằng ăn trứng có thể làm
              tăng đờm hoặc khiến cơn ho kéo dài. Vậy thực sự{' '}
              <strong>bị ho có nên ăn trứng gà không</strong>? Hãy cùng tìm hiểu
              dưới góc nhìn khoa học để sử dụng trứng một cách an toàn và hiệu
              quả trong giai đoạn nhạy cảm này.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              1. Người bị ho có ăn được trứng gà không?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Câu trả lời là: <strong>Có thể ăn</strong>, nhưng{' '}
              <strong>phụ thuộc vào cơ địa và cách chế biến</strong>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo các chuyên gia dinh dưỡng,{' '}
              <strong>
                trứng không gây ho hoặc làm nặng thêm triệu chứng ở người khỏe
                mạnh, không dị ứng
              </strong>
              . Với người chỉ bị ho nhẹ, không có biểu hiện dị ứng với trứng thì
              hoàn toàn có thể sử dụng trứng trong khẩu phần ăn hàng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, người <strong>có cơ địa nhạy cảm</strong>,{' '}
              <strong>trẻ nhỏ</strong>, hoặc người{' '}
              <strong>từng dị ứng với trứng</strong> nên cẩn trọng. Ăn trứng
              sống, trứng chiên nhiều dầu mỡ, hoặc trứng để nguội có thể làm cổ
              họng bị kích ứng, gây khó chịu và làm ho trầm trọng hơn.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container63}
              alt="Ho ăn trứng gà được không? Trứng gà có gây đờm hoặc khiến ho nặng hơn không? - Hình 1"
              width={533}
              height={400}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              2. Trứng gà có gây đờm hoặc làm ho nặng hơn không?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số người cho rằng ăn trứng làm tăng đờm, nhưng hiện{' '}
              <strong>
                chưa có nghiên cứu khoa học nào chứng minh điều này
              </strong>
              . Một số điểm cần lưu ý:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Trứng không trực tiếp gây tiết đờm</strong>. Cảm giác
                đờm nhiều hơn sau khi ăn có thể do cổ họng bị kích ứng nhẹ ở
                người có cơ địa nhạy cảm, chứ không phải do bản thân trứng.
              </li>
              <li>
                <strong>Đờm thường là biểu hiện của bệnh lý hô hấp</strong>, như
                viêm họng, viêm phế quản, cảm lạnh,... chứ không do thực phẩm
                thông thường gây ra.
              </li>
              <li>
                <strong>Cách chế biến</strong> mới là yếu tố quan trọng: trứng
                rán nhiều dầu, trứng sống, hoặc món nguội có thể khiến tình
                trạng ho khó chịu hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Image
              src={appImages.nutri2Container69}
              alt="Ho ăn trứng gà được không? Trứng gà có gây đờm hoặc khiến ho nặng hơn không? - Hình 2"
              width={275}
              height={183}
              className="rounded-lg shadow-sm"
            />
            <span className="text-xs italic text-gray-500">
              Trứng ốp la nhiều dầu mỡ có thể gây kích ứng niêm mạc cổ họng
            </span>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              3. Lợi ích dinh dưỡng của trứng gà khi đang ho
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là nguồn cung cấp dinh dưỡng phong phú, đặc biệt phù hợp
              cho người đang mệt mỏi, kém ăn vì bị ho:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Giàu protein dễ hấp thu</strong>: Hỗ trợ phục hồi mô hô
                hấp, nâng cao thể trạng.
              </li>
              <li>
                <strong>Cung cấp vitamin và khoáng chất</strong> như vitamin A,
                B2, B12, D, sắt, kẽm,... giúp tăng sức đề kháng.
              </li>
              <li>
                <strong>Choline trong lòng đỏ</strong> hỗ trợ tái tạo tế bào,
                kích thích sản xuất kháng thể – rất cần thiết để chống lại tác
                nhân gây ho.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt,{' '}
              <strong>trứng luộc, hấp hoặc chế biến thành món nóng</strong> như
              cháo trứng, súp trứng rất phù hợp cho người ho vì dễ tiêu hóa,
              không gây kích ứng cổ họng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              4. Khi nào nên hạn chế ăn trứng khi ho?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dù bổ dưỡng, trứng vẫn cần được <strong>sử dụng đúng cách</strong>{' '}
              để tránh phản tác dụng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Người bị dị ứng với trứng</strong>: Có thể gây phản ứng
                như ho, nổi mẩn, ngứa họng,...
              </li>
              <li>
                <strong>Trứng chiên nhiều dầu mỡ</strong>: Dễ làm cổ họng bị
                kích ứng, tăng đờm.
              </li>
              <li>
                <strong>Trứng sống hoặc chưa chín kỹ</strong>: Có thể gây lạnh
                bụng, khó tiêu – đặc biệt ở trẻ nhỏ và người cao tuổi.
              </li>
              <li>
                <strong>Người bị ho nhiều đờm, khó tiêu</strong>: Nên hạn chế ăn
                trứng trong ngày để tránh cảm giác đầy bụng.
              </li>
            </ul>
          </div>

          <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
            5. Cách ăn trứng gà đúng cách khi bị ho
          </h3>
          <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
            <li>
              <strong>Ưu tiên món dễ tiêu, giữ ấm cơ thể</strong>: Cháo trứng,
              súp trứng, trứng luộc hoặc hấp.
            </li>
            <li>
              <strong>
                Tránh trứng sống, trứng nguội hoặc chiên nhiều dầu
              </strong>
              .
            </li>
            <li>
              <strong>Kết hợp với thực phẩm hỗ trợ hồi phục</strong>:
              <ul className="list-circle ml-5 mt-1 list-inside">
                <li>Gừng, hành lá: Giữ ấm cơ thể, giảm ho.</li>
                <li>
                  Rau xanh, trái cây giàu vitamin C (cam, bưởi, ổi…): Tăng sức
                  đề kháng.
                </li>
              </ul>
            </li>
            <li>
              <strong>Liều lượng khuyến nghị</strong>:
              <ul className="list-circle ml-5 mt-1 list-inside">
                <li>Người lớn: 1–2 quả/ngày.</li>
                <li>Trẻ 1–3 tuổi: ½–1 quả/ngày.</li>
                <li>Trẻ trên 3 tuổi: Tối đa 1 quả/ngày.</li>
              </ul>
            </li>
          </ul>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              6. Gợi ý món ăn từ trứng cho người bị ho
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Cháo trứng gà gừng hành</strong>: Dễ tiêu, làm ấm cơ
                thể, giảm ngứa cổ.
              </li>
              <li>
                <strong>Súp trứng nấm</strong>: Mềm, dễ nuốt, bổ dưỡng.
              </li>
              <li>
                <strong>Trứng hấp rau củ</strong>: Nhiều chất xơ, hỗ trợ tiêu
                hóa.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Kết luận: Bị ho có nên ăn trứng gà không?
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Có</strong>, nếu bạn <strong>không bị dị ứng</strong> và
              biết <strong>chế biến đúng cách</strong>. Trứng là thực phẩm giàu
              dưỡng chất, hỗ trợ hồi phục khi bị ho. Tuy nhiên, cần{' '}
              <strong>
                tránh ăn trứng sống, chiên dầu hoặc kết hợp với thực phẩm lạnh
              </strong>
              , vì có thể khiến tình trạng trở nên khó chịu hơn.
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Để an toàn, hãy lắng nghe cơ thể và điều chỉnh khẩu phần phù hợp.
              Nếu các triệu chứng ho không cải thiện, đừng tự ý dùng thuốc mà
              nên tham khảo ý kiến bác sĩ chuyên môn.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content69
