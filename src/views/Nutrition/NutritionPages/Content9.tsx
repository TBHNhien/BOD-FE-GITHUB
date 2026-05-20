'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content9 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 9)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog30Container1.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm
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
              Cách làm trứng chiên lòng đào sốt chua ngọt mềm béo, đậm vị, cực
              hao cơm. Bí quyết chiên trứng đẹp, lòng đào chuẩn và chan sốt ngon
              tại nhà.
            </p>
          </div>
          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog30Container1}
              alt="Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm - Hình 1"
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng chiên lòng đào sốt chua ngọt – Món ăn quen mà lạ, ai ăn cũng
              mê
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chiên là món quá quen thuộc trong bữa cơm gia đình, nhưng
              chỉ cần thêm một lớp sốt chua ngọt đậm đà ở trên là hương vị đã
              khác hẳn. Phần lòng trắng viền giòn nhẹ, lòng đỏ còn sánh mềm, khi
              ăn cùng nước sốt chua ngọt lại càng trở nên cuốn vị và rất đưa
              cơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điểm hấp dẫn của món này nằm ở sự tương phản thú vị: trứng chiên
              lòng đào béo mềm kết hợp với phần sốt sánh nhẹ, chua ngọt hài hòa.
              Món ăn không cầu kỳ, nguyên liệu đơn giản nhưng thành phẩm lại rất
              bắt vị, phù hợp cho cả bữa trưa lẫn bữa tối nhanh gọn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm trứng chiên lòng đào sốt chua ngọt
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Cho 2-3 phần ăn:
            </h3>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng gà: 3-4 quả</li>
              <li>Cà chua: 2 quả</li>
              <li>Tương cà: 1 muỗng canh</li>
              <li>Nước mắm: 1 muỗng cà phê</li>
              <li>Đường: 1-1,5 muỗng cà phê</li>
              <li>Giấm hoặc nước cốt chanh: 1 muỗng cà phê</li>
              <li>Hành tím: 1 củ</li>
              <li>Tỏi: 2 tép</li>
              <li>Dầu ăn: 2-3 muỗng canh</li>
              <li>Tiêu: 1/4 muỗng cà phê</li>
              <li>Hành lá hoặc ngò, nếu thích</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng chiên lòng đào sốt chua ngọt
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Chuẩn bị phần sốt
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                Cà chua rửa sạch, băm nhỏ hoặc xay sơ. Hành tím và tỏi bóc vỏ,
                băm nhuyễn.
              </p>
              <p>
                Pha sẵn hỗn hợp gồm tương cà, nước mắm, đường và giấm hoặc nước
                cốt chanh để khi nấu sốt dễ cân vị hơn.
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container2}
                alt="Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm - Hình 2"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Chiên trứng lòng đào
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                Làm nóng chảo với lượng dầu vừa đủ. Khi dầu nóng, đập từng quả
                trứng vào chảo và chiên trên lửa vừa.
              </p>
              <p>
                Chiên đến khi lòng trắng vừa chín, viền hơi giòn nhưng lòng đỏ
                vẫn còn mềm và sánh thì gắp ra đĩa.
              </p>
              <p>
                Đây là bước quyết định độ ngon của món ăn, vì trứng cần giữ được
                lòng đào để khi chan sốt lên vẫn có độ béo mềm đặc trưng. Nếu
                dùng trứng tươi, lòng đỏ béo và chắc như trứng gà Pinky Egg,
                phần trứng sau khi chiên sẽ lên màu đẹp và hấp dẫn hơn.
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container3}
                alt="Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm - Hình 3"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Nấu sốt chua ngọt
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                Dùng chảo khác hoặc chắt bớt dầu trong chảo vừa chiên, phi thơm
                hành tím và tỏi. Cho cà chua vào xào đến khi mềm, rồi thêm phần
                hỗn hợp gia vị đã pha.
              </p>
              <p>
                Đảo đều trên lửa nhỏ đến khi phần sốt sánh lại. Nếm thử để điều
                chỉnh vị chua, ngọt và mặn sao cho hài hòa.
              </p>
              <p>
                Phần sốt ngon là phần sốt có độ sệt vừa phải, không quá loãng để
                khi chan lên trứng vẫn bám đều trên bề mặt.
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container4}
                alt="Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm - Hình 4"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Chan sốt lên trứng
            </h3>
            <div className="space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <p>
                Xếp trứng chiên lòng đào ra đĩa, sau đó chan phần sốt chua ngọt
                nóng lên trên.
              </p>
              <p>
                Có thể rắc thêm chút tiêu hoặc hành lá cắt nhỏ để món ăn nhìn
                hấp dẫn hơn.
              </p>
            </div>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog30Container5}
                alt="Trứng chiên lòng đào sốt chua ngọt – Món đơn giản nhưng cực hao cơm - Hình 5"
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bí quyết để món trứng chiên lòng đào sốt chua ngọt ngon hơn
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Chiên trứng trên lửa vừa để lòng trắng chín đều mà lòng đỏ không
                bị đặc.
              </li>
              <li>Không nên chiên quá lâu vì trứng sẽ mất độ mềm.</li>
              <li>
                Sốt nên nấu riêng rồi chan lên trên thay vì đảo trứng trong sốt,
                như vậy sẽ giữ được lòng đào đẹp hơn.
              </li>
              <li>Cà chua chín đỏ sẽ giúp sốt có màu đẹp và vị dịu hơn.</li>
              <li>
                Chọn trứng tươi sẽ giúp lòng đỏ béo, thơm và ít tanh hơn khi chế
                biến.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao món này dễ “hao cơm”?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn này hấp dẫn ở chỗ rất dễ làm nhưng hương vị lại tròn vị.
              Trứng chiên béo mềm vốn đã dễ ăn, khi kết hợp với sốt chua ngọt
              lại càng kích thích vị giác, nhất là khi ăn cùng cơm nóng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần một đĩa trứng chiên sốt chua ngọt đơn giản cũng đủ làm bữa
              cơm trở nên đậm đà hơn rất nhiều.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chiên lòng đào sốt chua ngọt là món ăn phù hợp cho những
              ngày muốn nấu nhanh nhưng vẫn ngon miệng. Chỉ với vài nguyên liệu
              quen thuộc, bạn đã có thể làm ra món ăn có phần trứng mềm béo,
              lòng đào hấp dẫn và lớp sốt chua ngọt cực kỳ bắt cơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu lại công thức này để đổi vị cho bữa cơm gia đình nhé.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content9
