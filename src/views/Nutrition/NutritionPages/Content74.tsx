'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content74 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 74)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container74.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Mẹ Bầu Nên Ăn Trứng Gì?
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
                Tháng 09 29, 2025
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
              Trong suốt thai kỳ, chế độ dinh dưỡng đóng vai trò vô cùng quan
              trọng, không chỉ giúp mẹ có sức khỏe tốt mà còn đảm bảo sự phát
              triển toàn diện của thai nhi. Một trong những loại thực phẩm vừa
              rẻ – vừa bổ – vừa dễ chế biến chính là{' '}
              <span className="font-bold">trứng</span>. Nhưng giữa vô vàn loại
              trứng trên thị trường,{' '}
              <span className="font-bold">mẹ bầu nên ăn trứng gì?</span> Có phải
              trứng nào cũng như nhau?
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy cùng tìm hiểu lời khuyên từ chuyên gia và các mẹ bầu có kinh
              nghiệm nhé!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng – “siêu thực phẩm” cho thai kỳ
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chứa hàm lượng cao{' '}
              <span className="font-bold">
                chất đạm (protein), chất béo lành mạnh, sắt, canxi, vitamin D,
                B12, choline và folate
              </span>{' '}
              – những dưỡng chất cực kỳ cần thiết cho phụ nữ mang thai. Đặc
              biệt:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Choline</span> trong trứng giúp phát
                triển não bộ thai nhi.
              </li>
              <li>
                <span className="font-bold">Folate</span> giúp ngăn ngừa dị tật
                ống thần kinh.
              </li>
              <li>
                <span className="font-bold">Vitamin D và canxi</span> hỗ trợ
                hình thành xương và răng cho bé.
              </li>
              <li>
                <span className="font-bold">Protein</span> giúp tăng trưởng tế
                bào và duy trì năng lượng cho mẹ.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Theo khuyến cáo của Viện Dinh dưỡng,{' '}
              <span className="font-bold">
                mẹ bầu có thể ăn 3–5 quả trứng mỗi tuần
              </span>
              , nếu không có bệnh lý nền đặc biệt.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Không phải trứng nào cũng tốt cho mẹ bầu!
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thực tế,{' '}
              <span className="font-bold">không ít mẹ bầu chủ quan</span>, cho
              rằng trứng nào cũng được – miễn là trứng gà, trứng vịt. Tuy nhiên,
              điều này <span className="font-bold">tiềm ẩn nhiều rủi ro</span>:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Trứng không rõ nguồn gốc</span> (bán
                ngoài chợ, trứng “quê” tự xưng) có thể tồn dư{' '}
                <span className="font-bold">
                  kháng sinh, chất kích thích sinh sản, hóa chất bảo quản
                </span>
                .
              </li>
              <li>
                Trứng cũ, trứng hỏng không dễ phát hiện bằng mắt thường, có thể
                chứa <span className="font-bold">vi khuẩn Salmonella</span> gây
                rối loạn tiêu hóa, nguy hiểm khi mang thai.
              </li>
              <li>
                Trứng vịt lộn hoặc trứng sống (ăn gỏi, uống trứng sống){' '}
                <span className="font-bold">không phù hợp</span> với thể trạng
                mẹ bầu, dễ gây khó tiêu, đầy bụng.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Vậy mẹ bầu nên chọn loại trứng nào?
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng gà sạch – trứng hữu cơ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây là loại trứng được{' '}
              <span className="font-bold">
                bác sĩ sản khoa và chuyên gia dinh dưỡng khuyên dùng
              </span>
              :
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">
                  Không kháng sinh – không chất tăng trưởng
                </span>
              </li>
              <li>
                Gà được nuôi theo mô hình{' '}
                <span className="font-bold">an toàn sinh học hoặc hữu cơ</span>,
                ăn ngũ cốc tự nhiên, vận động tự do.
              </li>
              <li>
                <span className="font-bold">Được kiểm nghiệm thú y</span>, có{' '}
                <span className="font-bold">
                  tem nhãn, mã QR, truy xuất nguồn gốc rõ ràng
                </span>
                .
              </li>
              <li>
                Hàm lượng dinh dưỡng cao hơn trứng thông thường:{' '}
                <span className="font-bold">
                  giàu Omega-3, choline, ít cholesterol xấu
                </span>
                .
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch giúp mẹ bầu{' '}
              <span className="font-bold">
                ăn ngon, yên tâm, không lo ngộ độc hay nhiễm khuẩn
              </span>
              .
            </p>

            <div className="flex w-full flex-col items-center justify-center gap-2">
              <Image
                src={appImages.nutri1Container65}
                alt="Trứng gà sạch Pinky Egg"
                width={500}
                height={375}
                className="rounded-lg"
              />
              <span className="text-sm italic text-gray-500">
                Trứng gà sạch Pinky Egg
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Cách chế biến trứng tốt cho mẹ bầu
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Luộc chín tới hoặc chín hẳn</span>{' '}
                (tránh ăn trứng sống!)
              </li>
              <li>
                <span className="font-bold">
                  Trứng hấp, trứng cuộn, canh trứng rau củ
                </span>{' '}
                – dễ ăn, dễ tiêu
              </li>
              <li>
                <span className="font-bold">Trứng lòng đào</span> được luộc đúng
                cách (nhiệt độ đảm bảo) vẫn giữ được dinh dưỡng
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="italic">Mẹo nhỏ:</span> Nên ăn trứng vào{' '}
              <span className="font-bold">bữa sáng hoặc trưa</span>, tránh ăn
              buổi tối muộn gây đầy bụng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Kết luận: Đầu tư nhỏ, lợi ích lớn
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là thực phẩm rẻ tiền, nhưng giá trị dinh dưỡng thì không hề
              “rẻ”. Tuy nhiên,{' '}
              <span className="font-bold">
                sức khỏe của mẹ và bé xứng đáng được bảo vệ bằng lựa chọn đúng
                đắn
              </span>
              . Thay vì mua trứng trôi nổi không rõ nguồn gốc, mẹ hãy chọn những
              loại{' '}
              <span className="font-bold">trứng gà sạch như Pinky Egg</span>, có
              đảm bảo chất lượng và truy xuất nguồn gốc minh bạch.
            </p>
            <p className="text-sm font-medium leading-5 md:text-base md:leading-6">
              Bởi vì:
            </p>
            <blockquote className="text-center italic text-gray-700">
              “Mỗi quả trứng sạch là một lần bạn đặt niềm tin vào tương lai con
              mình!”
            </blockquote>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content74
