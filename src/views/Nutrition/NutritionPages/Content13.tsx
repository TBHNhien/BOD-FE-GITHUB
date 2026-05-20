'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content13 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 13)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog34Container1.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận
            rộn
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
              Có những ngày bận đến mức chỉ muốn làm nhanh một món{' '}
              <span className="font-bold">dễ nấu – dễ ăn – đủ chất</span> cho cả
              nhà. Lúc này, trứng sốt cà chua là lựa chọn an toàn mà không hề
              nhàm: <span className="font-bold">trứng mềm béo</span>, sốt cà{' '}
              <span className="font-bold">chua ngọt dịu</span>, ăn cùng cơm nóng
              là “trôi” lúc nào không hay.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi dùng{' '}
              <span className="font-bold">
                trứng gà Pinky Egg – trứng sạch của Mebi Farm
              </span>
              , món sốt cà lại càng “nâng cấp” nhờ lòng đỏ đậm màu, thơm béo tự
              nhiên và không tanh, giúp phần trứng mềm mịn, vàng óng đẹp mắt.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần vài nguyên liệu quen thuộc, mình vào bếp thôi nhé!
            </p>
          </div>
          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog34Container1}
              alt="Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn - Hình 1"
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao món này “hợp” Pinky Egg?
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Lòng đỏ đậm màu – béo nhẹ, lên màu vàng óng rất đẹp khi áo sốt.
              </li>
              <li>
                Trứng tươi – không tanh, ăn cùng cà chua vẫn thanh, không bị
                “ngấy”.
              </li>
              <li>Kết cấu mềm mịn, trứng không bị khô hay bở khi rim sốt.</li>
              <li>
                An tâm cho cả nhà vì trứng sạch, phù hợp bữa cơm hằng ngày.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu (2-3 người)
            </h2>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                3-4 quả <span className="font-bold">trứng gà Pinky Egg</span>
              </li>
              <li>2-3 quả cà chua chín</li>
              <li>500–550ml nước</li>
              <li>1 ít hành lá</li>
              <li>1 tép tỏi hoặc hành tím (có thì thơm hơn)</li>
              <li>1 muỗng dầu ăn hoặc bơ</li>
              <li>Gia vị: muối, tiêu, đường, nước mắm</li>
            </ul>
            <Image
              src={appImages.blog34Container2}
              alt="Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn - Hình 2"
              height={324}
              width={576}
            />
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để món ăn đạt độ thơm béo lý tưởng và màu sắc bắt mắt, việc lựa
              chọn trứng gà tươi với chất lượng ổn định là yếu tố then chốt.
              Pinky Egg là một gợi ý hoàn hảo cho các món chiên nhờ ưu điểm lòng
              đỏ đậm màu tự nhiên, mang lại hương vị béo thanh tinh tế và mùi
              thơm đặc trưng khó cưỡng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm trứng sốt cà chua Pinky Egg
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nhanh cho gọn
            </h3>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Cà chua rửa sạch,{' '}
                <span className="font-bold">băm nhỏ hoặc cắt hạt lựu </span>(băm
                nhỏ sẽ nhanh ra sốt và mịn hơn).
              </li>
              <li>Tỏi/hành tím băm nhuyễn.</li>
              <li>Hành lá rửa sạch, cắt nhỏ để rắc cuối cùng.</li>
            </ul>
            <Image
              src={appImages.blog34Container3}
              alt="Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn - Hình 3"
              height={324}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Làm phần trứng mềm
            </h3>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>
                Đập trứng <span className="font-bold">Pinky Egg </span>ra tô,
                nêm nhẹ một nhúm muối rồi khuấy đều.
              </li>
              <li>Làm nóng chảo, cho ít dầu/bơ vào cho thơm.</li>
              <li>
                Đổ trứng vào và đảo nhẹ tay đến khi trứng{' '}
                <span className="font-bold">
                  vừa se mặt, chín khoảng 70-80%
                </span>{' '}
                thì gắp ra để riêng.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mẹo nhỏ: Chiên trứng để “vừa chín tới” để lúc áo sốt trứng vẫn
              <span className="font-bold">
                {' '}
                mềm mượt – béo nhẹ – không bị khô
              </span>
              .
            </p>
            <Image
              src={appImages.blog34Container4}
              alt="Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn - Hình 4"
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Nấu sốt cà chua chua ngọt dịu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Dùng lại chảo, cho thêm một ít dầu/bơ, phi tỏi/hành tím đến khi
              thơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho cà chua vào đảo nhanh 20-30 giây, thêm{' '}
              <span className="font-bold">2-3 muỗng canh nước</span> rồi đậy nắp
              khoảng <span className="font-bold">1 phút</span> cho cà mềm nhanh.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mở nắp, dầm nhẹ cho cà ra sốt, nêm:
            </p>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>1/2 muỗng cà phê đường </li>
              <li>1 muỗng cà phê nước mắm </li>
              <li>Chút tiêu tùy thích</li>
            </ul>
            <Image
              src={appImages.blog34Container5}
              alt="Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn - Hình 5"
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Áo trứng – hoàn thiện
            </h3>
            <ul className="list-inside list-disc space-y-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Cho trứng đã chiên vào chảo sốt.</li>
              <li>
                Đảo thật nhẹ tay 30-60 giây cho sốt bám đều, thấy trứng “mướt”
                là tắt bếp.
              </li>
              <li>Rắc hành lá lên trên để món ăn thơm hơn và đẹp mắt hơn.</li>
            </ul>
            <Image
              src={appImages.blog34Container6}
              alt="Trứng sốt cà chua Pinky Egg – Món ăn nhanh gọn cho những ngày bận rộn - Hình 6"
              height={383}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thưởng thức
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng sốt cà chua ngon nhất khi ăn cùng{' '}
              <span className="font-bold">cơm nóng</span>. Vị cà chua{' '}
              <span className="font-bold">chua ngọt</span> dịu hòa cùng trứng{' '}
              <span className="font-bold">béo mềm</span> giúp bữa ăn vừa ngon
              miệng, vừa nhẹ bụng mà không hề ngán.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng Pinky Egg của Mebi Farm không chỉ làm món ăn hấp dẫn hơn nhờ
              màu vàng óng đặc trưng và độ mềm mịn tự nhiên, mà còn mang đến
              nguồn dinh dưỡng an toàn, giàu protein và vitamin cho cả gia đình.
              Từ bữa trưa nhanh gọn đến bữa tối ấm cúng, món trứng sốt cà chua
              với Pinky Egg luôn là lựa chọn tiện lợi – ngon miệng – tròn vị cho
              những ngày bận rộn nhưng vẫn muốn chăm bữa cơm nhà thật chất
              lượng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content13
