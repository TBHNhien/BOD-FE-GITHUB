'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content23 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 23)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container23.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        {/* Header Section */}
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Sức khỏe gà mẹ ảnh hưởng đến chất lượng trứng như thế nào?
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
                Tháng 3 11, 2026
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
              Khi cầm trên tay một quả trứng, nhiều người thường nghĩ đó là một
              “sản phẩm hoàn chỉnh”. Nhưng thực tế, trứng không phải là sản phẩm
              cơ học được tạo ra từ dây chuyền vô tri.
            </p>
            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Về bản chất, trứng là một{' '}
              <span className="font-bold">sản phẩm sinh học</span> - được hình
              thành mỗi ngày bên trong cơ thể gà mẹ. Vì vậy, mọi biến động về
              dinh dưỡng, môi trường sống hay trạng thái sinh lý của gà đều sẽ
              phản ánh trực tiếp lên chất lượng quả trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng phản ánh tình trạng sinh lý của gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Quá trình hình thành một quả trứng kéo dài khoảng 24-26 giờ. Trong
              suốt thời gian đó, cơ thể gà phải thực hiện hàng loạt quá trình
              phức tạp:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hấp thu và chuyển hóa dinh dưỡng</li>
              <li>Tổng hợp protein cho lòng trắng</li>
              <li>Hình thành màng vỏ và lớp vỏ canxi</li>
              <li>Điều hòa nội tiết để duy trì chu kỳ đẻ ổn định</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bất kỳ rối loạn nào trong quá trình này - từ dinh dưỡng thiếu cân
              đối đến stress kéo dài - đều có thể biểu hiện lên chất lượng
              trứng.
            </p>
          </div>

          {/* Section 2 */}
          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Sức khỏe gà mẹ ảnh hưởng đến những yếu tố nào?
            </h2>

            <h3 className="text-base font-bold md:text-xl">
              2.1. Độ dày và độ chắc của vỏ trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà thiếu khoáng vi lượng hoặc hấp thu canxi kém sẽ cho trứng vỏ
              mỏng, dễ nứt, giảm khả năng bảo quản.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngược lại, khi khẩu phần ăn được cân đối acid amin - vitamin -
              khoáng chất đúng chuẩn, vỏ trứng sẽ dày, chắc và bảo vệ tốt phần
              bên trong.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container23}
                alt="Sức khỏe gà mẹ ảnh hưởng đến chất lượng trứng như thế nào? - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại các mô hình chăn nuôi ứng dụng công nghệ cao, khẩu phần ăn của
              gà thường được kiểm soát nghiêm ngặt, sản xuất tươi mỗi ngày để
              đảm bảo độ ổn định dinh dưỡng. Việc chủ động nhà máy thức ăn giúp
              kiểm soát thành phần vi lượng chính xác hơn so với việc phụ thuộc
              nguồn cung bên ngoài.
            </p>

            <h3 className="text-base font-bold md:text-xl">
              2.2. Độ sánh của lòng trắng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng trắng đặc, sánh là dấu hiệu của trứng tươi và gà có hệ tiêu
              hóa khỏe.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu gà bị stress hoặc nhiễm khuẩn đường ruột, cấu trúc protein
              trong lòng trắng có thể bị ảnh hưởng, làm lòng trắng loãng hơn
              bình thường.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong chăn nuôi hiện đại, hệ thống an toàn sinh học nhiều lớp được
              áp dụng nhằm bảo vệ đàn gà khỏi mầm bệnh từ bên ngoài. Điều này
              không chỉ giúp giảm tỷ lệ bệnh mà còn giúp chất lượng trứng ổn
              định theo thời gian.
            </p>

            <h3 className="text-base font-bold md:text-xl">
              2.3. Màu sắc và độ dẻo của lòng đỏ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Màu lòng đỏ phụ thuộc nhiều vào dinh dưỡng và khả năng chuyển hóa
              của gà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà khỏe, hấp thu tốt vi chất sẽ cho lòng đỏ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Vun tròn</li>
              <li>Màu tự nhiên</li>
              <li>Kết cấu dẻo, không bở</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều này không chỉ liên quan đến thẩm mỹ mà còn ảnh hưởng đến trải
              nghiệm khi chế biến.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container23}
                alt="Sức khỏe gà mẹ ảnh hưởng đến chất lượng trứng như thế nào? - Hình 2"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây cũng là lý do trong các hệ thống nuôi đạt chuẩn an toàn thực
              phẩm quốc tế như ISO 22000:2018, quy trình kiểm soát thức ăn -
              nước uống - môi trường được quản lý chặt chẽ từ đầu vào đến thành
              phẩm.
            </p>
            <h3 className="text-base font-bold md:text-xl">
              2.4. Hàm lượng dinh dưỡng trong trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là nguồn cung cấp protein, vitamin A, D, E, nhóm B và khoáng
              chất như sắt, kẽm, selen.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, hàm lượng các vi chất này phụ thuộc vào:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Chất lượng khẩu phần ăn</li>
              <li>Sức khỏe chuyển hóa của gà</li>
              <li>Mức độ viêm nhiễm tiềm ẩn trong cơ thể</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một đàn gà khỏe mạnh, được kiểm soát tốt kháng sinh và không sử
              dụng hormone tăng trưởng sẽ tạo ra nguồn trứng an toàn và giàu giá
              trị sinh học hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Stress ở gà ảnh hưởng đến trứng ra sao?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Stress là yếu tố ít được nhìn thấy nhưng tác động rất mạnh đến
              chất lượng trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gà có thể bị stress bởi:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Nhiệt độ quá cao hoặc quá thấp</li>
              <li>Tiếng ồn lớn</li>
              <li>Mật độ nuôi quá dày</li>
              <li>Thay đổi đột ngột khẩu phần ăn</li>
              <li>Mầm bệnh xâm nhập</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi stress xảy ra:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tỷ lệ đẻ giảm</li>
              <li>Vỏ trứng mỏng hơn</li>
              <li>Lòng trắng loãng</li>
              <li>Kích thước trứng nhỏ lại</li>
              <li>Hàm lượng dinh dưỡng biến động</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong các mô hình nuôi kiểm soát tốt môi trường, đặc biệt là duy
              trì nhiệt độ ổn định khoảng 26-28°C, gà ít bị stress nhiệt hơn.
              Nhờ đó, quá trình tạo trứng diễn ra ổn định và chất lượng trứng
              cũng đồng đều hơn theo thời gian.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Vì sao chăm sóc gà mẹ chính là bảo vệ người tiêu ​​dùng?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một quả trứng sạch không bắt đầu từ khâu đóng gói.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nó bắt đầu từ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Con giống khỏe</li>
              <li>Khẩu phần dinh dưỡng cân đối</li>
              <li>Nguồn nước tinh khiết</li>
              <li>Môi trường nuôi ổn định</li>
              <li>Hệ thống kiểm soát an toàn thực phẩm nghiêm ngặt</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container18}
                alt="Sức khỏe gà mẹ ảnh hưởng đến chất lượng trứng như thế nào? - Hình 3"
                width={707}
                height={400}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong các hệ thống sản xuất khép kín, việc truy xuất nguồn gốc
              từng quả trứng giúp đảm bảo tính minh bạch và kiểm soát rủi ro tốt
              hơn
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều này phản ánh một nguyên tắc quan trọng của chăn nuôi hiện
              đại:
              <span className="font-bold">
                Muốn bảo vệ sức khỏe người tiêu dùng, trước hết phải bảo vệ sức
                khỏe vật nuôi.
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sức khỏe gà mẹ không chỉ ảnh hưởng đến số lượng trứng, mà còn
              quyết định:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Độ chắc của vỏ</li>
              <li>Độ sánh của lòng trắng</li>
              <li>Độ dẻo và màu sắc lòng đỏ</li>
              <li>Hàm lượng dinh dưỡng</li>
              <li>Độ an toàn thực phẩm</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là tấm gương phản chiếu tình trạng sinh lý của gà mỗi ngày.
              Chính vì vậy, tại <span className="font-bold">Mebi Farm</span>,
              từng công đoạn từ dinh dưỡng, nước uống đến môi trường nuôi đều
              được vận hành trong hệ thống khép kín, tích hợp tự động hóa và
              phần mềm quản lý trang trại chuyên nghiệp. Các quy trình này được
              xây dựng dựa trên tiêu chuẩn an toàn thực phẩm quốc tế và nguyên
              tắc an toàn sinh học nghiêm ngặt, nhằm đảm bảo sự ổn định cho đàn
              gà mỗi ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vì vậy, khi lựa chọn trứng, điều quan trọng không chỉ là
              &ldquo;quả trứng trông như thế nào&rdquo;, mà còn là:
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nó được tạo ra trong một hệ sinh thái chăn nuôi ra sao?
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bởi phía sau một quả trứng chất lượng cao, luôn là một đàn gà khỏe
              mạnh - được chăm sóc bằng khoa học, công nghệ và sự tử tế.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content23
