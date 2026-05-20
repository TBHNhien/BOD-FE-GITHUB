'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content7 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 7)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog28Container1.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng cuộn rong biển – món trứng đơn giản nhưng đẹp mắt, dễ làm tại
            nhà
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
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu đã quen với trứng chiên hay trứng luộc, bạn có thể thử đổi vị
              với trứng cuộn rong biển – một món ăn kiểu Hàn – Nhật vừa lạ
              miệng, vừa rất dễ làm. Món này có lớp trứng mềm, cuộn nhiều lớp
              xen kẽ rong biển thơm nhẹ, ăn không ngán và đặc biệt nhìn rất bắt
              mắt.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần nguyên liệu cầu kỳ, chỉ với vài quả trứng và một ít rong
              biển là bạn đã có thể làm được món ăn vừa ngon vừa “xịn” ngay tại
              nhà.
            </p>
          </div>
          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog28Container1}
              alt="Trứng cuộn rong biển – món trứng đơn giản nhưng đẹp mắt, dễ làm tại nhà - Hình 1"
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng cuộn rong biển
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món trứng cuộn rong biển tại nhà, bạn có thể chuẩn bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>3-4 quả trứng gà</li>
              <li>1-2 lá rong biển khô</li>
              <li>Hành lá (tuỳ thích)</li>
              <li>Gia vị: muối, tiêu</li>
              <li>Dầu ăn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để món ăn ngon hơn, nên dùng trứng tươi, lòng đỏ đậm và ít tanh.
              Những loại trứng sạch như{' '}
              <span className="font-bold">Pinky Egg</span> của{' '}
              <span className="font-bold">Mebi Farm</span> thường cho thành phẩm
              mềm, thơm và màu sắc đẹp hơn khi chiên . Trứng được sản xuất theo
              quy trình kiểm soát chặt chẽ nên chất lượng ổn định và an toàn khi
              sử dụng .
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng cuộn rong biển
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hành lá: rửa sạch, cắt nhỏ.
              <br />
              Rong biển: Chọn loại rong biển cuộn cơm (nori), cắt thành các
              miếng hình chữ nhật có kích thước nhỏ hơn chiều ngang của chảo một
              chút để khi cuộn không bị thừa ra ngoài.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Đánh trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập trứng vào tô, nêm thêm một chút gia vị (muối, hạt nêm, tiêu).
              <br />
              Mẹo nhỏ: Thêm 1 muỗng cà phê nước lọc hoặc sữa tươi không đường để
              trứng sau khi chiên có độ mềm, xốp và không bị khô.
              <br />
              Cho hành lá vào, khuấy nhẹ tay cho tan đều gia vị. Tránh đánh quá
              mạnh tay tạo nhiều bọt khí, khiến bề mặt trứng bị rỗ khi chiên.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Chiên lớp trứng đầu tiên
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm nóng chảo chống dính với lửa nhỏ. Dùng cọ phết hoặc giấy thấm
              dầu thoa một lớp mỏng đều khắp mặt chảo.
              <br />
              Đổ một lớp trứng mỏng, láng đều mặt chảo.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Cuộn trứng với rong biển
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi mặt trên của trứng còn hơi ướt (chưa chín hoàn toàn), đặt
              miếng rong biển lên trên. Việc này giúp rong biển dính chặt vào
              trứng, không bị rời rạc khi cắt.
              <br />
              Dùng đũa hoặc xẻng cuộn trứng lại từ từ, sau đó đẩy cuộn trứng về
              một phía mép chảo.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Tạo nhiều lớp để trứng dày và đẹp
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Phết thêm một lớp dầu mỏng vào khoảng trống của chảo. Đổ tiếp lớp
              trứng mới vào sao cho lớp trứng này nối liền với cuộn cũ.
              <br />
              Khi lớp mới vừa se mặt, tiếp tục cuộn vòng lên lớp cũ. Lặp lại cho
              đến khi hết trứng.
              <br />
              Lưu ý: Giữ lửa thật nhỏ để trứng chín đều và có màu vàng óng,
              không bị cháy sém.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 6: Hoàn thành và Trình bày
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lấy cuộn trứng ra khay, để nguội khoảng 2-3 phút (việc này giúp
              kết cấu trứng ổn định, khi cắt không bị nát).
              <br />
              Dùng dao sắc cắt thành từng khoanh vừa ăn (khoảng 1.5cm - 2cm).
              <br />
              Trình bày ra đĩa, chấm kèm tương cà hoặc tương ớt để tăng thêm
              hương vị.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog28Container2}
                alt="Trứng cuộn rong biển – món trứng đơn giản nhưng đẹp mắt, dễ làm tại nhà - Hình 2"
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo nhỏ để món trứng ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Dùng chảo chống dính để cuộn dễ hơn</li>
              <li>Chiên lửa nhỏ để trứng không bị cháy</li>
              <li>Không đổ trứng quá dày</li>
              <li>Có thể thêm cà rốt, xúc xích hoặc phô mai để đổi vị</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng cuộn rong biển là món ăn đơn giản nhưng rất dễ gây ấn tượng
              nhờ hình thức đẹp và hương vị nhẹ nhàng, dễ ăn. Chỉ cần một chút
              khéo léo khi cuộn là bạn đã có ngay một món trứng mới lạ, phù hợp
              cho cả bữa cơm gia đình lẫn những bữa ăn nhanh gọn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu đang tìm một món trứng vừa dễ làm vừa “đổi gió” so với các món
              quen thuộc, đây là lựa chọn rất đáng thử.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content7
