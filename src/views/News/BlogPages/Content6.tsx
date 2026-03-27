'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content6 = () => {
  const textPinky = [
    {
      id: 1,
      icons: appImages.iconEggblog,
      title: '1. Gà ăn chay – Không đạm động vật',
      description:
        'Gà đẻ trứng Pinky được nuôi bằng khẩu phần hoàn toàn thực vật, không sử dụng đạm động vật, giúp quả trứng sạch từ trong ra ngoài.',
    },
    {
      id: 2,
      icons: appImages.iconChartblog,
      title: '2. Đảm bảo chất lượng',
      description:
        ' Xử lý công nghệ Nabel Nhật Bản – khử khuẩn tia UV, giữ nguyên lớp cuticle tự nhiên.',
    },
    {
      id: 3,
      icons: appImages.iconShieldblog,
      title: '3. Tiêu chuẩn quốc tế',
      description:
        'Độ tươi – độ đồng nhất – độ an toàn đạt tiêu chuẩn quốc tế.',
    },
    {
      id: 4,
      icons: appImages.iconHourglassblog,
      title: '4. Minh bạch về nguồn gốc',
      description:
        'Hoàn toàn truy xuất nguồn gốc từ nông trại đô thị sinh thái 72ha Mebi Farm.',
    },
  ]

  return (
    <NewsContainer
      bannerImage={appImages.blog6Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div>
        <h1 className="text-[40px] font-black">
          KHI PINKY EGG BƯỚC VÀO NHÀ BẾP ĐẲNG CẤP QUỐC TẾ
        </h1>
        <div className="flex items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={20}
              height={20}
            />
            <span className="text-sm text-[#737373]">Tháng 8 27, 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <Image src={appImages.iconUser} alt="role" width={20} height={20} />
            <span className="text-sm text-[#737373]">Admin</span>
          </div>
        </div>

        <div className="p-4">
          {/* container 1 */}
          <div className="mb-4 flex flex-1 flex-col gap-[12px]">
            <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Tuần lễ sự kiện 100 FLAVORS – Michelin-Starred Chefs đã chính thức
              khởi động tại Sài Gòn, quy tụ 13 đầu bếp hàng đầu thế giới – sở
              hữu tổng cộng 27 sao Michelin.
            </p>
            <p className="text-sm leading-[22px] text-[#0A0A0A] md:text-base md:leading-6">
              <span className="font-bold">Mebi Farm tự hào thông báo:</span>{' '}
              Pinky Egg sẽ đồng hành cùng các Michelin Chefs trong suốt tuần lễ,
              góp phần tạo nên những món ăn sáng tạo và đẳng cấp quốc tế
            </p>
            <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Pinky Egg sẽ đồng hành cùng các Michelin Chefs trong suốt tuần lễ
              để tạo ra những món ăn sáng tạo và đẳng cấp nhất!
            </p>
          </div>

          {/* container 2 */}
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] py-4">
            <Image
              src={appImages.blog6Container1}
              alt="Pinky Egg sẽ đồng hành cùng các Michelin Chefs"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* container 3 */}
          <div className="grid gap-10 py-4 md:grid-cols-[1.2fr_1fr]">
            {/* left */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-[456/506] w-full overflow-hidden rounded-[5px]">
                <Image
                  src={appImages.blog6Container2}
                  alt="Real Food – thực phẩm thật cho sức khỏe cộng đồng"
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="text-lg font-bold leading-[28px] text-[#0A0A0A]">
                Real Food – thực phẩm thật cho sức khỏe cộng đồng
              </h2>
              <div className="space-y-3 text-base leading-[24px] text-[#0A0A0A]">
                <p>
                  Đây không chỉ là sự đồng hành của một nguyên liệu, mà là bước
                  tiến quan trọng của nông nghiệp Việt Nam: Pinky Egg – từ nông
                  trại Việt bước vào gian bếp Michelin.
                </p>
                <p>
                  Hãy cùng chờ đón những món ăn đặc biệt mà các Chef thế giới sẽ
                  tạo ra cùng Pinky Egg trong tuần lễ sự kiện này!
                </p>
                <p>
                  Pinky Egg không chỉ là một nguyên liệu, mà còn là đại diện cho
                  chất lượng và khát vọng vươn ra thế giới của nông nghiệp Việt
                  Nam.
                </p>
                <p>
                  Dưới bàn tay các đầu bếp Michelin, trứng Pinky trở thành
                  nguyên liệu sáng tạo nên những món ăn tinh tế, kết nối ẩm thực
                  Việt với chuẩn mực quốc tế.
                </p>
              </div>
            </div>

            {/* right */}
            <div className="flex flex-col gap-3">
              <div className="relative aspect-[354/236] w-full overflow-hidden rounded-[5px]">
                <Image
                  src={appImages.newsBannerC36}
                  alt="Pinky Egg được các đầu bếp Michelin"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="text-lg font-bold leading-[28px] text-[#0A0A0A]">
                Với tiêu chí ngon – sạch – chuẩn mực, Pinky Egg được các đầu bếp
                Michelin đánh giá cao nhờ:
              </h3>

              <div className="flex flex-col gap-2">
                {textPinky.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 rounded-xl border-2 border-dashed border-[#EB5E25] p-4"
                  >
                    <div className="text-[#EB5E25]">
                      <Image
                        src={item.icons}
                        alt="cart"
                        width={20}
                        height={20}
                      />
                    </div>
                    <h4 className="text-sm font-bold leading-[20px] text-[#EB5E25]">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-[16px] text-[#0A0A0A]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content6
