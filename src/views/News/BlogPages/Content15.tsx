"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages, appVideo } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content15 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 15);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog15Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div>
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[36px] md:leading-10">
            Mebi Farm - Nông trại gà đẻ trứng công nghệ cao, xanh và sạch hàng
            đầu Việt Nam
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

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          {/* container 1 */}
          <div className="w-full border-l-4 border-[#EB5E25] pl-4 md:max-h-[196px] md:pl-6">
            <p className="text-lg font-bold leading-7 text-[#EB5E25] ">
              “Chúng tôi muốn tạo ra một mô hình nông nghiệp sinh thái, tuần hoàn khép kín, không chỉ giúp bảo vệ môi trường cho mình, mà cho cả thế hệ tương lai con cháu về sau.”
            </p>
          </div>

          <div className='flex md:flex-row flex-col md:gap-4 gap-2 items-center'>
            <div className='flex flex-col md:gap-4 gap-2 md:text-base md:leading-6 text-sm leading-5'>
              <p>Bình Thuận - một vùng đất nắng gió tưởng chừng chỉ phù hợp với cây thanh long và hồ tiêu, nay lại đang chuyển mình từng ngày với mô hình chăn nuôi gà đẻ công nghệ cao, tuần hoàn, không chất thải do Công ty Cổ phần Mebi Farm triển khai.</p>
              <p>Toạ lạc trên diện tích hơn 70 hecta tại xã Tân Thắng, tỉnh Bình Thuận, khu chăn nuôi gà đẻ trứng của Mebi Farm không chỉ ấn tượng bởi quy mô, mà còn bởi cách bài trí quy hoạch chuẩn mực, hiện đại và an toàn sinh học tối ưu.</p>
            </div>
            <div>
                <Image
                src={appImages.blog15Container1}
                alt="Mebi Farm - Nông trại gà đẻ trứng công nghệ cao, xanh và sạch hàng đầu Việt Nam"
                
              />
            </div>
          </div>

          <div className='flex flex-col md:gap-4 gap-2 md:text-base md:leading-6 text-sm leading-5'>
            <p>Trong đó, 45 hecta là diện tích xây dựng, phần còn lại được phủ xanh bởi cây cối làm vùng đệm sinh học tạo nên lá phổi xanh điều hòa khí hậu cho cả khu trang trại.</p>            
            <p>Với sự đầu tư bài bản ngay từ đầu, trang trại được thiết kế với tổng công suất lên đến 1,2 triệu gà đẻ và 400.000 gà hậu bị, được chia thành hai giai đoạn đầu tư, với hơn 1.000 tỷ đồng cho cả hệ sinh thái chăn nuôi khép kín.</p>            
            <p>Khi vận hành toàn phần, Mebi Farm sẽ cung cấp ra thị trường khoảng hơn 375 triệu quả trứng/năm. Hệ thống chuồng trại được tự động hóa hoàn toàn: từ cho ăn, uống nước, thu gom trứng, xử lý phân - giúp giảm thiểu lao động thủ công và nâng cao hiệu quả kiểm soát chất lượng. </p>            
          </div>

          {/* container 3 */}
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog15Container2.src}
              alt="Mebi Farm - Nông trại gà đẻ trứng công nghệ cao, xanh và sạch hàng đầu Việt Nam"
              width={890}
              height={220}
              className="h-auto w-full object-cover"
            />
          </div>

          {/* container 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4 gap-2">
            {/* cột 1 */}
            <div className="flex flex-col md:gap-4 gap-2 text-sm leading-5 text-[#0A0A0A] md:text-base md:leading-6">
              <p>
                Toàn bộ quy trình vận hành được tuân thủ nghiêm ngặt theo tiêu chuẩn Global GAP, hướng đến mô hình sản xuất tuần hoàn, không phát thải và đáp ứng trọn vẹn các tiêu chí ESG.
              </p>
              <p>
                Từ nền tảng đó, dự án không chỉ đặt mục tiêu chinh phục người tiêu dùng nội địa mà còn tự tin đáp ứng những yêu cầu khắt khe nhất từ các thị trường xuất khẩu khó tính.
              </p>
              <p>
                Hằng ngày, gà được cung cấp nguồn thức ăn sản xuất riêng theo công thức Mig Egg 3%. Việc không sử dụng đạm động vật giúp quả trứng luôn tinh khiết và dồi dào dinh dưỡng.
              </p>

            </div>

            {/* cột 2 */}
            <div className="flex flex-col md:gap-4 gap-2 text-sm leading-5 text-[#0A0A0A] md:text-base md:leading-6">
              <p>
                Gà mẹ được chăm sóc trong điều kiện lý tưởng với nhiệt độ luôn duy trì ở mức 26 đến 28 độ C, uống nước siêu lọc UF và được kiểm soát dịch bệnh chặt chẽ trong môi trường sạch.
              </p>
              <p>
                Điểm khác biệt nằm ở công nghệ xử lý Nabel từ Nhật Bản, giúp loại bỏ hoàn toàn vi khuẩn cả bên trong lẫn bên ngoài, đảm bảo độ tươi ngon lâu dài và an toàn cho người sử dụng.
              </p>
              <p>Bà Lâm Thúy Ái, Tổng giám đốc Mebi Farm, khẳng định: &quot;Trong suốt quá trình gà đẻ, vận chuyển và đóng gói, toàn bộ đều do robot thực hiện mà không có bàn tay con người chạm vào.&quot;</p>
            </div>
          </div>

          {/* container 5 */}
          <div className="w-full overflow-hidden border-l-2 border-[#EB5E25] p-4 md:px-9 md:py-4 md:pl-8">
            <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-[24px] md:leading-8">
              Mebi Farm nâng tầm sản phẩm với công nghệ xử lý trứng của hãng
              Nabel – Nhật Bản, giúp đảm bảo trứng được tiệt trùng cả bên ngoài
              lẫn bên trong, bảo quản lâu hơn, an toàn hơn cho người tiêu dùng.
              Với sự đầu tư bài bản, dự kiến trong tháng 8, những quả trứng đầu
              tiên mang thương hiệu Pinky Egg ra đời, không chỉ đạt chuẩn an
              toàn thực phẩm mà còn giàu dinh dưỡng, không sử dụng đạm động vật,
              phù hợp cho cả trẻ nhỏ, người cao tuổi và người ăn chay.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 text-sm font-normal leading-5 text-[#0A0A0A] md:gap-4 md:text-base md:leading-6">
            <p>
              Với mỗi khu nuôi, Mebi Farm đều bố trí máy xử lý phân com – post
              công suất lớn. Phân gà sau khi lên men ở nhiệt độ 64 – 70°C trong
              7 – 10 ngày sẽ được vi sinh vật phân hủy gần như hoàn toàn, không
              còn mùi hôi, độ ẩm chỉ còn 25 – 30%. Phân hữu cơ này sau đó được
              vận chuyển về nhà máy để sản xuất thành các dòng phân bón chất
              lượng cao phục vụ cho nông nghiệp.
            </p>
            <p>
              Không chỉ xử lý rác thải, hệ thống còn thu hồi khí amoniac và
              nhiệt, góp phần giảm phát thải nhà kính và nâng cao hiệu suất xử
              lý. Đây chính là minh chứng rõ rệt cho nông nghiệp tuần hoàn – nơi
              không thứ gì bị bỏ đi, mà tất cả đều được tái tạo thành giá trị
              mới.
            </p>
            <p>
              Mô hình mà Mebi Farm đang hưởng đến không đơn thuần là nơi nuôi gà
              lấy trứng, mà là một tổ hợp sản xuất nông nghiệp khép kín với các
              khu chức năng như: khu nuôi gà hậu bị, khu nuôi gà đẻ, nhà máy
              thức ăn, nhà máy xử lý trứng, khu sản xuất phân bón hữu cơ, nhà ở
              nhân viên, văn phòng điều hành, và cả dự án điện mặt trời trải
              trên mái toàn bộ chuồng trại.
            </p>
          </div>

          {/* container video */}
          <div className="overflow-hidden rounded-[5px]">
            <video
              src={appVideo.tvcVideo}
              autoPlay
              muted
              loop
              controls
              playsInline
              className="h-full w-full object-cover"
            />
          </div>



          <div className="flex w-full flex-col gap-2 text-sm font-normal leading-5 text-[#0A0A0A] md:gap-4 md:text-base md:leading-6">
            <h3 className="text-[20px] font-bold leading-7 text-[#0A0A0A] md:text-[24px] md:leading-8">
              PINKY EGG – TRỨNG SẠCH CÔNG NGHỆ NHẬT CHO BÀN ĂN VIỆT
            </h3>
            <p>
              Mebi Farm không chỉ tạo ra sản phẩm trứng Pinky Egg cao cấp, mà
              còn hướng tới việc trở thành một mắt xích quan trọng trong chuỗi
              giá trị thực phẩm an toàn, cô thể truy xuất nguồn gốc – một xu
              hướng đang được người tiêu dùng và các thị trường cao cấp quan
              tâm.
            </p>
            <p>
              Ở Tân Thắng, nơi từng là vùng quê nghèo khó của tỉnh Bình Thuận,
              sự hiện diện của Mebi Farm như một “làn gió mới” mang theo việc
              làm, cơ hội và tri thức. Hàng trăm lao động địa phương được tuyển
              dụng và đào tạo kỹ thuật nông nghiệp hiện đại, góp phần nâng cao
              chất lượng nhân lực, đầy nhanh quá trình xây dựng nông thôn mới
              kiểu mẫu.
            </p>
            <p>
              Mô hình của Mebi Farm tại Bình Thuận là minh chứng cho sự kết hợp
              giữa khoa học – công nghệ – trách nhiệm xã hội trong nông nghiệp.
            </p>
            <p>
              Đây cũng là một ví dụ điển hình cho cách mà doanh nghiệp TPHCM có
              thể tiên phong lan tỏa giá trị kinh tế xanh, bền vùng ra khắp các
              vùng nông thôn Việt Nam, góp phần thay đổi diện mạo đất nước từ
              những điều thiết thực nhất.
            </p>
            <p className='italic'>Nguồn báo Khuyến nông</p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content15
