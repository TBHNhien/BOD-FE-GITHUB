'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content26 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 26)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container26.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Vì sao màu lòng đỏ trứng khác nhau? Lòng đỏ đậm có thực sự bổ hơn?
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
                Tháng 2 04, 2026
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
              Khi chuẩn bị bữa ăn, không ít người từng thắc mắc vì sao cùng là
              trứng gà nhưng màu lòng đỏ lại khác màu nhau. Có quả lòng đỏ vàng
              nhạt, có quả lại cam đậm và trông “bắt mắt” hơn hẳn. Từ đó, nhiều
              quan niệm hình thành cho rằng lòng đỏ càng đậm thì trứng càng ngon
              và bổ dưỡng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trên thực tế, màu sắc lòng đỏ trứng là kết quả của cả một quá
              trình dinh dưỡng và chăn nuôi phía sau, chứ không đơn thuần là yếu
              tố cảm quan. Hiểu đúng về màu lòng đỏ sẽ giúp người tiêu dùng lựa
              chọn trứng một cách khoa học và phù hợp hơn cho sức khỏe gia đình.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Màu lòng đỏ trứng hình thành từ đâu?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ trứng có màu vàng đến cam là do sự hiện diện của các sắc
              tố tự nhiên thuộc nhóm{' '}
              <span className="font-bold">carotenoid</span>. Đây là những hợp
              chất có nguồn gốc từ thực vật, thường gặp trong các loại ngũ cốc,
              rau củ và thảo mộc.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi gà mái tiêu thụ thức ăn có chứa carotenoid, các sắc tố này sẽ
              được hấp thu, tích lũy dần trong cơ thể và biểu hiện rõ nhất ở
              lòng đỏ trứng. Vì vậy,{' '}
              <span className="font-bold">
                chế độ ăn của gà là yếu tố quyết định trực tiếp đến màu sắc lòng
                đỏ
              </span>
              .
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container26}
                alt="Vì sao màu lòng đỏ trứng khác nhau? Lòng đỏ đậm có thực sự bổ hơn? - Hình 1"
                width={400}
                height={400}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những nguyên liệu giàu carotenoid thường được sử dụng trong khẩu
              phần của gà bao gồm:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Ngô vàng</li>
              <li>Cỏ linh lăng</li>
              <li>Hoa cúc vạn thọ</li>
              <li>Cà rốt, ớt đỏ</li>
              <li>Các nguồn thực vật giàu lutein và zeaxanthin</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi khẩu phần dinh dưỡng được xây dựng và kiểm soát ổn định, màu
              lòng đỏ trứng thường đồng đều và tự nhiên hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao có trứng lòng đỏ nhạt, có trứng lòng đỏ đậm?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sự khác biệt về màu lòng đỏ thường phản ánh{' '}
              <span className="font-bold">
                mức độ đầu tư vào dinh dưỡng trong chăn nuôi
              </span>
              , thay vì phản ánh trứng tốt hay kém.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng có lòng đỏ vàng nhạt thường đến từ gà được nuôi với khẩu
                phần cơ bản, ít bổ sung nguyên liệu giàu carotenoid. Đây là màu
                sắc phổ biến và hoàn toàn an toàn để sử dụng.
              </li>
              <li>
                Trứng có lòng đỏ vàng cam hoặc cam đậm thường xuất hiện ở những
                đàn gà được chăm sóc kỹ lưỡng hơn, với khẩu phần ăn được tối ưu
                về vi chất và sắc tố tự nhiên.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều quan trọng cần nhấn mạnh là{' '}
              <span className="font-bold">
                màu sắc không phải tiêu chí duy nhất đánh giá chất lượng trứng
              </span>
              , mà chỉ là một dấu hiệu cho thấy chế độ dinh dưỡng của gà có được
              kiểm soát hay không.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lòng đỏ trứng đậm màu có thực sự bổ hơn?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Xét về mặt dinh dưỡng, trứng gà là thực phẩm giàu protein chất
              lượng cao, cung cấp đầy đủ các axit amin thiết yếu, chất béo lành
              mạnh, vitamin A, D, E, B12 cùng nhiều khoáng chất quan trọng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sự khác biệt giữa lòng đỏ đậm và nhạt chủ yếu nằm ở{' '}
              <span className="font-bold">hàm lượng carotenoid</span>, đặc biệt
              là lutein và zeaxanthin - hai hợp chất có vai trò chống oxy hóa và
              hỗ trợ sức khỏe mắt.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container26}
                alt="Vì sao màu lòng đỏ trứng khác nhau? Lòng đỏ đậm có thực sự bổ hơn? - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ đậm màu thường chứa lượng carotenoid cao hơn, từ đó mang
              lại lợi ích nhất định cho thị lực. Tuy nhiên, về tổng thể dinh
              dưỡng như protein, năng lượng hay chất béo,{' '}
              <span className="font-bold">
                sự chênh lệch giữa các loại trứng là không quá lớn
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nói cách khác, lòng đỏ nhạt không đồng nghĩa với trứng kém dinh
              dưỡng, và lòng đỏ đậm cũng không phải là yếu tố duy nhất quyết
              định trứng &ldquo;ngon&rdquo; hay &ldquo;bổ&rdquo;.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Màu lòng đỏ đậm có phải do nhuộm hay hóa chất?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một trong những lo ngại phổ biến của người tiêu dùng là lòng đỏ
              trứng đậm màu có thể đến từ chất tạo màu không an toàn. Thực tế,
              trong chăn nuôi hiện đại, màu lòng đỏ được kiểm soát thông qua{' '}
              <span className="font-bold">thành phần thức ăn của gà</span>,
              không phải bằng cách can thiệp trực tiếp vào trứng sau khi đẻ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Các carotenoid được sử dụng trong khẩu phần ăn của gà đều là những
              hợp chất đã được nghiên cứu và cho phép sử dụng trong chăn nuôi,
              với mục tiêu nâng cao giá trị dinh dưỡng và cảm quan của trứng.
              Điều cốt lõi vẫn là{' '}
              <span className="font-bold">
                nguồn gốc trứng rõ ràng và quy trình sản xuất được kiểm soát
                chặt chẽ
              </span>
              .
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Từ màu lòng đỏ nhìn lại câu chuyện phía sau quả trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thực tế, màu lòng đỏ chỉ là phần “nhìn thấy được” của cả một hệ
              thống sản xuất phía sau. Một quả trứng có lòng đỏ đẹp, ổn định
              thường là kết quả của:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Khẩu phần dinh dưỡng được nghiên cứu bài bản</li>
              <li>Môi trường nuôi được kiểm soát tốt</li>
              <li>Quy trình chăn nuôi và xử lý trứng khép kín</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, trứng gà Pinky Egg được sản xuất theo mô hình chăn
              nuôi công nghệ cao, với hệ thống vận hành đồng bộ từ khâu nuôi gà,
              sản xuất thức ăn, xử lý nước uống đến thu hoạch và đóng gói trứng
              ngay tại nông trại. Gà được nuôi bằng khẩu phần ăn chay hoàn toàn,
              không sử dụng kháng sinh và hormone tăng trưởng, giúp lòng đỏ
              trứng Pinky Egg có màu sắc tự nhiên, đồng đều và ổn định.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Quy trình xử lý và đóng gói trứng khép kín, hạn chế tiếp xúc thủ
              công, cho phép trứng giữ được độ tươi và giá trị dinh dưỡng trong
              thời gian ngắn sau khi thu hoạch. Đây cũng là yếu tố giúp Pinky
              Egg không chỉ có cảm quan tốt mà còn đảm bảo chất lượng dinh dưỡng
              một cách nhất quán cho người tiêu dùng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nên chọn trứng như thế nào cho đúng?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thay vì chỉ dựa vào màu lòng đỏ, người tiêu dùng nên cân nhắc tổng
              thể các yếu tố:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Nguồn gốc và khả năng truy xuất</li>
              <li>Quy trình chăn nuôi và xử lý trứng</li>
              <li>Độ tươi và điều kiện bảo quản</li>
              <li>
                Đơn vị sản xuất minh bạch và có tiêu chuẩn an toàn thực phẩm
              </li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container26}
                alt="Vì sao màu lòng đỏ trứng khác nhau? Lòng đỏ đậm có thực sự bổ hơn? - Hình 3"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với những sản phẩm được sản xuất theo mô hình công nghệ cao như
              trứng gà Pinky Egg của Mebi Farm, các yếu tố này được kiểm soát
              xuyên suốt, giúp người tiêu dùng yên tâm không chỉ về màu sắc lòng
              đỏ mà còn về chất lượng dinh dưỡng lâu dài của trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Màu lòng đỏ trứng khác nhau chủ yếu do{' '}
              <span className="font-bold">chế độ dinh dưỡng của gà</span>, đặc
              biệt là hàm lượng carotenoid trong khẩu phần ăn. Lòng đỏ đậm màu
              có thể mang lại lợi ích bổ sung về vi chất, nhưng không phải là
              tiêu chí duy nhất để đánh giá trứng ngon hay bổ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều quan trọng hơn là toàn bộ quy trình phía sau quả trứng - từ
              dinh dưỡng, chăn nuôi đến xử lý và đóng gói. Khi những yếu tố này
              được kiểm soát một cách khoa học và minh bạch, người tiêu dùng có
              thể yên tâm về chất lượng trứng trong mỗi bữa ăn. Đây cũng là định
              hướng mà Mebi Farm theo đuổi với dòng trứng gà Pinky Egg: ổn định
              về chất lượng, tự nhiên về màu sắc và đảm bảo giá trị dinh dưỡng
              cho sức khỏe gia đình.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bởi trứng là thực phẩm dùng thường xuyên, nên ngày càng nhiều gia
              đình ưu tiên những sản phẩm có quy trình rõ ràng, khép kín và ổn
              định - để bữa ăn không chỉ ngon, mà còn thật sự yên tâm.
            </p>

            <div className="border-gray-100">
              <p className="text-sm italic leading-5 text-gray-500 md:text-base md:leading-6">
                <span className="font-bold not-italic text-gray-700">
                  Nguồn:
                </span>{' '}
                Bài viết được tổng hợp từ các tài liệu khoa học về dinh dưỡng
                trứng gà, carotenoid (lutein, zeaxanthin) và thực hành chăn nuôi
                trứng hiện đại.
              </p>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content26
