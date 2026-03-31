'use client'

import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content1 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.newsBanner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div>
        <div className="p-4 md:p-8">
          <h1 className="mb-8 text-[20px] font-black leading-[28px] text-[#0A0A0A] md:text-[36px] md:leading-[40px]">
            VCCI ĐỒNG BẰNG SÔNG CỬU LONG THĂM VÀ LÀM VIỆC TẠI MEBI FARM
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

        <div className="border-t border-[#EB5E25]"></div>

        <div className="p-4 md:p-8">
        {/* container 1 */}
        <p className="mb-4 text-[14px] leading-[20px] text-[#0A0A0A] md:mb-8 md:text-[16px] md:leading-[24px]">
          Ngày 26/02, ông Nguyễn Phương Lam – Giám đốc Liên đoàn Thương mại và
          Công nghiệp Việt Nam (VCCI) Chi nhánh Đồng bằng Sông Cửu Long – đã dẫn
          đầu đoàn công tác đến tham quan và làm việc tại Công ty Cổ phần Mebi
          Farm.
        </p>

        <p className="text-[14px] leading-[20px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
          Tiếp và làm việc với đoàn có ông Huỳnh Công Tuấn - CT HĐQT Công ty Cổ
          phần Mebi Farm, bà Lâm Thúy Ái - Tổng Giám đốc Công ty cùng Ban điều
          hành. Khẳng định vai trò doanh nghiệp trong hệ sinh thái kinh tế vùng
          VCCI ĐBSCL là tổ chức đại diện cộng đồng doanh nghiệp khu vực, đóng
          vai trò cầu nối giữa doanh nghiệp - chính quyền - thị trường, thúc đẩy
          cải thiện môi trường kinh doanh và nâng cao năng lực cạnh tranh vùng
          Đồng bằng sông Cửu Long.
        </p>

        <div className="my-4 bg-gradient-to-t from-[#E5F6FF] to-[#FFFFFF] md:my-8">
          <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-6 md:max-h-[196px] md:pl-6">
            <p className="text-[16px] font-bold leading-[24px] text-[#EB5E25] md:text-[20px] md:leading-[28px]">
              Bà Lâm Thúy Ái nhấn mạnh: “Mebi Farm phát triển dựa trên nền tảng
              quản trị chuẩn mực, lấy chất lượng và tính minh bạch làm trung
              tâm, xem đây là điều kiện tiên quyết để xây dựng niềm tin thị
              trường và nâng cao giá trị nông sản Việt.”
            </p>
          </div>

          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog1Container1.src}
              alt="VCCI đồng bằnd sông Cửu Long"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* container 2 */}
        <div className="flex flex-col gap-4 md:flex-row md:gap-6">
          <div className="relative w-full overflow-hidden rounded-[8px] bg-[#F8FAFC] md:w-1/2">
            <Image
              src={appImages.blog1Container2}
              alt="Giới thiệu về quy trình sản xuất"
              width={320}
              height={300}
              className="aspect-[428/300] w-full object-cover"
            />
            <p className="py-2 text-center text-xs italic leading-4 text-[#475569]">
              Giới thiệu về quy trình sản xuất
            </p>
          </div>

          <div className="flex w-full flex-col md:w-1/2">
            <p className="text-justify text-sm leading-[24px] text-[#0A0A0A] md:text-left md:text-base md:leading-7">
              Chuyến thăm và làm việc tại Mebi Farm thể hiện sự quan tâm của
              VCCI ĐBSCL đối với các mô hình nông nghiệp công nghệ cao, sản xuất
              minh bạch và phát triển theo định hướng kinh tế xanh – tuần hoàn.
              Ông Nguyễn Phương Lam đánh giá cao tinh thần đầu tư bài bản, tư
              duy quản trị hiện đại và định hướng phát triển bền vững của Mebi
              Farm, đặc biệt trong bối cảnh nông nghiệp Việt Nam đang đứng trước
              yêu cầu chuyển đổi xanh, nâng cao tiêu chuẩn và hội nhập sâu vào
              chuỗi giá trị toàn cầu.
            </p>
          </div>
        </div>

        {/* container 3 */}
        <div className="my-4 flex flex-col gap-4 md:my-8 md:flex-row md:gap-6">
          <div className="flex w-full flex-col md:w-1/2">
            <p className="mb-4 bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-[24px] font-bold uppercase leading-[32px] text-[#0A0A0A] text-transparent">
              Giới Thiệu Mô Hình Nông Nghiệp Công Nghệ Cao - Quản Trị Minh Bạch
            </p>
            <div className="flex flex-col text-base leading-6 text-[#0A0A0A]">
              <p>
                Tại buổi làm việc, bà Lâm Thúy Ái đã trực tiếp giới thiệu với
                đoàn công tác về:
              </p>
              <ul className="ml-6 list-disc">
                <li>
                  Mô hình trang trại công nghệ cao vận hành theo chuỗi khép kín
                </li>
                <li>
                  Hệ thống quản lý chất lượng và an toàn sinh học nghiêm ngặt
                </li>
                <li>
                  Ứng dụng chuyển đổi số trong kiểm soát dữ liệu sản xuất theo
                  thời gian thực
                </li>
                <li>
                  Định hướng phát triển thương hiệu trứng gà hồng Pinky theo
                  tiêu chuẩn minh bạch và truy xuất nguồn gốc
                </li>
              </ul>
            </div>
          </div>

          <div className="flex w-full flex-col overflow-hidden rounded-[8px] bg-[#F8FAFC] md:w-1/2">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src={appImages.blog1Container3}
                alt="Tham quan hệ thống giám sát của Mebi Farm"
                fill
                className="object-cover"
              />
            </div>

            <p className="py-2 text-center text-xs italic leading-4 text-[#475569]">
              Tham quan hệ thống giám sát của Mebi Farm
            </p>
          </div>
        </div>

        {/* container 4 */}
        <div className="rounded-b-[5px] bg-gradient-to-t from-[#E5F6FF] to-[#FFFFFF]">
          <p className="mb-4 bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-[24px] font-bold uppercase leading-[32px] text-[#0A0A0A] text-transparent">
            Đối Thoại Về Chuyển Đổi Xanh <br /> Và Nâng Cao Năng Lực Cạnh Tranh
          </p>

          <div className="flex flex-col text-base leading-6 text-[#0A0A0A]">
            <p>
              Hai bên đã trao đổi sâu về vai trò của doanh nghiệp trong việc:
            </p>
            <ul className="ml-6 list-disc">
              <li>Tham gia xây dựng tiêu chuẩn sản xuất nông nghiệp mới</li>
              <li>Thúc đẩy liên kết chuỗi giá trị bền vững</li>
              <li>
                Gia tăng giá trị sản phẩm thông qua chuẩn hóa và minh bạch hóa
                quy trình
              </li>
              <li>
                Đóng góp vào chiến lược phát triển kinh tế xanh của vùng ĐBSCL
              </li>
            </ul>
          </div>
          <div className="relative w-full shrink-0 overflow-hidden">
            <Image
              src={appImages.blog1Container4}
              alt="Giới thiệu quy trình kiểm tra trứng"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
            <div>
              <p className="rounded-b-[5px] bg-[#F8FAFC] py-2 text-center text-xs italic leading-4 text-[#475569]">
                Giới thiệu quy trình kiểm tra trứng
              </p>
            </div>
          </div>
        </div>

        <p className="my-4 text-[16px] leading-[24px] text-[#0A0A0A] md:my-8">
          Chuyến làm việc không chỉ là hoạt động tham quan doanh nghiệp, mà còn
          mở ra cơ hội hợp tác, kết nối và lan tỏa các mô hình sản xuất nông
          nghiệp tiên tiến, góp phần nâng cao hình ảnh doanh nghiệp Việt Nam
          trong tiến trình hội nhập.
        </p>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] bg-[#F8FAFC]">
          <Image
            src={appImages.blog1Container5.src}
            alt="Trao quà lưu niệm cho đoàn công tác"
            width={680}
            height={260}
            className="h-auto w-full object-cover"
          />
          <p className="py-2 text-center text-xs italic leading-4 text-[#475569]">
            Trao quà lưu niệm cho đoàn công tác
          </p>
        </div>

        <p className="mt-4 text-[16px] leading-[24px] text-[#0A0A0A] md:mt-8">
          Sự hiện diện và đánh giá tích cực từ lãnh đạo VCCI ĐBSCL là sự ghi
          nhận đối với những nỗ lực đầu tư nghiêm túc, tầm nhìn dài hạn và cam
          kết phát triển bền vững của Mebi Farm. Buổi làm việc kết thúc trong
          tinh thần hợp tác và đồng hành, hướng đến mục tiêu chung: xây dựng
          cộng đồng doanh nghiệp năng động, minh bạch và có trách nhiệm với xã
          hội.
        </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content1
