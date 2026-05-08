'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content17 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 17)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutriBanner17.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Môi trường nuôi an toàn tạo nên những quả trứng đáng tin cậy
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
                Tháng 3 13, 2026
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
              Tại Mebi Farm, đàn gà được chăm sóc theo quy trình an toàn sinh
              học nghiêm ngặt trong mô hình chăn nuôi công nghệ cao. Mọi yếu tố
              từ môi trường sống, nguồn nước, thức ăn đến quy trình vận hành đều
              được kiểm soát chặt chẽ mỗi ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ được sống trong điều kiện ổn định và &quot;chuẩn chỉnh&quot;,
              đàn gà luôn khỏe mạnh, ít chịu tác động tiêu cực - và đó chính là
              nền tảng để tạo ra những quả trứng đồng đều và đáng tin cậy.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container17}
              alt="Môi trường nuôi an toàn tạo nên những quả trứng đáng tin cậy - Hình 1"
              priority
              width={576}
              height={324}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao trứng lại đạt được chất lượng như vậy?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để tạo ra những quả trứng ổn định như vậy, điều quan trọng không
              chỉ nằm ở thức ăn mà còn ở{' '}
              <span className="font-bold">
                đảm bảo môi trường sống an toàn cho đàn gà
              </span>
              .
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, đàn gà được nuôi trong điều kiện ổn định, sạch sẽ
              và ít chịu tác động từ bên ngoài. Khi gà khỏe mạnh và không bị ảnh
              hưởng bởi các yếu tố bất lợi, cơ thể sẽ tập trung tốt hơn vào quá
              trình tạo trứng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ đó:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Gà ăn tốt và hấp thu dinh dưỡng hiệu quả</li>
              <li>Chu kỳ đẻ trứng được duy trì đều đặn</li>
              <li>Chất lượng trứng giữ được sự ổn định theo thời gian</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              An toàn sinh học - nền tảng phía sau chất lượng trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để duy trì môi trường nuôi như vậy, trang trại áp dụng{' '}
              <span className="font-bold">
                quy trình an toàn sinh học nghiêm ngặt
              </span>
               - hiểu đơn giản là giữ cho môi trường luôn sạch và hạn chế mầm
              bệnh xâm nhập.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những việc này diễn ra mỗi ngày tại Mebi Farm:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Kiểm soát người và phương tiện ra vào</li>
              <li>Vệ sinh, khử trùng khu vực chăn nuôi thường xuyên</li>
              <li>Đảm bảo nguồn nước và thức ăn sạch</li>
              <li>Phân tách rõ ràng các khu vực trong trang trại</li>
              <li>Theo dõi sức khỏe đàn gà liên tục</li>
            </ul>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container17}
                alt="Môi trường nuôi an toàn tạo nên những quả trứng đáng tin cậy - Hình 2"
                priority
                height={384}
                width={576}
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dù không dễ nhìn thấy, nhưng chính những yếu tố này giúp duy trì
              một môi trường nuôi ổn định và an toàn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nếu môi trường không được kiểm soát tốt thì sao?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi môi trường nuôi không ổn định, mầm bệnh có thể xuất hiện và
              ảnh hưởng đến đàn gà. Điều này không chỉ dừng lại ở trang trại mà
              còn tác động trực tiếp đến chất lượng trứng mà người tiêu dùng sử
              dụng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cụ thể, người tiêu dùng có thể gặp phải:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng có{' '}
                <span className="font-bold">
                  vỏ mỏng, dễ nứt hoặc khó bảo quản
                </span>
              </li>
              <li>
                Lòng trắng <span className="font-bold">loãng, kém độ sánh</span>
                , ảnh hưởng đến trải nghiệm khi chế biến
              </li>
              <li>
                Lòng đỏ{' '}
                <span className="font-bold">không giữ được hình dạng đẹp</span>,
                kém hấp dẫn khi sử dụng
              </li>
              <li>
                Chất lượng trứng{' '}
                <span className="font-bold">không đồng đều giữa các quả</span>
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Những thay đổi này khiến trứng:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Khó sử dụng trong nấu ăn</li>
              <li>Giảm cảm nhận về độ tươi</li>
              <li>Ảnh hưởng đến chất lượng bữa ăn hàng ngày</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vì vậy, việc kiểm soát môi trường nuôi không chỉ giúp đàn gà khỏe
              mạnh mà còn đảm bảo người tiêu dùng luôn nhận được sản phẩm ổn
              định v đáng tin cậy.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều người tiêu dùng nhìn thấy là một quả trứng, nhưng phía sau đó
              là cả một quá trình chăm sóc và kiểm soát môi trường nuôi.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tại Mebi Farm, việc duy trì an toàn sinh học giúp đàn gà luôn khỏe
              mạnh, từ đó tạo ra những quả trứng có chất lượng ổn định và đáng
              tin cậy mỗi ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content17
