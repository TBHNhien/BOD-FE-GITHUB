'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content63 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 63)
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
            Những Điều Không Phải Ai Cũng Biết Về Trứng Gà Sạch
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
                Tháng 10 18, 2025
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
              Trứng gà từ lâu đã trở thành một trong những thực phẩm quen thuộc
              và giàu dinh dưỡng trong bữa ăn hàng ngày của người Việt. Không
              chỉ phổ biến vì giá thành phải chăng, dễ chế biến, trứng gà còn
              được xem là món ăn bồi bổ hiệu quả cho người ốm, phụ nữ mang thai,
              trẻ nhỏ và người cao tuổi.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, trong bối cảnh thị trường trứng ngày càng phong phú,
              đa dạng về chủng loại và nguồn gốc, câu hỏi đặt ra là: thế nào mới
              thực sự là trứng gà sạch? Liệu trứng gà thả vườn có phải luôn sạch
              và an toàn như nhiều người vẫn nghĩ?
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Hiểu đúng về trứng gà sạch
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Việt Nam, khi nhắc đến thực phẩm sạch nói chung và trứng gà
              sạch nói riêng, phần lớn người tiêu dùng thường nghĩ đến những sản
              phẩm được nuôi trồng tự nhiên, không hóa chất, không kháng sinh.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo đó, trứng gà sạch thường được hiểu là trứng do gà được nuôi
              thả tự do trong vườn, đồi, với nguồn thức ăn tự nhiên như thóc,
              gạo, rau cỏ hoặc côn trùng chúng tự tìm kiếm trong môi trường
              sống.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, đây chỉ là một phần của khái niệm sạch và chưa đủ để
              đánh giá mức độ an toàn hay chất lượng của trứng. Trứng gà từ mô
              hình nuôi thả không được giám sát vẫn có thể tiềm ẩn nguy cơ mất
              an toàn thực phẩm.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Khó kiểm soát chất lượng nguồn thức ăn và nước uống của gà.</li>
              <li>Gà có thể tiếp xúc với mầm bệnh trong môi trường tự nhiên.</li>
              <li>
                Việc sử dụng kháng sinh hoặc chất kích thích tăng trưởng có thể
                không theo tiêu chuẩn.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những yếu tố này ảnh hưởng trực tiếp đến chất lượng và độ an toàn
              của trứng. Vì vậy, trứng gà thả vườn chưa chắc đã là trứng sạch
              theo đúng nghĩa khoa học.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vậy trứng gà sạch thực sự là gì?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo các chuyên gia trong ngành nông nghiệp và thực phẩm, trứng gà
              sạch là loại trứng được sản xuất theo quy trình chăn nuôi khép kín
              và kiểm soát chặt chẽ từ đầu vào đến đầu ra.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Giống gà khỏe mạnh, được chọn lọc từ giống tốt và nuôi dưỡng
                trong môi trường cách ly, đảm bảo an toàn sinh học.
              </li>
              <li>
                Thức ăn và nước uống tiêu chuẩn, có nguồn gốc rõ ràng, không
                chứa chất cấm, không biến đổi gen và đảm bảo đủ dinh dưỡng.
              </li>
              <li>
                Môi trường chăn nuôi hiện đại, kiểm soát nhiệt độ, ánh sáng, độ
                ẩm, ngăn ngừa dịch bệnh và đảm bảo vệ sinh chuồng trại.
              </li>
              <li>
                Giám sát thú y thường xuyên, theo dõi sức khỏe định kỳ và không
                sử dụng kháng sinh tùy tiện.
              </li>
              <li>
                Thu hoạch và bảo quản trứng chuẩn hóa, trứng được thu hoạch,
                làm sạch, phân loại và vận chuyển đúng quy trình để giữ độ tươi
                mới.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Quy trình này không chỉ giúp hạn chế dư lượng kháng sinh, kim loại
              nặng hay vi sinh vật gây bệnh, mà còn góp phần bảo toàn giá trị
              dinh dưỡng của trứng như protein, vitamin D, B12, sắt và kẽm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Tiêu chí nhận biết trứng gà sạch trên thị trường
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để chọn được trứng gà sạch, người tiêu dùng nên dựa vào một số
              tiêu chí sau:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Có bao bì, nhãn mác rõ ràng, ghi đầy đủ thông tin về nơi sản
                xuất, ngày đóng gói và hạn sử dụng.
              </li>
              <li>
                Sản phẩm được chứng nhận bởi các tổ chức uy tín như VietGAP,
                HACCP, ISO hoặc các chứng nhận quốc tế khác.
              </li>
              <li>Trứng có vỏ sạch, không nứt vỡ và không có mùi lạ.</li>
              <li>
                Mua tại các hệ thống phân phối uy tín như siêu thị, cửa hàng
                thực phẩm sạch hoặc đại lý phân phối chính hãng.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container63}
                alt="Những Điều Không Phải Ai Cũng Biết Về Trứng Gà Sạch - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch không phải là trứng được sản xuất theo cách tự nhiên
              hoàn toàn, mà là sản phẩm của quy trình chăn nuôi khoa học, hiện
              đại và có sự giám sát nghiêm ngặt.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều quan trọng là phải đảm bảo các tiêu chí về vệ sinh an toàn
              thực phẩm, truy xuất nguồn gốc rõ ràng và giữ nguyên giá trị dinh
              dưỡng của sản phẩm.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với sự hiểu biết đúng đắn và lựa chọn thông minh, người tiêu dùng
              hoàn toàn có thể tìm được những quả trứng gà sạch, an toàn để chăm
              sóc sức khỏe bản thân và gia đình mỗi ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content63