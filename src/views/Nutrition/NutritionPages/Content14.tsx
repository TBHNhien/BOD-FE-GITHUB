'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content14 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 14);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.image1Blog35.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Sandwich trứng mayo với Pinky Egg – Bữa sáng nhanh gọn, béo mịn,
            không ngấy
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
                Tháng 8 27, 2025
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
          <div className="flex flex-col gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sandwich trứng mayo là một trong những món ăn sáng đơn giản nhưng
              cực kỳ “gây nghiện” nhờ kết cấu mềm mịn, vị béo nhẹ và dễ ăn với
              mọi lứa tuổi. Chỉ cần vài nguyên liệu quen thuộc, bạn đã có thể
              chuẩn bị một bữa sáng đủ chất trong chưa đầy 10 phút.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi kết hợp cùng trứng gà Pinky Egg, món sandwich trở nên hấp dẫn
              hơn nhờ lòng đỏ béo dẻo, lòng trắng mịn và hương vị tự nhiên không
              tanh. Thành phẩm không chỉ ngon miệng mà còn đẹp mắt, phù hợp cho
              cả bữa sáng tại nhà lẫn mang đi làm, đi học.
            </p>
          </div>

          <Image
            src={appImages.image1Blog35}
            alt="Sandwich trứng mayo với Pinky Egg – Bữa sáng nhanh gọn, béo mịn, không ngấy - Hình 1"
            priority
            className="rounded-lg"
          />

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao sandwich trứng ngon hơn khi dùng Pinky Egg?
            </h2>
            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Chất lượng tươi ngon:
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Trứng gà Pinky Egg được sản xuất theo quy trình kiểm soát nghiêm
                ngặt, đảm bảo độ tươi và sạch, giúp món ăn đạt được độ mềm mịn
                hoàn hảo.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Hương vị tự nhiên, không tanh:
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Lòng đỏ đậm vị, béo nhẹ giúp phần nhân sandwich thơm ngon hơn mà
                không cần nêm nếm quá nhiều.
              </p>
            </div>
            <div>
              <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
                Dinh dưỡng cân bằng:
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Giàu protein, vitamin và khoáng chất, phù hợp cho bữa sáng nhanh
                gọn nhưng vẫn đủ năng lượng cho ngày dài.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Chuẩn bị nguyên liệu (Dành cho 2 phần ăn)
            </h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà Pinky Egg: 3-4 quả</li>
              <li>Bánh mì sandwich: 4 lát</li>
              <li>Mayonnaise: 2–3 muỗng canh</li>
              <li>Muối: ¼ muỗng cà phê</li>
              <li>Tiêu: ¼ muỗng cà phê</li>
              <li>Đường: ½ muỗng cà phê (tùy chọn)</li>
              <li>Mù tạt: ½ muỗng cà phê (tùy chọn)</li>
              <li>Xà lách hoặc dưa leo: vừa đủ</li>
            </ul>
            <Image
              src={appImages.image2Blog35}
              alt="Sandwich trứng mayo với Pinky Egg – Bữa sáng nhanh gọn, béo mịn, không ngấy - Hình 2"
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm sandwich trứng mayo với Pinky Egg
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Luộc trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho trứng vào nồi, đổ nước ngập trứng và luộc khoảng 8–10 phút để
              trứng chín hoàn toàn. <br />
              Sau đó vớt ra, ngâm nước lạnh 3–5 phút rồi bóc vỏ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <span className="italic">Mẹo</span>: Không nên luộc quá lâu để
              tránh lòng đỏ bị khô và xuất hiện viền xanh.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Nghiền trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho trứng vào tô, dùng nĩa nghiền nhuyễn. <br />
              Bạn có thể giữ lại một chút lợn cợn để tạo cảm giác ngon miệng hơn
              khi ăn.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Trộn nhân trứng mayo
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thêm mayonnaise, muối, tiêu (và mù tạt nếu thích) vào trứng.{' '}
              <br />
              Trộn đều đến khi hỗn hợp sánh mịn, béo vừa phải.
            </p>

            <p className="text-sm italic leading-5 md:text-base md:leading-6">
              Mẹo:
            </p>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Cho mayonnaise từ từ để dễ điều chỉnh độ béo</li>
              <li>Có thể thêm 1-2 muỗng cà phê sữa tươi để nhân mềm mịn hơn</li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Kẹp sandwich
            </h3>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phết đều hỗn hợp trứng lên một lát bánh mì. <br />
              Thêm xà lách hoặc dưa leo để tăng độ tươi mát. <br /> Đặt lát bánh
              còn lại lên trên, cắt đôi là có thể thưởng thức.
            </p>

            <Image
              src={appImages.image3Blog35}
              alt="Sandwich trứng mayo với Pinky Egg – Bữa sáng nhanh gọn, béo mịn, không ngấy - Hình 3"
              className="rounded-lg"
              //   height={324}
              //   width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo nhỏ để sandwich ngon hơn
            </h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Dùng bánh mì mềm (sandwich Nhật) để không bị khô</li>
              <li>Phết một lớp bơ mỏng lên bánh để tăng độ thơm</li>
              <li>Ăn ngay sau khi làm để giữ độ tươi ngon</li>
              <li>Có thể để lạnh 1–2 tiếng nếu thích ăn kiểu mát nhe</li>
            </ul>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Gợi ý biến tấu
            </p>

            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Sandwich trứng bơ: thêm lát bơ chin béo mịn</li>
              <li>Sandwich trứng cá ngử: trộn thêm tuna</li>
              <li>Sandwich trứng phô mai: thêm lát cheese tan chảy</li>
              <li>Sandwich trứng kiểu Hàn: thêm bắp cải và chút đường</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một món ăn càng đơn giản thì càng cần nguyên liệu chất lượng. Với
              trứng gà Pinky Egg, bạn dễ dàng tạo ra phần nhân sandwich mịn, béo
              vừa và thơm tự nhiên trong từng miếng ăn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu lại công thức và bắt đầu ngày mới thật nhẹ nhàng với một chiếc
              sandwich trứng ngon lành – thử ngay cùng Pinky Egg để cảm nhận sự
              khác biệt từ những điều nhỏ nhất.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content14
