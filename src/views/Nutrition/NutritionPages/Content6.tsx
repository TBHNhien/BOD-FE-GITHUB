'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content6 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 6);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.image1blog27.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Su su xào trứng gà – Món ngon thanh nhẹ, dễ làm cho bữa cơm gia đình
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
              Su su xào trứng gà là món ăn dân dã, dễ chế biến nhưng vẫn đủ hấp
              dẫn để xuất hiện thường xuyên trong mâm cơm hằng ngày. Vị ngọt tự
              nhiên, thanh mát của susu khi kết hợp với độ béo mềm của trứng gà
              tạo nên một món xào đơn giản, dễ ăn và phù hợp với nhiều đối
              tượng, từ trẻ nhỏ đến người lớn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không cần quá nhiều nguyên liệu hay kỹ thuật cầu kỳ, chỉ với vài
              bước cơ bản là bạn đã có thể hoàn thành một đĩa su su xào trứng gà
              thơm ngon. Để món ăn tròn vị hơn, nhiều người ưu tiên chọn trứng
              tươi, chất lượng tốt như Pinky Egg – dòng trứng gà hồng của Mebi
              Farm nổi bật với lòng đỏ đậm màu tự nhiên, mùi thơm đặc trưng và
              vị béo thanh.
            </p>
          </div>

          <Image
            src={appImages.image1blog27}
            alt="Su su xào trứng gà – Món ngon thanh nhẹ, dễ làm cho bữa cơm gia đình - Hình 1"
            priority
            height={324}
            width={576}
            className="rounded-lg"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Su su xào trứng gà có gì hấp dẫn?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điểm thu hút của món ăn này nằm ở sự hài hòa giữa rau củ và đạm
              trứng. su su có vị ngọt nhẹ, độ giòn vừa phải, khi xào lên vẫn giữ
              được cảm giác tươi mát. Trong khi đó, trứng gà giúp món ăn thêm
              mềm, thơm và đậm đà hơn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đây cũng là món ăn phù hợp với những ngày bận rộn vì thời gian
              chuẩn bị nhanh, cách làm gọn, dễ kết hợp cùng cơm nóng. Nếu đang
              tìm một món ăn vừa quen thuộc vừa dễ biến tấu cho bữa cơm gia
              đình, su su xào trứng gà là lựa chọn rất đáng thử.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm su su xào trứng gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món su su xào trứng gà cho 2-3 người ăn, bạn có thể chuẩn
              bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>2 quả su su</li>
              <li>2-3 quả trứng gà</li>
              <li>2 tép tỏi băm</li>
              <li>Hành lá (nếu thích)</li>
              <li>Gia vị: muối, tiêu, nước mắm hoặc hạt nêm</li>
              <li>Dầu ăn</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món ăn thơm béo hơn, nên chọn trứng gà tươi và chất lượng
              ổn định. Pinky Egg là một gợi ý phù hợp khi chế biến món xào nhờ
              lòng đỏ dẻo, màu đậm tự nhiên, lòng trắng sánh và mùi vị thanh, ít
              tanh.
            </p>
            <Image
              src={appImages.image2blog27}
              alt="Su su xào trứng gà – Món ngon thanh nhẹ, dễ làm cho bữa cơm gia đình - Hình 2"
              height={324}
              width={576}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách làm su su xào trứng gà đơn giản tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Su su gọt vỏ, rửa sạch rồi thái sợi hoặc cắt lát mỏng tùy sở
              thích. Tỏi bóc vỏ, băm nhuyễn. Nếu có hành lá, bạn rửa sạch và cắt
              nhỏ.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà đập ra tô, thêm một chút muối hoặc hạt nêm rồi đánh nhẹ
              tay cho tan đều.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Xào su su
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bắc chảo lên bếp, cho một lượng dầu ăn vừa đủ. Khi dầu nóng, cho
              tỏi vào phi thơm. Tiếp theo, cho su su vào đảo nhanh trên lửa vừa
              đến lửa lớn để giữ độ giòn và màu xanh tự nhiên.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bạn có thể nêm trước một chút gia vị để su su thấm nhẹ, nhưng
              không nên xào quá lâu để tránh bị mềm nhũn.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Cho trứng vào chảo
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi su su gần chín tới, dàn đều nguyên liệu trong chảo rồi đổ
              trứng vào. Đợi trứng se nhẹ, sau đó đảo đều tay để trứng bám quanh
              sợi su su.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu thích món ăn mềm hơn, bạn có thể đảo nhẹ để trứng quyện đều.
              Nếu thích cảm giác rõ miếng trứng, hãy để trứng chín mặt rồi mới
              đảo sơ.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Hoàn thành món ăn
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi trứng đã chín tới, nêm nếm lại cho vừa khẩu vị. Thêm hành lá
              và một ít tiêu xay rồi tắt bếp. Món su su xào trứng gà nên dùng
              khi còn nóng để cảm nhận rõ vị ngọt của rau củ và hương thơm của
              trứng.
            </p>
            <Image
              src={appImages.image3blog27}
              alt="Su su xào trứng gà – Món ngon thanh nhẹ, dễ làm cho bữa cơm gia đình - Hình 3"
              height={383}
              width={576}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo nhỏ để món su su xào trứng gà ngon hơn
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Không xào su su quá lâu vì sẽ làm mất độ giòn tự nhiên.</li>
              <li>Đánh trứng vừa tan là được, không cần đánh quá mạnh.</li>
              <li>
                Phi tỏi thơm trước khi xào sẽ giúp món ăn dậy mùi hấp dẫn hơn.
              </li>
              <li>
                Nêm gia vị vừa phải để giữ được vị thanh tự nhiên của susu.
              </li>
              <li>
                Dùng trứng tươi sẽ giúp món ăn thơm, béo và màu sắc đẹp hơn.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao nhiều người chọn Pinky Egg khi chế biến món ăn hằng ngày?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg là dòng trứng gà hồng của Mebi Farm, được sản xuất trong
              hệ thống nông trại công nghệ cao theo quy trình khép kín. Sản phẩm
              được giới thiệu có xử lý diệt khuẩn bằng công nghệ UV, không rửa
              qua nước để giữ lớp màng sinh học tự nhiên của vỏ trứng. Ngoài ra,
              Pinky Egg còn được nhấn mạnh ở các đặc điểm như lòng đỏ đậm màu tự
              nhiên, lòng trắng sánh, mùi thơm đặc trưng và vị béo thanh.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ những đặc điểm đó, Pinky Egg phù hợp để chế biến nhiều món ăn
              quen thuộc như trứng chiên, trứng hấp, trứng luộc hay susu xào
              trứng gà. Khi dùng loại trứng có chất lượng ổn định, món ăn không
              chỉ ngon miệng hơn mà còn tạo cảm giác yên tâm hơn trong bữa cơm
              gia đình.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Susu xào trứng gà là món ăn đơn giản, dễ làm, nguyên liệu dễ tìm
              nhưng vẫn mang lại hương vị hài hòa và dễ ăn. Chỉ cần vài bước chế
              biến nhanh gọn, bạn đã có thể chuẩn bị một món ngon cho bữa cơm
              mỗi ngày.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn món ăn thêm thơm ngon và tròn vị, việc chọn trứng gà
              tươi, chất lượng như Pinky Egg cũng là một điểm đáng cân nhắc. Một
              món xào quen thuộc, thanh nhẹ nhưng vẫn đủ hấp dẫn để cả nhà
              thưởng thức ngon miệng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content6
