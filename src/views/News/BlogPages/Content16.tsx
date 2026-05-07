"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content16 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 16);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog16.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 lg:gap-6 lg:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] lg:text-[36px] lg:leading-10">
          Đưa điện mặt trời vào trang trại gà, tiết kiệm hàng tỷ đồng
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

      <div className="flex flex-col gap-4 p-4 text-justify shadow-sm lg:gap-8 lg:p-8">
        <div className="w-full border-l-4  border-[#EB5E25] md:pl-6 pl-4">
          <p className="text-lg font-bold leading-7 text-[#EB5E25] lg:text-[20px] lg:leading-8">
            “Trang trại gà đẻ trứng Mebi Farm đưa vào vận hành hệ thống điện mặt
            trời 1142.7 kWp, giúp tiết kiệm khoảng 3,3 tỷ đồng/năm, giảm phát
            thải hơn 1.500 tấn CO₂/năm.”
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-4">
          <div className="flex flex-1 flex-col md:gap-4 gap-2 text-center">
            <Image src={appImages.image6Blog16} alt="image1" />
            <p className="md:text-sm font-normal md:leading-5 text-xs leading-4">
              Hệ thống điện mặt trời áp mái tại trại gà của Mebi Farm – xã Tân
              Thắng, huyện Hàm Tân, tỉnh Bình Thuận. Ảnh: Mebi Farm.
            </p>
          </div>
          <div className="flex flex-1 flex-col md:gap-4 gap-2">
            <p className="text-sm leading-5 lg:text-base lg:leading-6">
              Tại xã Tân Thắng (huyện Hàm Tân, tỉnh Bình Thuận), Mebi Farm – một
              trong những trang trại chăn nuôi gà đẻ trứng theo tiêu chuẩn Nhật
              Bản vừa đưa vào hoạt động hệ thống điện mặt trời có tổng công suất
              hơn 1142.67 kWp.
            </p>
            <p className="text-sm leading-5 lg:text-base lg:leading-6">
              Qua đó, không chỉ giúp trang trại chủ động nguồn năng lượng, giảm
              chi phí vận hành mà còn thể hiện định hướng phát triển bền vững,
              thân thiện với môi trường mà Mebi Farm đang theo đuổi.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
          <Image src={appImages.image1Blog16} alt="image1" />
          <Image src={appImages.image2Blog16} alt="image1" />
          <Image src={appImages.image3Blog16} alt="image1" />
          <Image src={appImages.image4Blog16} alt="image1" />
        </div>

        <div className="flex flex-col gap-2 md:gap-4 md:text-base md:leading-6 text-sm leading-5">
          <p>
            Ông Huỳnh Công Tuấn, Chủ tịch HĐQT Mebi Group cho biết, phát triển
            nông nghiệp không chỉ dừng ở sản phẩm sạch mà còn phải gắn liền với
            trách nhiệm bảo vệ môi trường và cộng đồng. Việc đưa điện mặt trời
            vào vận hành là bước đi chiến lược để xây dựng mô hình trang trại
            xanh đạt chuẩn ESG quốc tế.
          </p>
          <p>
            Hệ thống điện mặt trời tại Mebi Farm do DAT Group triển khai, sử
            dụng 1.857 tấm pin JA Solar 615W và inverter Sungrow, mang lại sản
            lượng điện ước tính 1.667 MWh mỗi năm. Điều này giúp Mebi Farm tiết
            kiệm khoảng 3,3 tỷ đồng/năm, giảm phát thải hơn 1.500 tấn CO₂/năm,
            tương đương trồng mới hơn 38.000 cây xanh, góp phần giảm phát thải
            carbon, tăng hiệu quả vận hành.
          </p>
        </div>

        <div className="border-l-2 border-[#EB5E25] p-4 text-base font-bold leading-6 text-[#EB5E25] md:px-8 md:text-2xl md:leading-8">
          <p>
            Giải pháp năng lượng không chỉ là công nghệ mà còn là công cụ để
            doanh nghiệp nông nghiệp chuyển mình xanh hóa, tiết kiệm chi phí và
            giảm phát thải bền vững. - Ông Lê Quốc Anh, Phó Tổng Giám đốc DAT
            Group{' '}
          </p>
        </div>

        <div>
          <Image src={appImages.image5Blog16} alt="image1" />
        </div>
        <div className="gap4 flex flex-col md:gap-4 gap-2">
          <p className="text-sm leading-5 lg:text-base lg:leading-6">
            Ngay từ khi thành lập, Mebi Farm đã quy hoạch mô hình “trại trong
            rừng”, xa khu dân cư, có hệ thống xử lý nước tuần hoàn và sử dụng
            năng lượng tái tạo. Định hướng này giúp trang trại dần tiệm cận các
            tiêu chuẩn môi trường - xã hội - quản trị (ESG), đồng thời tăng hiệu
            quả sản xuất, tạo sức cạnh tranh khi hội nhập vào chuỗi giá trị toàn
            cầu.
          </p>
          <p className="text-sm leading-5 lg:text-base lg:leading-6">
            Mebi Farm hiện là một trong số ít trang trại tại Bình Thuận tích
            hợp điện mặt trời quy mô lớn vào hoạt động chăn nuôi. Việc đầu tư
            bài bản vào năng lượng sạch không chỉ giúp tối ưu vận hành mà còn
            góp phần lan tỏa xu hướng nông nghiệp thân thiện với môi trường
            trong kỷ nguyên kinh tế xanh.
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content16
