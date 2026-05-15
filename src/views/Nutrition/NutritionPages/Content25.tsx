'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content25 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 25)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container25.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng lòng đào hay trứng chín: Ăn trứng thế nào cho đúng và an toàn?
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
                Tháng 2 11, 2026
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
              Trứng là một trong những thực phẩm quen thuộc nhất trong gian bếp
              Việt. Dễ mua, dễ chế biến, ăn được nhiều bữa trong ngày. Nhưng
              cũng chính vì được dùng thường xuyên, trứng lại là món khiến nhiều
              người “đắn đo” nhất khi lựa chọn cách ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Có người chỉ thích trứng chín kỹ vì cảm giác yên tâm. Có người lại
              mê trứng lòng đào vì béo, mềm và ngon. Và cũng không ít người từng
              nghe rằng trứng có thể ăn sống như ở Nhật - nhưng lại không chắc
              điều đó có thật sự an toàn hay không.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy{' '}
              <span className="font-bold">trứng lòng đào hay trứng chín</span>:
              đâu là lựa chọn đúng? Và làm sao để ăn trứng vừa ngon, vừa an tâm?
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao nhiều người sợ trứng lòng đào hoặc trứng tái?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nỗi lo phổ biến nhất khi ăn trứng lòng đào hoặc trứng chưa chín kỹ
              nằm ở yếu tố{' '}
              <span className="font-bold">vệ sinh và nguy cơ vi sinh</span>.
            </p>

            <div className="flex flex-col gap-2">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Trứng có thể không an toàn nếu:
              </p>
              <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
                <li>Nguồn gốc không rõ ràng</li>
                <li>Khâu thu hoạch và xử lý không đảm bảo vệ sinh</li>
                <li>Trứng bị nứt, bẩn hoặc bảo quản sai cách</li>
                <li>
                  Trứng bị nhiễm chéo từ môi trường trong quá trình vận chuyển
                  hoặc đóng gói
                </li>
              </ul>
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong khi đó, việc nấu chín kỹ giúp giảm đáng kể rủi ro này, nên
              nhiều gia đình lựa chọn trứng chín như một thói quen “an toàn mặc
              định”.
            </p>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container25}
                alt="Trứng lòng đào hay trứng chín: Ăn trứng thế nào cho đúng và an toàn? - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nói cách khác: nhiều người sợ trứng lòng đào không phải vì lòng
              đào “xấu”, mà vì{' '}
              <span className="text-black font-bold">
                không chắc trứng mình đang dùng có đủ sạch để ăn theo cách đó
                hay không
              </span>
              .
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng lòng đào: ngon hơn nhờ kết cấu, không phải vì &ldquo;bổ hơn
              hẳn&rdquo;
            </h2>

            <div className="flex flex-col gap-2">
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Trứng lòng đào được yêu thích chủ yếu vì:
              </p>
              <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
                <li>Kết cấu mềm, béo, dễ ăn</li>
                <li>Lòng đỏ sánh tạo cảm giác ngon miệng</li>
                <li>
                  Hợp với nhiều món hiện đại như salad, bánh mì, mì, cơm trộn
                </li>
              </ul>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Với nhiều người, đây là cách ăn trứng “đúng vị” nhất.
              </p>
            </div>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container25}
                alt="Trứng lòng đào hay trứng chín: Ăn trứng thế nào cho đúng và an toàn? - Hình 2"
                width={400}
                height={400}
                className="rounded-lg"
              />
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, cần hiểu đúng rằng:{' '}
              <span className="font-bold">
                giá trị dinh dưỡng của trứng không biến mất khi nấu chín
              </span>
              , và trứng lòng đào không phải là cách ăn giúp trứng “bổ hơn gấp
              đôi”. Điểm khác biệt lớn nhất nằm ở trải nghiệm ăn uống và mức độ
              an tâm của người dùng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng chín kỹ: đơn giản, dễ dùng và phù hợp với hầu hết mọi người
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chín kỹ là lựa chọn phổ biến nhất vì dễ chế biến, dễ bảo
              quản, phù hợp với nhiều bữa ăn gia đình đồng thời tạo cảm giác an
              tâm hơn khi sử dụng thường xuyên
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng luộc chín, trứng hấp, trứng kho… cũng là cách dùng phù hợp
              với những gia đình có trẻ nhỏ hoặc người lớn tuổi, vì dễ ăn và ít
              rủi ro hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng lòng đào hay trứng chín: lựa chọn đúng nằm ở &ldquo;đối
              tượng&rdquo; và &ldquo;chất lượng trứng&rdquo;
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thực tế, không có câu trả lời đúng tuyệt đối cho tất cả mọi người.
              Cách ăn trứng phù hợp phụ thuộc vào thói quen ăn uống hay đối
              tượng sử dụng trong gia đình và quan trọng nhất:{' '}
              <span className="font-bold">
                trứng có được kiểm soát đủ sạch và đủ ổn định hay không?
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu trứng không rõ nguồn gốc hoặc quy trình xử lý không đảm bảo,
              trứng chín kỹ sẽ là lựa chọn an toàn hơn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, nếu trứng được kiểm soát tốt từ khâu sản xuất đến đóng
              gói, trứng lòng đào có thể trở thành một lựa chọn vừa ngon vừa hợp
              lý.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Muốn ăn lòng đào an tâm, điều quan trọng nhất là trứng phải đủ
              sạch và được kiểm soát quy trình
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng lòng đào không chỉ là chuyện “nấu chưa chín”. Đó là câu
              chuyện về{' '}
              <span className="font-bold">quy trình phía sau quả trứng</span>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng có thể dùng linh hoạt (lòng đào hoặc chín kỹ) thường
              cần:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Nguồn gốc rõ ràng</li>
              <li>Quy trình thu hoạch sạch</li>
              <li>Xử lý và đóng gói nhanh</li>
              <li>Hạn chế tiếp xúc thủ công</li>
              <li>Hạn chế nguy cơ nhiễm chéo từ môi trường bên ngoài</li>
              <li>Bảo quản đúng nhiệt độ và đúng thời gian</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chính vì vậy, người tiêu dùng hiện đại ngày càng quan tâm không
              chỉ đến quả trứng, mà còn quan tâm đến:
              <span className="font-bold">
                {' '}
                trứng được làm ra như thế nào và có ổn định để dùng lâu dài hay
                không.
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại <span className="font-bold">Mebi Farm</span>, trứng gà hồng{' '}
              <span className="font-bold">Pinky Egg</span> được sản xuất theo
              quy trình khép kín từ chăn nuôi, thu hoạch đến xử lý và đóng gói
              ngay tại nông trại trước khi đưa đến tay người tiêu dùng. Quy
              trình được kiểm soát theo định hướng tiêu chuẩn Nhật, giúp trứng
              đạt độ an toàn và ổn định để sử dụng linh hoạt trong nhiều cách
              chế biến - từ trứng chín kỹ cho bữa ăn gia đình đến các món lòng
              đào yêu thích.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container25}
                alt="Trứng lòng đào hay trứng chín: Ăn trứng thế nào cho đúng và an toàn? - Hình 3"
                width={576}
                height={386}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu ý:
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dù trứng được kiểm soát tốt, với trẻ nhỏ, phụ nữ mang thai, người
              lớn tuổi hoặc người có sức đề kháng yếu, trứng chín kỹ vẫn là lựa
              chọn được ưu tiên để đảm bảo an toàn tối đa.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận: ăn lòng đào hay ăn chín, điều quan trọng vẫn là sự an
              tâm
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng lòng đào và trứng chín đều có điểm mạnh riêng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng lòng đào hấp dẫn nhờ kết cấu mềm béo, ngon miệng</li>
              <li>
                Trứng chín kỹ đơn giản, dễ ăn và phù hợp với hầu hết mọi đối
                tượng
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhưng dù chọn cách ăn nào, yếu tố quan trọng nhất vẫn là:{' '}
              <span className="font-bold">
                trứng có nguồn gốc rõ ràng và được kiểm soát quy trình an toàn
                hay không.
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bởi trứng là thực phẩm dùng thường xuyên, nên ngày càng nhiều gia
              đình ưu tiên những sản phẩm có quy trình rõ ràng, khép kín và ổn
              định - để bữa ăn không chỉ ngon, mà còn thật sự yên tâm.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content25
