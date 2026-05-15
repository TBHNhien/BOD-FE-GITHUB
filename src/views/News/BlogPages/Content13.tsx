"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content13 = () => {
  const pinkyFeatures = [
    {
      id: 1,
      icon: appImages.iconEggblog,
      title: 'Gà được ăn chay, không đạm động vật',
      description:
        'Nuôi bằng 100% thực vật giúp trứng sạch từ bên trong và an toàn cho sức khỏe.',
    },
    {
      id: 2,
      icon: appImages.iconEggFried,
      title: 'Có thể ăn sống theo tiêu chuẩn kiểu Nhật Bản',
      description:
        'Quy trình sản xuất nghiêm ngặt tạo ra độ tươi sạch vượt trội và an toàn.',
    },
    {
      id: 3,
      icon: appImages.iconLeaf,
      title: 'Hướng ESG theo mô hình xanh, sạch và bền vững',
      description:
        'Mô hình ESG giảm khí thải và xử lý chất thải giúp môi trường chăn nuôi luôn bền vững.',
    },
    {
      id: 4,
      icon: appImages.iconDroplets,
      title: 'Nước uống dùng hệ thống UF siêu lọc tinh khiết',
      description:
        'Hệ thống UF loại bỏ vi khuẩn và giữ khoáng chất giúp tạo ra nguồn trứng tinh khiết.',
    },
    {
      id: 5,
      icon: appImages.iconPanFrying,
      title: 'Lòng đỏ trứng dẻo, lòng trắng trứng dày và thơm',
      description:
        'Trứng có màu đẹp không tanh và độ kết dính cao phù hợp cho các món ăn cao cấp.',
    },
    {
      id: 6,
      icon: appImages.iconShieldblog,
      title: 'Không sử dụng thuốc kháng sinh hay Hormone',
      description:
        'Quá trình nuôi không thuốc và không tăng trọng đảm bảo tính tự nhiên của trứng.',
    },
    {
      id: 7,
      icon: appImages.iconThermometerSun,
      title: 'Chuồng lạnh theo mô hình khép kín và hiện đại',
      description:
        'Kiểm soát tốt nhiệt độ và ánh sáng giúp cho ra chất lượng trứng đồng đều.',
    },
    {
      id: 8,
      icon: appImages.iconChartblog,
      title: 'Đóng gói và xử lý bằng công nghệ cao cấp Nabel',
      description:
        'Dây chuyền Nhật Bản giúp làm sạch và soi trứng đảm bảo vệ sinh cao nhất.',
    },
    {
      id: 9,
      icon: appImages.iconHourglassblog,
      title: 'Truy xuất nguồn gốc của hàng hoá rõ ràng theo số hóa',
      description:
        'Hệ thống số hóa giúp tra cứu chi tiết từ gà mẹ đến ngày đóng gói quả trứng tận tay.',
    },
    {
      id: 10,
      icon: appImages.iconCrown,
      title:
        'Phân khúc cao cấp theo tiêu chuẩn chất lượng riêng',
      description:
        'Tập trung vào giá trị sạch và khác biệt thay vì cạnh tranh giá với trứng truyền thống.',
    },
  ]
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 13);
    setSuggestedBlogs(randomData);
  }, []);  
  return (
    <NewsContainer
      bannerImage={appImages.blog13Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div>
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[32px] md:leading-10">
            10 điểm khác biệt nổi bật giữa quả trứng Pinky của Mebi Farm so với
            các loại trứng thông thường trên thị trường
          </h1>

          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                width={20}
                height={20}
                className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
              />
              <span className="text-xs md:text-sm text-[#737373]">Tháng 8 27, 2025</span>
            </div>
            <div className="flex items-center gap-1">
              <Image 
                src={appImages.iconUser} 
                alt="role"
                width={20}
                height={20}
                className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
              />
              <span className="text-xs md:text-sm text-[#737373]">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8 text-justify">

          <div className='flex flex-col gap-4'>
            <div>
                <Image
                  src={appImages.blog13Container}
                  alt="10 điểm khác biệt nổi bật giữa quả trứng Pinky của Mebi Farm so với
                  các loại trứng thông thường trên thị trường - Hình 1"
                  className='object-cover'
                />
            </div>

            <div className="flex md:flex-col flex-row items-start gap-2">
              <div className="shrink-0 md:w-6 md:h-6 w-4 h-4">
                <Image
                  src={appImages.iconIgf}
                  alt="Icon Quote"
                  className='w-full h-full'
                />
              </div>

              <p className="md:text-lg md:leading-7 text-sm leading-5 font-bold">
                Không chỉ là trứng sạch, Pinky là dòng trứng được sản xuất theo tiêu chuẩn cao cấp với quy trình nuôi, xử lý và truy xuất khác biệt rõ ràng so với trứng thông thường.
              </p>
            </div>

          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4">
            <div className="mx-auto">
              <h2 className="px-4 pb-4 text-center text-lg leading-7 font-bold text-[#EB5E25] md:text-[30px] md:leading-9">
                10 điểm khác biệt nổi bật trứng gà Pinky Egg của MEBIFARM
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-2">
                {pinkyFeatures.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4"
                  >
                    <div className="flex flex-col items-start gap-4 text-center">
                      <div className="flex flex-col justify-center items-center gap-2">
                        <Image
                          src={item.icon}
                          alt={item.title}
                          width={20}
                          height={20}
                        />
                        <h3 className="text-sm leading-5 md:text-base md:leading-6 font-bold text-[#EB5E25]">
                          {item.title}
                        </h3>
                      </div>
                      <div className="flex flex-col gap-1">

                        <p className="text-sm leading-5 md:text-base md:leading-6 text-[#0A0A0A]">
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
