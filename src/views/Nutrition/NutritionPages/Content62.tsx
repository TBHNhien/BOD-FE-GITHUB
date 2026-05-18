'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content62 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 62)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container62.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            1 Tuần Nên Ăn Mấy Quả Trứng? Sự Thật Về Trứng Mà Bạn Cần Biết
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
                Tháng 10 20, 2025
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
              Trứng là thực phẩm phổ biến nhờ giá trị dinh dưỡng cao, giá thành
              hợp lý và khả năng chế biến đa dạng. Tuy nhiên, một câu hỏi thường
              xuyên được đặt ra là: một tuần nên ăn bao nhiêu quả trứng?
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều người lo ngại ăn nhiều trứng sẽ làm tăng cholesterol, trong
              khi số khác lại coi trứng là siêu thực phẩm. Bài viết này sẽ giúp
              bạn hiểu rõ hơn về giá trị của trứng, những quan niệm sai lầm
              thường gặp và cách sử dụng trứng khoa học hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng – nguồn dinh dưỡng vàng cho sức khỏe
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng, đặc biệt là trứng gà, là một trong những thực phẩm giàu
              dưỡng chất. Một quả trứng khoảng 50g có thể cung cấp:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Khoảng 70 kcal</li>
              <li>Khoảng 6,48g protein</li>
              <li>Khoảng 5,17g chất béo, phần lớn là chất béo không bão hòa</li>
              <li>Vitamin A, B2, B12, D, E, choline, sắt và kẽm</li>
              <li>Lutein và zeaxanthin, chất chống oxy hóa giúp bảo vệ mắt</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặc biệt, choline trong lòng đỏ đóng vai trò quan trọng đối với
              chức năng não bộ và gan. Protein trong trứng cũng có giá trị sinh
              học cao, phù hợp với trẻ em, người già, người tập luyện thể thao
              hoặc người đang phục hồi sau bệnh.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mặc dù lòng đỏ chứa khoảng 200mg cholesterol, nhiều nghiên cứu đã
              chỉ ra rằng cholesterol trong trứng không làm tăng cholesterol máu
              ở đa số người khỏe mạnh.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Một tuần nên ăn mấy quả trứng?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều nghiên cứu gần đây cho thấy việc ăn trứng thường xuyên là an
              toàn và có thể mang lại nhiều lợi ích sức khỏe nếu dùng đúng cách.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Nghiên cứu năm 2019 trên BMJ cho thấy ăn 1 quả trứng mỗi ngày
                không làm tăng nguy cơ tim mạch, thậm chí còn giúp giảm nguy cơ
                ở người châu Á.
              </li>
              <li>
                Ở người béo phì, ăn 1 quả trứng mỗi ngày không ảnh hưởng đến
                huyết áp hoặc HbA1c.
              </li>
              <li>
                Ở trẻ mắc tiểu đường tuýp 1, ăn hơn 4 quả trứng mỗi tuần không
                làm thay đổi huyết áp hoặc lipid máu so với nhóm ăn ít hơn.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khuyến nghị chung: người khỏe mạnh có thể ăn khoảng 7-10 quả mỗi
              tuần, tương đương 1-2 quả mỗi ngày. Trẻ em, người già hoặc người
              vận động nhiều có thể điều chỉnh theo nhu cầu cá nhân. Người có
              bệnh nền nên tham khảo ý kiến bác sĩ hoặc chuyên gia dinh dưỡng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Ăn trứng đúng cách để tối ưu lợi ích
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để trứng phát huy tối đa lợi ích, bạn có thể lưu ý một số điểm
              sau:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chế biến lành mạnh bằng cách luộc, hấp hoặc ốp la ít dầu; hạn
                chế chiên ngập dầu hoặc dùng nhiều bơ động vật.
              </li>
              <li>
                Không ăn trứng sống vì có thể chứa vi khuẩn Salmonella, gây nguy
                cơ ngộ độc thực phẩm.
              </li>
              <li>
                Kết hợp trứng cùng rau xanh, bánh mì nguyên cám hoặc khoai lang
                để tăng chất xơ và giảm cảm giác ngấy.
              </li>
              <li>
                Ưu tiên trứng có nguồn gốc rõ ràng để đảm bảo vệ sinh và dinh
                dưỡng.
              </li>
              <li>
                Chia nhỏ khẩu phần, tránh ăn quá nhiều trứng trong một bữa để
                hạn chế đầy bụng, khó tiêu.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container62}
                alt="1 Tuần Nên Ăn Mấy Quả Trứng? Sự Thật Về Trứng Mà Bạn Cần Biết - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Quan niệm sai lầm về trứng
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Ăn nhiều trứng gây tăng cholesterol
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng có cholesterol nhưng không làm tăng cholesterol máu ở đa số
              người khỏe mạnh nếu ăn với lượng phù hợp và có chế độ ăn cân bằng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Chỉ nên ăn lòng trắng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lòng đỏ chứa nhiều dưỡng chất quý như choline, vitamin D và B12,
              vì vậy không nên bỏ lòng đỏ nếu không có chỉ định riêng.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Trứng gây nóng trong người
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cảm giác nóng thường đến từ cách chế biến nhiều dầu mỡ, không phải
              do bản thân trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận: Trứng là người bạn sức khỏe, không phải kẻ thù
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy 1 tuần nên ăn mấy quả trứng? Câu trả lời không cố định mà tùy
              vào sức khỏe, nhu cầu dinh dưỡng và lối sống của từng người. Tuy
              nhiên, ăn 1-2 quả mỗi ngày là hoàn toàn an toàn và có thể mang lại
              nhiều lợi ích nếu bạn biết cách lựa chọn và chế biến.
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Chọn trứng sạch.</li>
              <li>Chế biến lành mạnh.</li>
              <li>Kết hợp với thực phẩm giàu chất xơ.</li>
              <li>Duy trì chế độ ăn uống cân bằng và đa dạng.</li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy đưa trứng vào thực đơn hàng tuần một cách thông minh để tận
              dụng tối đa lợi ích mà loại thực phẩm nhỏ nhưng có võ này mang
              lại.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content62
