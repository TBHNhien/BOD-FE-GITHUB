'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content55 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 55)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container55.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            5 Sự Thật Về Cholesterol Trong Trứng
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
                Tháng 12 30, 2025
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
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong những năm gần đây, câu hỏi{' '}
              <span className="font-bold">
                &quot;Ăn trứng có làm tăng cholesterol và gây bệnh tim mạch hay
                không?&quot;
              </span>{' '}
              đã trở thành chủ đề gây tranh luận trong cộng đồng dinh dưỡng.
              Trứng vốn được xem là thực phẩm giàu protein, vitamin và khoáng
              chất, nhưng cũng chứa cholesterol — khiến nhiều người lo ngại khi
              ăn hàng ngày. Vậy thực tế ăn trứng có thật sự gây hại cho tim
              mạch? Mebi Farm sẽ giúp bạn hiểu rõ hơn qua phân tích dưới đây.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Sự thật 1 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Thành phần dinh dưỡng nổi bật trong một quả trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng gà sạch (khoảng 50g) chứa lượng dinh dưỡng rất cân
              đối:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Protein:</span> ~6.3g – giúp xây
                dựng &amp; phục hồi mô cơ thể
              </li>
              <li>
                <span className="font-bold">Chất béo:</span> ~4.8g (đa phần là
                chất béo không bão hòa – tốt cho tim mạch)
              </li>
              <li>
                <span className="font-bold">Cholesterol:</span> ~186mg – tập
                trung chủ yếu ở lòng đỏ
              </li>
              <li>
                <span className="font-bold">Vitamin A, D, B12:</span> tăng cường
                miễn dịch, tốt cho mắt và da
              </li>
              <li>
                <span className="font-bold">Omega-3:</span> hỗ trợ tim mạch,
                giảm viêm
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mặc dù lượng cholesterol trong trứng khá cao,{' '}
              <span className="font-bold">
                nhiều nghiên cứu hiện đại cho thấy cholesterol từ thực phẩm
                không ảnh hưởng trực tiếp đến cholesterol máu ở đa số người khỏe
                mạnh
              </span>
              .
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container55}
                alt="5 Sự Thật Về Cholesterol Trong Trứng - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Sự thật 2 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Cholesterol hoạt động như thế nào trong cơ thể?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cholesterol là chất béo cần thiết, tham gia vào sản xuất hormone,
              tổng hợp vitamin D và tạo ra acid mật hỗ trợ tiêu hóa. Trong máu
              có hai loại chính:
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">
                LDL – &quot;Cholesterol xấu&quot;:
              </span>{' '}
              Khi LDL tăng cao, mảng bám có thể hình thành trong động mạch →
              tăng nguy cơ bệnh tim mạch.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">
                HDL – &quot;Cholesterol tốt&quot;:
              </span>{' '}
              Giúp vận chuyển LDL dư thừa về gan để xử lý → bảo vệ tim mạch.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều quan trọng:{' '}
              <span className="font-bold">
                Sự cân bằng LDL – HDL mới ảnh hưởng đến sức khỏe
              </span>
              , chứ không chỉ lượng cholesterol bạn ăn vào.
            </p>

            {/* Sự thật 3 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Ăn trứng có làm tăng cholesterol không?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một nghiên cứu quy mô lớn được công bố trên{' '}
              <span className="italic">
                Journal of the American Medical Association (JAMA)
              </span>{' '}
              cho thấy:{' '}
              <span className="font-bold">
                Tiêu thụ trứng hàng ngày không làm tăng đáng kể mức LDL ở người
                khỏe mạnh.
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều nghiên cứu khác cũng ghi nhận:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng có khả năng <span className="font-bold">tăng HDL</span> –
                loại cholesterol có lợi
              </li>
              <li>
                Omega-3 và vitamin D trong trứng hỗ trợ giảm viêm và tốt cho tim
              </li>
              <li>
                Cholesterol trong trứng không chuyển hóa trực tiếp thành
                cholesterol máu như quan niệm cũ
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, một số nhóm đối tượng đặc biệt có thể nhạy cảm hơn với
              cholesterol từ thực phẩm, bao gồm người mắc tiểu đường, người có
              tiền sử bệnh tim mạch và người có rối loạn chuyển hóa lipid. Những
              đối tượng này nên tham khảo tư vấn chuyên gia dinh dưỡng trước khi
              tăng lượng trứng tiêu thụ.
            </p>

            {/* Sự thật 4 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Ăn trứng có làm tăng nguy cơ bệnh tim mạch?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo hệ thống nghiên cứu của Harvard và nhiều trung tâm y khoa lớn
              cho thấy rằng,{' '}
              <span className="font-bold">
                việc tiêu thụ 1–2 quả trứng mỗi ngày không làm tăng nguy cơ bệnh
                tim ở người khỏe mạnh.
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nguy cơ tim mạch tăng cao không đến từ trứng, mà đến từ{' '}
              <span className="font-bold">cách kết hợp thực phẩm</span>. Ví dụ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng ăn kèm thịt xông khói, xúc xích, đồ chiên rán → tăng chất
                béo bão hòa → tăng LDL
              </li>
              <li>
                Chế độ ăn thiếu rau xanh và chất xơ → giảm hiệu quả chuyển hóa
                lipid
              </li>
            </ul>

            {/* Sự thật 5 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Ăn trứng sao cho tốt cho cholesterol và tim mạch?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để tiêu thụ trứng một cách khoa học và an toàn, Mebi Farm khuyến
              nghị:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold italic">
                  Lựa chọn trứng gà sạch, giàu omega-3:
                </span>{' '}
                Những loại trứng này có hàm lượng dinh dưỡng cao, hỗ trợ giảm
                LDL tự nhiên.
              </li>
              <li>
                <span className="font-bold italic">
                  Ưu tiên các phương pháp chế biến lành mạnh:
                </span>{' '}
                Luộc, ủ nước, áp chảo ít dầu. Hạn chế chiên ngập dầu hoặc kết
                hợp với thực phẩm giàu chất béo bão hòa.
              </li>
              <li>
                <span className="font-bold italic">
                  Điều chỉnh bữa ăn hợp lý:
                </span>{' '}
                Bổ sung thêm rau xanh, chất xơ hòa tan để hỗ trợ đào thải LDL.
              </li>
              <li>
                <span className="font-bold italic">
                  Duy trì lối sống lành mạnh:
                </span>{' '}
                Tập thể dục thường xuyên giúp cân bằng cholesterol và tăng HDL.
              </li>
              <li>
                <span className="font-bold italic">
                  Theo dõi sức khỏe định kỳ:
                </span>{' '}
                Đặc biệt cần thiết đối với người có nguy cơ tim mạch hoặc rối
                loạn lipid máu.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo nhiều nghiên cứu, các nước phát triển tiêu thụ hơn 300 quả
              trứng/người/năm, trong khi Việt Nam chỉ khoảng 149 quả. Sự chênh
              lệch này phản ánh thói quen dinh dưỡng và việc người Việt vẫn còn
              hiểu lầm về giá trị của trứng, đặc biệt liên quan đến cholesterol
              và tim mạch.
            </p>

            {/* Kết luận */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              6. Kết luận: Ăn trứng mỗi ngày có gây tăng cholesterol không?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Câu trả lời là: <span className="font-bold">Không hẳn.</span> Ở
              hầu hết người khỏe mạnh,{' '}
              <span className="font-bold">
                trứng không làm tăng cholesterol máu
              </span>
              . Ngược lại, trứng gà sạch còn cung cấp nhiều chất dinh dưỡng tốt
              cho tim mạch. Điều quan trọng là{' '}
              <span className="font-bold">
                cách bạn ăn trứng, loại trứng bạn chọn và bữa ăn đi kèm
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="font-bold">Trứng gà sạch Mebi Farm</span> — nguồn
              thực phẩm giàu dinh dưỡng, an toàn, không tồn dư kháng sinh — là
              lựa chọn phù hợp cho bữa ăn của mọi gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content55
