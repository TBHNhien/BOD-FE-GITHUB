'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content1 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 1);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog22Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng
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
              Bột chiên trứng từ lâu đã là món ăn vặt &quot;quốc dân&quot; chinh
              phục mọi thực khách bởi sự đối lập thú vị: lớp vỏ ngoài vàng rực,
              giòn rụm bao bọc lấy phần nhân bột mềm dẻo, quyện cùng trứng béo
              ngậy và nước chấm đậm đà. Chẳng cần ra hàng quán vỉa hè, bạn hoàn
              toàn có thể tái hiện hương vị gây nghiện này ngay tại gian bếp gia
              đình với quy trình chế biến khá đơn giản.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Linh hồn của món ăn nằm ở sự giao thoa giữa kết cấu dai mềm, lớp
              cháy cạnh giòn nhẹ và mùi thơm đặc trưng của trứng gà. Để nâng tầm
              hương vị, các tín đồ ẩm thực thường ưu tiên những dòng trứng tươi
              cao cấp như Pinky Egg - sản phẩm trứng gà hồng từ Mebi Farm. Với
              lòng đỏ đậm màu tự nhiên và lòng trắng sánh đặc, Pinky Egg mang
              đến vị béo thanh tinh tế, giúp đĩa bột chiên không chỉ bắt mắt mà
              còn chuẩn vị &quot;sạch và lành&quot;.
            </p>
          </div>

          <Image
            src={appImages.blog22Container1}
            alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 1"
            priority
            height={324}
            width={576}
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bột chiên trứng là gì?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bột chiên trứng được chế biến từ những khối bột đã hấp chín, cắt
              miếng vừa ăn rồi áp chảo nóng cho đến khi vàng đều các mặt. Khi
              lớp vỏ bột bắt đầu giòn cạnh, trứng gà sẽ được thêm vào, bao bọc
              lấy từng miếng bột để tạo nên sự hòa quyện béo thơm, hấp dẫn khó
              cưỡng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Món ăn này thường được dùng kèm với đu đủ bào sợi giòn sần sật,
              hành lá xanh mướt cùng nước tương pha chua ngọt hoặc tương ớt đậm
              đà. Đây là lựa chọn lý tưởng cho một món ăn chơi thú vị, nhưng
              cũng đủ năng lượng cho một bữa xế hay bữa tối nhẹ nhàng.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm bột chiên trứng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để làm món bột chiên trứng tại nhà, bạn có thể chuẩn bị:
            </p>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>250g bột gạo</li>
              <li>50g bột năng</li>
              <li>500–550ml nước</li>
              <li>2–3 quả trứng gà</li>
              <li>Hành lá cắt nhỏ</li>
              <li>Đu đủ bào sợi hoặc củ cải ngâm ăn kèm</li>
              <li>Gia vị: muối, dầu ăn, nước tương, giấm, đường, ớt</li>
            </ul>
            <Image
              src={appImages.blog22Container2}
              alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 2"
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

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Các bước thực hiện bột chiên trứng tại nhà
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Pha bột hỗn hợp
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hòa quyện bột gạo, bột năng cùng một chút muối và nước vào tô lớn.
              Khuấy đều tay cho đến khi hỗn hợp mịn mượt, hoàn toàn không còn
              vón cục. Sau đó, đổ bột vào khuôn hoặc hộp chịu nhiệt đã được thoa
              sẵn một lớp dầu mỏng để chống dính.
            </p>
            <Image
              src={appImages.blog22Container3}
              alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 3"
              height={324}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Hấp và tạo hình bột
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đặt khuôn vào nồi hấp trong khoảng 20 - 25 phút cho đến khi bột
              chuyển màu trong, đặc lại và chín đều. Sau khi hấp, lấy bột ra để
              nguội hoàn toàn (giúp bột săn chắc hơn) rồi cắt thành những miếng
              vuông nhỏ vừa ăn.
            </p>
            <Image
              src={appImages.blog22Container4}
              alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 4"
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Pha nước chấm “linh hồn”
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hòa tan nước tương, đường, giấm và một ít nước lọc theo tỷ lệ hài
              hòa giữa vị mặn, ngọt và chua nhẹ. Nếu ưa thích vị cay nồng, bạn
              có thể thêm một ít ớt băm để tăng thêm kích thích cho vị giác.
            </p>
            <Image
              src={appImages.blog22Container5}
              alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 5"
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Chiên bột và kết hợp với trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm nóng chảo với lượng dầu vừa đủ, cho các miếng bột vào áp chảo
              đến khi hai mặt vàng đều và đạt độ giòn nhẹ bên ngoài. Tiếp theo,
              đập trứng gà trực tiếp vào chảo, rắc thêm hành lá cắt nhỏ rồi dàn
              nhẹ để lớp trứng vàng ươm bao bọc lấy từng miếng bột. Chiên thêm
              một lúc cho đến khi trứng chín thơm là có thể tắt bếp.
            </p>
            <Image
              src={appImages.blog22Container6}
              alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 6"
              height={383}
              width={576}
            />
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Hoàn thiện và thưởng thức
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trình bày bột chiên trứng ra đĩa, dọn kèm đu đủ bào sợi hoặc đồ
              chua giòn sần sật. Khi dùng, bạn chỉ cần rưới thêm nước chấm đã
              pha để cảm nhận trọn vẹn sự hòa quyện đậm đà, béo thơm của món ăn.
            </p>
            <Image
              src={appImages.blog22Container7}
              alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 7"
              height={324}
              width={576}
            />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Mẹo nhỏ để món bột chiên trứng hoàn hảo
            </h2>
            <ul className="list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Độ nguội của bột: </span>Để bột
                nguội hoàn toàn trước khi cắt sẽ giúp miếng bột vuông vắn, sắc
                cạnh và không bị nát.
              </li>
              <li>
                <span className="font-bold">Kỹ thuật chiên: </span> Duy trì lửa
                vừa khi chiên để lớp vỏ ngoài đạt độ giòn tan mà bên trong vẫn
                giữ được độ mềm dẻo đặc trưng.
              </li>
              <li>
                <span className="font-bold">Tiết chế dầu ăn: </span>Chỉ dùng
                lượng dầu vừa đủ để món ăn thanh nhẹ, không bị ngấy mỡ.
              </li>
              <li>
                <span className="font-bold">Thời điểm thêm trứng: </span>Hãy đợi
                đến khi bột đã sém vàng mới cho trứng vào; cách này giúp trứng
                bám chặt, tạo lớp màng vàng ươm và dậy mùi thơm rõ rệt.
              </li>
              <li>
                <span className="font-bold">Chất lượng trứng: </span>Sử dụng
                trứng tươi là &quot;chìa khóa&quot; giúp món ăn có màu sắc bắt
                mắt, vị béo tự nhiên và hương thơm quyến rũ.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Vì sao Pinky Egg được ưa chuộng trong gian bếp hiện đại?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Pinky Egg - dòng trứng gà hồng cao cấp từ Mebi Farm - chinh phục
              người nội trợ nhờ quy trình sản xuất khép kín tại hệ thống nông
              trại công nghệ cao. Điểm khác biệt nằm ở công nghệ diệt khuẩn bằng
              tia UV và việc giữ nguyên lớp màng sinh học tự nhiên thay vì rửa
              nước, giúp trứng tươi lâu và an toàn tuyệt đối.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Với lòng đỏ đậm màu tự nhiên, lòng trắng sánh đặc cùng vị béo
              thanh đặc trưng, Pinky Egg là lựa chọn lý tưởng cho các món chiên,
              hấp, luộc. Đặc biệt, khi chế biến những món ăn vặt như bột chiên
              trứng, chất lượng ổn định của Pinky Egg giúp thành phẩm không chỉ
              thơm ngon vượt trội mà còn vô cùng thẩm mỹ.
            </p>
          </div>

          <Image
            src={appImages.image9Blog11}
            alt="Bột Chiên Trứng - Món Ăn Quen Thuộc, Giòn Ngon Và Hấp Dẫn Khó Cưỡng - Hình 10"
            height={345}
            width={576}
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bột chiên trứng là món ăn gắn liền với ký ức của nhiều người, gây
              thương nhớ bởi sự kết hợp hài hòa giữa bột giòn, trứng béo và nước
              chấm đậm đà. Dù bình dị, món ăn này vẫn luôn có sức quyến rũ riêng
              biệt nhờ hương vị gần gũi, ấm nóng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ với vài nguyên liệu cơ bản và một chút tỉ mỉ, bạn hoàn toàn có
              thể tự tay thực hiện món ăn này tại nhà. Đừng quên lựa chọn những
              quả trứng tươi ngon như Pinky Egg để đĩa bột chiên thêm phần tròn
              vị và bổ dưỡng cho cả gia đình.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content1
