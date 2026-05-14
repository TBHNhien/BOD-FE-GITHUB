'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content59 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 59)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri3Container32.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Khi Trẻ Nhỏ Được Học Về Trứng Sạch – Bài Học Nhỏ, Ý Nghĩa Lớn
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
                Tháng 10 24, 2025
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
              <strong>
                Dạy trẻ nhỏ hiểu về trứng sạch là cách gieo mầm ý thức ăn sạch,
                sống lành mạnh và trân trọng thiên nhiên ngay từ những điều giản
                dị nhất.
              </strong>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Học từ quả trứng – bắt đầu hành trình hiểu về thực phẩm sạch
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong bữa ăn hàng ngày, quả trứng là món quen thuộc, giàu dinh
              dưỡng và được hầu hết trẻ em yêu thích. Nhưng ít ai nhận ra rằng,{' '}
              <strong>
                một quả trứng gà nhỏ bé có thể trở thành “bài học đầu đời”
              </strong>{' '}
              về sự chăm chỉ, trách nhiệm và ý nghĩa của việc ăn sạch, sống
              xanh.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trẻ nhỏ được học về{' '}
              <strong>nguồn gốc của trứng gà sạch</strong> – hiểu rằng để có một
              quả trứng tươi ngon là cả một quá trình chăm sóc kỹ lưỡng, chọn
              lọc thức ăn tự nhiên, không kháng sinh – các em sẽ dần hình thành{' '}
              <strong>
                ý thức trân trọng thực phẩm và tôn trọng thiên nhiên.
              </strong>
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng sạch – câu chuyện về sự thật, sự tin cậy và tình yêu lao
              động
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với trẻ em, quả trứng không chỉ là thực phẩm, mà còn là{' '}
              <strong>cầu nối để hiểu về lao động chân thật.</strong> Đằng sau
              mỗi quả trứng gà sạch là công việc tỉ mỉ của người công nhân:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chọn giống gà khỏe mạnh, chăm bằng khẩu phần thức ăn riêng.
              </li>
              <li>
                Giữ chuồng trại sạch sẽ, không kháng sinh, không chất tăng
                trọng.
              </li>
              <li>
                Kiểm tra từng quả trứng để đảm bảo an toàn trước khi đến tay
                người tiêu dùng.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi được kể nghe những điều này, trẻ sẽ{' '}
              <strong>nhận ra giá trị của sự cần cù và trung thực</strong>, hai
              phẩm chất quý mà giáo dục hiện đại luôn hướng tới.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri3Container32}
              alt="Trứng gà sạch Pinky Egg - Hình 1"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trẻ em và bài học về “ăn sạch, sống lành”
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhiều nghiên cứu giáo dục chỉ ra rằng:
            </p>
            <blockquote className="text-sm italic leading-5 md:text-base md:leading-6">
              “Khi trẻ được tiếp xúc với kiến thức về thực phẩm sạch, các em
              hình thành thói quen ăn uống lành mạnh và tôn trọng môi trường
              hơn.”
            </blockquote>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà sạch là ví dụ đơn giản, gần gũi để dạy trẻ:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Biết{' '}
                <strong>
                  phân biệt thực phẩm an toàn và thực phẩm kém chất lượng.
                </strong>
              </li>
              <li>
                Hiểu vì sao <strong>“sạch” không chỉ là bề ngoài</strong>, mà là
                quy trình đảm bảo sức khỏe cho con người và hành tinh.
              </li>
              <li>
                Học cách <strong>biết ơn người làm ra thực phẩm</strong> – một
                giá trị giáo dục đạo đức sâu sắc.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Học qua trải nghiệm – gieo mầm yêu thiên nhiên
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc cho trẻ{' '}
              <strong>
                trực tiếp quan sát trứng, vẽ hình, hoặc tìm hiểu cấu tạo bên
                trong
              </strong>{' '}
              cũng là cách dạy trẻ thông minh và hiệu quả. Thông qua những hoạt
              động nhỏ như:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Quan sát sự khác biệt giữa trứng sạch và trứng thông thường.
              </li>
              <li>Học cách bảo quản trứng, nấu món ăn từ trứng.</li>
              <li>
                Làm thí nghiệm “trứng nảy mầm” hay “vỏ trứng tan trong giấm” để
                hiểu phản ứng hóa học.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Gieo thói quen tốt – vun đắp tương lai xanh
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Việc giáo dục trẻ nhỏ về thực phẩm sạch không cần bắt đầu bằng
              những bài học lớn lao, mà chỉ cần khơi gợi từ những điều quen
              thuộc mỗi ngày. Một quả trứng sạch trên bàn ăn, một câu chuyện nhỏ
              trước bữa cơm, một buổi nấu ăn cùng cha mẹ — tất cả đều có thể trở
              thành{' '}
              <strong>
                cơ hội để dạy trẻ sống lành, biết ơn và yêu thương.
              </strong>
            </p>
            <blockquote className="text-sm italic leading-5 md:text-base md:leading-6">
              “Khi trẻ hiểu rằng bữa ăn ngon đến từ thiên nhiên và sự chăm sóc,
              chúng sẽ biết cách trân trọng từng miếng ăn và từng bàn tay lao
              động.”
            </blockquote>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Kết luận
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Học về trứng sạch không chỉ là học về một loại thực phẩm. Đó là{' '}
              <strong>bài học về giá trị sống</strong>, về mối liên kết giữa con
              người – thiên nhiên – và sự tử tế trong cách chúng ta chọn lựa
              thực phẩm mỗi ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu người lớn gieo cho trẻ{' '}
              <strong>niềm yêu với sự sạch sẽ, trung thực và bền vững</strong>,
              thì từ những điều nhỏ bé như quả trứng,{' '}
              <strong>
                chúng ta đang nuôi dưỡng một tương lai xanh và an toàn hơn cho
                tất cả.
              </strong>
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content59
