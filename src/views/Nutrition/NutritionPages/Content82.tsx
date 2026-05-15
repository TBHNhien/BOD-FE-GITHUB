'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content82 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 82)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container82.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Tổng Hợp 10 Món Ngon Từ Trứng Gà – Dễ Làm, Ăn Mãi Chẳng Ngán!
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
                Tháng 09 22, 2025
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
              Trứng gà là nguyên liệu quen thuộc trong mỗi gian bếp Việt. Không
              chỉ dễ chế biến, trứng gà còn mang đến nguồn dinh dưỡng dồi dào,
              rất tốt cho sức khỏe. Với chỉ một vài nguyên liệu đơn giản, bạn có
              thể biến tấu trứng gà thành nhiều món ăn ngon miệng, hấp dẫn cho
              bữa cơm hằng ngày.
            </p>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Dưới đây là 10 món ngon từ trứng gà cực dễ làm mà bạn nên thêm
              ngay vào thực đơn của mình!
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                1. Canh cà chua trứng gà
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Chỉ với 2 nguyên liệu chính: trứng gà và cà chua, bạn có thể nấu
                ngay một món canh thơm ngon, thanh mát trong vòng 10 phút. Món
                canh này không chỉ dễ ăn mà còn cung cấp nhiều vitamin như A, D…
                rất tốt cho sức khỏe.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri1Container82}
                  alt="Canh cà chua trứng gà - Hình 1"
                  width={500}
                  height={333}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                2. Khổ qua xào trứng gà
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Khổ qua xào trứng là món ăn quen thuộc, đơn giản nhưng lại đầy
                dinh dưỡng. Vị béo bùi của trứng giúp cân bằng độ đắng của khổ
                qua, tạo nên một món ăn dễ ăn, bổ dưỡng, giàu canxi và vitamin.
                Đây cũng là món ăn hỗ trợ tăng đề kháng, ngừa tiểu đường hiệu
                quả.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri2Container82}
                  alt="Khổ qua xào trứng gà - Hình 2"
                  width={500}
                  height={333}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                3. Trứng gà ốp la
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Món ăn &ldquo;quốc dân&rdquo; cho bữa sáng của mọi nhà! Chỉ cần
                một quả trứng gà, chiên vừa chín tới, ăn kèm bánh mì và chút
                nước tương hoặc tương ớt là bạn đã có ngay một bữa sáng nhanh
                gọn, đủ chất.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri3Container82}
                  alt="Trứng ốp la - Hình 3"
                  width={500}
                  height={333}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                4. Trứng cuộn rau củ
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Món trứng cuộn rau củ bắt mắt, giòn ngọt từ rau và béo mềm từ
                trứng sẽ khiến bữa cơm trở nên hấp dẫn hơn. Bạn có thể chấm với
                nước mắm chua ngọt hoặc nước tương đều rất hợp vị.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri4Container82}
                  alt="Trứng cuộn rau củ - Hình 4"
                  width={500}
                  height={500}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                5. Trứng chiên (trứng khuấy)
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Món ăn quen thuộc trong các bữa cơm gia đình, đặc biệt với sinh
                viên. Chỉ cần đập trứng, thêm chút hành lá, nêm gia vị đơn giản
                rồi chiên vàng là bạn đã có món ăn đưa cơm siêu tốc!
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri5Container82}
                  alt="Trứng chiên - Hình 5"
                  width={500}
                  height={280}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                6. Salad rau càng cua trộn trứng gà
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Salad rau càng cua trộn dầu giấm với trứng gà luộc là món ăn
                thanh mát, giàu chất xơ, vitamin và protein. Món này rất thích
                hợp để làm món phụ trong bữa ăn, hỗ trợ tiêu hóa và giữ dáng
                hiệu quả.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri6Container82}
                  alt="Salad trộn trứng gà - Hình 6"
                  width={500}
                  height={290}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                7. Trứng gà luộc
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Món ăn đơn giản nhưng lại rất giàu dinh dưỡng. Trứng gà luộc chẻ
                đôi, chấm với nước tương hoặc muối tiêu, ăn kèm rau luộc là đủ
                để có một bữa ăn nhẹ nhàng nhưng đầy đủ chất.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri7Container82}
                  alt="Trứng gà luộc - Hình 7"
                  width={500}
                  height={365}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                8. Cơm chiên trứng gà
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Món cơm chiên trứng vừa đơn giản vừa ngon miệng. Trứng giúp cơm
                có màu vàng đẹp mắt, thơm ngon, không bị khô hay ngán. Có thể
                kết hợp thêm rau củ hoặc xúc xích để tăng hương vị.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri8Container82}
                  alt="Cơm chiên - Hình 8"
                  width={500}
                  height={280}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                9. Trứng gà nướng
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Trứng gà nướng là món ăn vặt được nhiều người yêu thích, đặc
                biệt là học sinh, sinh viên. Trứng được làm chín từ bên trong,
                ăn kèm với muối tiêu chanh là “hết sẩy”. Bạn hoàn toàn có thể
                làm tại nhà với vài bước đơn giản.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri9Container82}
                  alt="Trứng gà nướng - Hình 9"
                  width={500}
                  height={541}
                  className="rounded-lg"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
                10. Trứng bọc thịt chiên
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Món ăn lạ miệng nhưng rất đáng thử. Bên ngoài là lớp thịt xay
                tẩm bột chiên giòn, bên trong là quả trứng luộc lòng đào béo
                ngậy. Món này cực hợp cho những ngày se lạnh hoặc khi bạn muốn
                đổi vị cho bữa cơm.
              </p>
              <div className="flex w-full justify-center">
                <Image
                  src={appImages.nutri10Container82}
                  alt="Trứng bọc thịt chiên - Hình 10"
                  width={500}
                  height={297}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Lời kết
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ với nguyên liệu chính là{' '}
              <span className="font-bold">trứng gà</span>, bạn hoàn toàn có thể
              chế biến được vô số món ăn ngon – từ món mặn đến món vặt. Hy vọng
              10 món ăn trên sẽ giúp bạn làm phong phú thực đơn hằng ngày mà
              không tốn quá nhiều thời gian nấu nướng.
            </p>
            <p className="text-sm font-medium leading-5 md:text-base md:leading-6">
              Chúc bạn nấu ăn vui và ngon miệng mỗi ngày nhé!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content82
