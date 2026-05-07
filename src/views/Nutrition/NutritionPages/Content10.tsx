'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockDataNutrition } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content10 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 10);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.image1Blog31.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Thịt kho trứng – Cách nấu mềm ngon, đậm vị, chuẩn cơm nhà Việt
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
              Hướng dẫn cách nấu thịt kho trứng mềm ngon, đậm đà, không khô. Bí
              quyết kho thịt lên màu đẹp, trứng thấm vị, chuẩn bữa cơm gia đình
              Việt.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thịt kho trứng – Món ăn quen thuộc của mọi gia đình Việt
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thịt kho trứng là món ăn truyền thống gắn liền với bữa cơm gia
              đình Việt, đặc biệt trong những dịp sum họp. Miếng thịt mềm béo,
              trứng bùi bùi, nước kho đậm đà ăn cùng cơm trắng luôn mang lại cảm
              giác ấm cúng và ngon miệng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Tuy nhiên, để nấu được nồi thịt kho trứng ngon đúng chuẩn không
              phải ai cũng làm đúng ngay từ lần đầu. Thịt cần mềm nhưng không
              nát, trứng phải thấm vị mà không bị khô, nước kho có màu đẹp và vị
              hài hòa.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ cần nắm đúng cách và chọn nguyên liệu tươi như trứng gà{' '}
              <span className="font-bold">Pinky Egg</span>, bạn hoàn toàn có thể
              nấu được món{' '}
              <span className="font-bold">
                thịt kho trứng mềm ngon, chuẩn vị ngay tại nhà.
              </span>
            </p>
          </div>

          <Image
            src={appImages.image1Blog31}
            alt="Thịt kho trứng – Cách nấu mềm ngon, đậm vị, chuẩn cơm nhà Việt - Hình 1"
            priority
            height={324}
            width={576}
            className="rounded-lg"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thịt kho trứng – Món ăn quen thuộc của bữa cơm gia đình
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thịt kho trứng là một trong những món ăn truyền thống quen thuộc
              của người Việt. Miếng thịt mềm béo, trứng bùi bùi, nước kho đậm đà
              ăn cùng cơm trắng luôn mang lại cảm giác ấm cúng và ngon miệng.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để món ăn đạt được hương vị tròn vị, không chỉ cần cách nấu đúng
              mà còn cần chú ý đến từng bước nhỏ trong quá trình chế biến.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Nguyên liệu làm thịt kho trứng (Cho 3-4 người)
            </h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Thịt ba chỉ: 500 g</li>
              <li>Trứng gà: 4-6 quả</li>
              <li>Nước dừa tươi: 400–500 ml</li>
              <li>Hành tím: 2–3 củ</li>
              <li>Tỏi: 2 tép</li>
              <li>Nước mắm: 2 muỗng canh</li>
              <li>Đường: 1 muỗng canh</li>
              <li>Tiêu: ½ muỗng cà phê</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Cách nấu thịt kho trứng mềm ngon
            </h2>
            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 1: Sơ chế nguyên liệu đúng cách
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thịt ba chỉ sau khi mua về nên rửa với nước muối loãng hoặc chà
              nhẹ với một ít muối để khử mùi, sau đó rửa sạch lại. Để món thịt
              kho trong nước và thơm hơn, có thể chần thịt qua nước sôi khoảng
              2–3 phút rồi vớt ra, rửa lại lần nữa và để ráo. Sau đó cắt thịt
              thành miếng vuông vừa ăn, không nên cắt quá nhỏ vì khi kho lâu
              thịt sẽ teo lại.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà luộc chín, bóc vỏ. Nếu muốn trứng dai nhẹ bên ngoài và dễ
              thấm nước kho hơn, có thể chiên sơ trứng với lửa nhỏ đến khi bề
              mặt hơi vàng. Tuy nhiên, bước này không bắt buộc. Nếu thích trứng
              mềm tự nhiên, chỉ cần để trứng luộc đã bóc vỏ riêng là được.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hành tím và tỏi bóc vỏ, băm nhỏ để ướp cùng thịt, giúp thịt thơm
              và đậm vị hơn ngay từ đầu.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 2: Ướp thịt cho đậm đà
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho thịt vào tô, ướp cùng nước mắm, đường, tiêu, hành tím và tỏi
              băm trong khoảng <span className="font-bold">20–30 phút</span>.
              Đây là bước giúp thịt ngấm gia vị từ bên trong, khi kho sẽ đậm đà
              hơn và không bị nhạt phần nạc.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu muốn vị hài hòa hơn, có thể đảo đều thịt vài lần trong lúc ướp
              để gia vị bám đều vào từng miếng.{' '}
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 3: Thắng nước màu
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho đường vào nồi, đun lửa nhỏ đến khi đường tan chảy và chuyển
              sang màu nâu cánh gián thì cho một ít nước vào để tạo màu kho.
              Không nên thắng đường quá sậm vì nước màu dễ bị đắng, làm món ăn
              mất vị ngon tự nhiên.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu chưa quen canh lửa, nên đun nhỏ và quan sát kỹ, chỉ cần nước
              màu vừa nâu đẹp là đạt.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 4: Kho thịt đến khi mềm
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cho thịt đã ướp vào nồi nước màu, đảo đều khoảng{' '}
              <span className="font-bold">3–5 phút</span> để thịt săn lại và
              thấm màu đẹp hơn. Sau đó cho nước dừa tươi vào, lượng nước nên xâm
              xấp mặt thịt hoặc cao hơn một chút.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đun sôi, hớt bọt nếu có, rồi hạ xuống lửa nhỏ. Kho liu riu khoảng
              <span className="font-bold">35–45 phút</span> để thịt từ từ mềm
              ra, phần mỡ trong lại và nước kho đậm hơn. Không nên kho lửa lớn
              vì thịt dễ bị cứng bên ngoài mà bên trong chưa mềm, đồng thời nước
              cũng cạn nhanh.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng miếng thịt dày hoặc muốn thịt mềm hơn kiểu truyền thống,
              có thể kéo dài thời gian kho lên 45–60 phút với lửa nhỏ.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 5: Cho trứng vào đúng thời điểm
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi thịt đã mềm gần đạt, mới cho trứng vào nồi. Đây là bước quan
              trọng vì nếu cho trứng vào quá sớm, trứng sẽ bị dai và phần lòng
              đỏ dễ khô.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau khi cho trứng vào, tiếp tục kho thêm{' '}
              <span className="font-bold">15–20 phút</span> với lửa nhỏ để trứng
              ngấm nước kho từ từ. Trong lúc kho, nên trở trứng nhẹ tay hoặc
              chan nước kho lên mặt trứng để màu lên đều và đẹp hơn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nếu dùng trứng gà tươi, chất lượng ổn định như{' '}
              <span className="font-bold">Pinky Egg</span>, phần trứng sau khi
              kho thường giữ được độ bùi béo rõ hơn, màu sắc cũng đẹp mắt và hài
              hòa hơn khi lên món.
            </p>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Bước 6: Nêm cuối để món ăn tròn vị
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi nước kho đã rút bớt và thịt, trứng đã thấm vị, nên nếm lại lần
              cuối. Tùy khẩu vị, có thể thêm một ít nước mắm nếu muốn đậm đà
              hơn, hoặc thêm chút đường nếu muốn vị dịu và hài hòa hơn. Đây là
              bước rất quan trọng vì sau thời gian kho, nước trong nồi đã cô lại
              nên hương vị sẽ đậm hơn lúc ban đầu.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chỉ nên nêm từng ít một, đảo nhẹ rồi nấu thêm{' '}
              <span className="font-bold">3–5 phút</span> cho gia vị tan đều.
              Cuối cùng rắc thêm chút tiêu, tắt bếp là hoàn thành.
            </p>
          </div>

          <Image
            src={appImages.image2Blog31}
            alt="Thịt kho trứng – Cách nấu mềm ngon, đậm vị, chuẩn cơm nhà Việtg - Hình 2"
            height={345}
            width={576}
            className="overflow-hidden rounded-lg"
          />

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Bí quyết để món thịt kho trứng ngon hơn
            </h2>
            <ul className="list-inside list-disc pl-2 text-sm leading-5 md:text-base md:leading-6">
              <li>Không kho lửa lớn để tránh thịt bị cứng</li>
              <li>Cho trứng vào sau để giữ độ mềm</li>
              <li>Dùng nước dừa giúp vị ngọt thanh tự nhiên</li>
              <li>Trở trứng nhẹ tay để thấm đều nước kho</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thịt kho trứng là món ăn không cầu kỳ nhưng lại đòi hỏi sự tinh tế
              trong từng bước nấu. Khi làm đúng cách, bạn sẽ có được món ăn với
              <span className="font-bold">
                {' '}
                thịt mềm, trứng bùi, nước kho đậm đà
              </span>{' '}
              rất đưa cơm.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đôi khi chỉ cần chú ý thêm một chút ở khâu chọn nguyên liệu, đặc
              biệt là trứng, món ăn quen thuộc cũng có thể trở nên hấp dẫn hơn
              rất nhiều.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content10
