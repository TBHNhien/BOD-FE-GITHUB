'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content4 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 4)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.blog25Container5.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà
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
              Sushi trứng cuộn rong biển là món ăn đơn giản nhưng rất thu hút
              nhờ hình thức nhỏ gọn, xinh mắt và hương vị dễ ăn. Sự kết hợp giữa
              cơm dẻo, trứng cuộn béo thơm và rong biển đậm vị tạo nên một món
              ăn phù hợp cho bữa sáng, bữa xế hoặc những hôm muốn đổi vị cho cả
              nhà.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cầu kỳ như nhiều kiểu sushi khác, món này có nguyên liệu khá
              quen thuộc và cách làm cũng không quá khó. Chỉ cần một chút khéo
              tay là bạn đã có thể làm ra những phần sushi trứng cuộn gọn gàng,
              ngon miệng ngay tại nhà.
            </p>
          </div>
          <div className="flex w-full justify-center">
            <Image
              src={appImages.blog25Container5}
              alt="Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà - Hình 1"
              priority
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm sushi trứng cuộn rong biển
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món sushi trứng cuộn rong biển, bạn có thể chuẩn bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>4 quả trứng gà</li>
              <li>Cơm nóng</li>
              <li>Rong biển cắt thành dải nhỏ</li>
              <li>Mè rang</li>
              <li>Một ít muối, đường, giấm gạo</li>
              <li>Dầu ăn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với món này, phần trứng là điểm nhấn khá rõ nên nhiều người thường
              ưu tiên chọn trứng tươi để miếng trứng lên màu đẹp và béo thơm
              hơn. Nếu muốn thành phẩm bắt mắt hơn, bạn có thể chọn loại trứng
              có lòng đỏ đậm màu tự nhiên như{' '}
              <span className="font-bold">Pinky Egg</span> của{' '}
              <span className="font-bold">Mebi Farm</span>.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm sushi trứng cuộn rong biển đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Chuẩn bị cơm
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cơm nên dùng khi còn ấm để dễ nắm hơn. Nếu thích vị thanh nhẹ kiểu
              sushi, bạn có thể trộn cơm với một ít giấm gạo, đường và muối, sau
              đó để nguội bớt rồi chia thành từng phần nhỏ vừa ăn.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog25Container1}
                alt="Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà - Hình 2"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Làm trứng cuộn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đập trứng vào tô, thêm một chút muối rồi đánh nhẹ cho tan đều. Sau
              đó tráng trứng trên chảo chống dính với lửa nhỏ đến vừa. Khi trứng
              chín, cuộn lại nhẹ tay rồi cắt thành từng miếng vừa với phần cơm
              nắm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để phần trứng mềm, đều màu và nhìn ngon mắt hơn, nên dùng trứng
              tươi, chất lượng ổn định. Đây cũng là lý do nhiều người thích chọn
              Pinky Egg khi làm các món có trứng là phần nổi bật.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog25Container2}
                alt="Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà - Hình 3"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Tạo hình sushi
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặt một miếng trứng lên trên phần cơm nắm, rồi dùng dải rong biển
              quấn quanh để cố định lại. Làm lần lượt đến hết nguyên liệu là
              hoàn thành.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog25Container3}
                alt="Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà - Hình 4"
                height={324}
                width={576}
              />
            </div>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Hoàn thiện món ăn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi tạo hình xong, bạn có thể rắc thêm mè rang để món ăn thơm
              hơn. Sushi trứng cuộn rong biển có thể dùng ngay, hoặc bày ra đĩa
              làm món ăn nhẹ, món đổi vị cho gia đình hay chuẩn bị cho hộp cơm
              mang đi.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.blog25Container4}
                alt="Sushi trứng cuộn rong biển – Món ngon đẹp mắt, dễ làm tại nhà - Hình 5"
                height={324}
                width={576}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo để sushi trứng cuộn rong biển ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Cơm nên là cơm dẻo vừa để dễ nắm và giữ form.</li>
              <li>Trứng nên chiên mỏng để dễ cuộn và không bị khô.</li>
              <li>Rong biển cắt vừa tay sẽ giúp món ăn gọn và đẹp hơn.</li>
              <li>Không nên nêm trứng quá đậm để vị món ăn hài hòa hơn.</li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sushi trứng cuộn rong biển là món ăn vừa đẹp mắt vừa dễ thực hiện,
              phù hợp cho nhiều dịp khác nhau. Chỉ với vài nguyên liệu quen
              thuộc, bạn đã có thể làm ra một món ăn ngon, gọn gàng và khá thú
              vị để đổi vị cho bữa ăn hằng ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món ăn trông hấp dẫn hơn từ màu sắc đến hương vị, bạn có
              thể chọn trứng tươi như Pinky Egg để phần trứng cuộn lên màu đẹp
              và béo thơm hơn.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content4
