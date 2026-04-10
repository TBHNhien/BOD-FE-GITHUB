"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content13 = () => {
  const pinkyFeatures = [
    {
      id: 1,
      icon: appImages.iconEggblog,
      title: 'Gà ăn chay – Không đạm động vật',
      description:
        'Gà đẻ trứng Pinky được nuôi bằng khẩu phần hoàn toàn thực vật, không sử dụng đạm động vật, giúp quả trứng sạch từ trong ra ngoài.',
    },
    {
      id: 2,
      icon: appImages.iconEggFried,
      title: 'Có thể ăn sống theo kiểu Nhật',
      description:
        'Trứng Pinky được sản xuất theo tiêu chuẩn Nhật Bản, lòng đỏ, lòng trắng đều đạt độ tươi và sạch cao, có thể ăn sống như các món tamago kake gohan (cơm trứng sống) – điều ít sản phẩm nào tại Việt Nam dám cam kết.',
    },
    {
      id: 3,
      icon: appImages.iconLeaf,
      title: 'Nuôi theo hướng ESG – Xanh, sạch và bền vững',
      description:
        'Trang trại Mebi Farm áp dụng mô hình ESG: Environmental – Social – Governance, chú trọng giảm khí thải, xử lý phân gà sạch và tạo môi trường sống thân thiện với gà.',
    },
    {
      id: 4,
      icon: appImages.iconDroplets,
      title: 'Uống nước UF - Ultra Filtration (siêu lọc)',
      description:
        'Gà uống nước đã qua xử lý bằng công nghệ lọc UF, loại bỏ tạp chất và vi sinh vật, giữ lại khoáng chất có lợi, điều mà rất ít trang trại hiện nay đầu tư, góp phần tạo ra trứng sạch và thuần khiết hơn.',
    },
    {
      id: 5,
      icon: appImages.iconPanFrying,
      title: 'Lòng đỏ dẻo, lòng trắng dày, hương vị thơm đặc trưng',
      description:
        'Trứng Pinky có lòng đỏ lên màu đẹp, kết dính tốt, không tanh, lòng trắng dày và trong, phù hợp cho các món ăn cao cấp, làm bánh hoặc món Nhật.',
    },
    {
      id: 6,
      icon: appImages.iconShieldblog,
      title: 'Không dùng kháng sinh – Không dùng hormone tăng trưởng',
      description:
        'Trong suốt quá trình đẻ trứng, gà không sử dụng kháng sinh hay hormone tăng trọng, đảm bảo tính tự nhiên và an toàn cho sức khỏe người tiêu dùng.',
    },
    {
      id: 7,
      icon: appImages.iconThermometerSun,
      title: 'Chuồng lạnh khép kín – Môi trường sống sạch và ổn định',
      description:
        'Có kiểm soát nhiệt độ, độ ẩm, ánh sáng giúp gà khỏe mạnh, cho trứng chất lượng cao và đồng đều.',
    },
    {
      id: 8,
      icon: appImages.iconChartblog,
      title: 'Đóng gói và xử lý bằng công nghệ Nhật Bản – Hãng NABEL',
      description:
        'Trứng được xử lý, làm sạch, soi trứng và đóng gói bằng dây chuyền NABEL – hãng công nghệ trứng hàng đầu của Nhật, bảo đảm an toàn thực phẩm, thẩm mỹ và truy xuất nguồn gốc rõ ràng.',
    },
    {
      id: 9,
      icon: appImages.iconHourglassblog,
      title: 'Truy xuất được toàn bộ quy trình từ gà mẹ đến quả trứng',
      description:
        'Mỗi quả trứng Pinky có thể truy ngược về lô gà mẹ, thức ăn, ngày đẻ, ngày đóng gói, ngày xuất kho, nhờ hệ thống quản lý số hóa hiện đại, giúp người tiêu dùng an tâm tuyệt đối.',
    },
    {
      id: 10,
      icon: appImages.iconCrown,
      title:
        'Không cạnh tranh với người nuôi trứng truyền thống – Mà tạo phân khúc cao cấp riêng biệt',
      description:
        'Pinky không sản xuất để đua giá rẻ mà tạo ra một phân khúc trứng cao cấp phục vụ người tiêu dùng muốn thực phẩm sạch, truy xuất được, và cam kết không phá giá thị trường trứng phổ thông',
    },
  ]
  return (
    <NewsContainer
      bannerImage={appImages.blog13Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className=" text-justify">
        <div className="flex flex-col gap-3 border-b border-[#EB5E25] p-4 md:gap-6 md:p-8">
          <h1 className="text-[20px] font-extrabold uppercase leading-7 text-[#0A0A0A] md:text-[36px] md:leading-10">
            10 điểm khác biệt nổi bật giữa quả trứng Pinky của Mebi Farm so với
            các loại trứng thông thường trên thị trường
          </h1>

          <div className="flex items-center gap-4">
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
              <Image
                src={appImages.iconUser}
                alt="role"
                width={20}
                height={20}
              />
              <span className="text-sm text-[#737373]">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="mx-auto flex flex-col gap-4 lg:flex-row lg:justify-between">
            <div className="flex items-start gap-3 md:max-w-[300px]">
              <div className="shrink-0 pt-1">
                <Image
                  src={appImages.iconIgf}
                  alt="Icon Quote"
                  width={24}
                  height={24}
                />
              </div>

              <p className="pt-1 text-[16px] leading-relaxed text-[#0A0A0A] lg:max-w-[260px]">
                Không chỉ là trứng sạch, Pinky là dòng trứng được sản xuất theo
                tiêu chuẩn cao cấp với quy trình nuôi, xử lý và truy xuất khác
                biệt rõ ràng so với trứng thông thường.
              </p>
            </div>

            <div className="relative flex w-full flex-1 shrink-0 overflow-hidden rounded-[5px]">
              <Image
                src={appImages.blog13Container}
                alt="10 điểm khác biệt nổi bật trứng gà PINKY EGG của MEBIFARM"
                width={560}
                height={350}
                priority
              />
            </div>
          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4 md:p-6">
            <div className="mx-auto">
              <h2 className="px-4 pb-6 text-center text-[18px] font-bold text-[#EB5E25] md:text-4xl">
                10 điểm khác biệt nổi bật trứng gà PINKY EGG của MEBIFARM
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
                {pinkyFeatures.map((item) => (
                  <div
                    key={item.id}
                    className="flex min-h-[160px] flex-col gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="shrink-0 pt-1">
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={20}
                          height={20}
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h3 className="text-[16px] font-bold text-[#EB5E25]">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#0A0A0A]">
                          {item.description}
                        </p>
                      </div>
                    </div>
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

export default Content13
