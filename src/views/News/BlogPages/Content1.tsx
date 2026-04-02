'use client'

import { appImages } from '@/constants/appInfo'
import Image from 'next/image'


const Content1 = () => {
  return (
    <div className="mt-[64px] flex flex-col gap-0 md:gap-8 md:pb-[80px] lg:mt-[100px]">
      <div className="relative aspect-[16/9] w-full ">
        <Image
          src={appImages.bannerBlog1}
          alt={'VCCI đồng bằnd sông Cửu Long'}
          fill
          priority
        />
      </div>

      <div className="flex min-h-[100vh] flex-col items-center gap-0 md:gap-8 md:p-0">
        <p className="max-w-[640px] p-4 text-base  font-bold italic leading-6 md:p-0">
          Ngày 26/02, ông Nguyễn Phương Lam – Giám đốc Liên đoàn Thương mại và
          Công nghiệp Việt Nam (VCCI) Chi nhánh Đồng bằng Sông Cửu Long – đã dẫn
          đầu đoàn công tác đến tham quan và làm việc tại Công ty Cổ phần Mebi
          Farm.
        </p>
        <p className="max-w-[640px] p-4 pt-0 text-base font-normal leading-6 md:p-0">
          Tiếp và làm việc với đoàn có ông Huỳnh Công Tuấn - CT HĐQT Công ty Cổ
          phần Mebi Farm, bà Lâm Thúy Ái - Tổng Giám đốc Công ty cùng Ban điều
          hành. Khẳng định vai trò doanh nghiệp trong hệ sinh thái kinh tế vùng
          VCCI ĐBSCL là tổ chức đại diện cộng đồng doanh nghiệp khu vực, đóng
          vai trò cầu nối giữa doanh nghiệp - chính quyền - thị trường, thúc đẩy
          cải thiện môi trường kinh doanh và nâng cao năng lực cạnh tranh vùng
          Đồng bằng sông Cửu Long.
        </p>

        <div className="relative flex w-full flex-col justify-center md:flex-row">
          <div className="flex  max-w-[640px] flex-col gap-4 p-4 md:p-0">
            <h3 className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-lg font-bold leading-7 text-transparent md:whitespace-pre-line md:text-[36px] md:leading-10">
              {`Giới Thiệu Mô Hình\nNông Nghiệp Công Nghệ Cao\n- Quản Trị Minh Bạch`}
            </h3>
            <div>
              <p className="text-base font-normal leading-6">
                Tại buổi làm việc, bà Lâm Thúy Ái đã trực tiếp giới thiệu với
                đoàn công tác về:
              </p>
              <ul className="ml-6 list-disc text-left text-base leading-6">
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

          <div className="overflow-hidden md:absolute md:bottom-0 md:right-0 md:h-[380px] md:w-[400px]">
            <Image
              src={appImages.image1Blog1}
              alt="Mebi Farm"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-10 w-full md:mt-0">
          <Image
            src={appImages.image2Blog1}
            alt="Mebi Farm"
            className="w-full object-cover"
          />
        </div>

        <div className="flex max-w-[640px] flex-col gap-[10px] p-4 pt-6 md:gap-8 md:px-0 md:py-0">
          <div className="border-l-4 border-[#EB5E25] pl-6 text-lg font-bold text-[#EB5E25] md:text-xl">
            <p className="leading-7">
              Bà Lâm Thúy Ái nhấn mạnh: “Mebi Farm phát triển dựa trên nền tảng
              quản trị chuẩn mực, lấy chất lượng và tính minh bạch làm trung
              tâm, xem đây là điều kiện tiên quyết để xây dựng niềm tin thị
              trường và nâng cao giá trị nông sản Việt.”
            </p>
          </div>

          <p className="text-base leading-6">
            Chuyến thăm và làm việc tại Mebi Farm thể hiện sự quan tâm của VCCI
            ĐBSCL đối với các mô hình nông nghiệp công nghệ cao, sản xuất minh
            bạch và phát triển theo định hướng kinh tế xanh – tuần hoàn. Ông
            Nguyễn Phương Lam đánh giá cao tinh thần đầu tư bài bản, tư duy quản
            trị hiện đại và định hướng phát triển bền vững của Mebi Farm, đặc
            biệt trong bối cảnh nông nghiệp Việt Nam đang đứng trước yêu cầu
            chuyển đổi xanh, nâng cao tiêu chuẩn và hội nhập sâu vào chuỗi giá
            trị toàn cầu.
          </p>
        </div>

        <div className="w-full">
          <Image
            src={appImages.image3Blog1}
            alt="Mebi Farm"
            className="w-full object-cover"
          />
        </div>

        <div className="w-full">
          <div className="relative">
            <div className="inset-0 z-40 flex flex-col items-center justify-start gap-4 p-4 md:absolute md:p-0">
              <div className="flex w-full max-w-[640px] flex-col gap-4 pt-4">
                <h3 className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text pt-4 text-lg font-bold leading-7 text-transparent md:pt-0 md:text-[36px] md:leading-10">
                  Đối Thoại Về Chuyển Đổi Xanh <br /> Và Nâng Cao Năng Lực Cạnh
                  Tranh
                </h3>
                <div>
                  <p className="text-start text-base font-normal leading-6">
                    Hai bên đã trao đổi sâu về vai trò của doanh nghiệp trong
                    việc:
                  </p>
                  <ul className="ml-6 list-disc text-left text-base leading-6">
                    <li>
                      Tham gia xây dựng tiêu chuẩn sản xuất nông nghiệp mới
                    </li>
                    <li>Thúc đẩy liên kết chuỗi giá trị bền vững</li>
                    <li>
                      Gia tăng giá trị sản phẩm thông qua chuẩn hóa và minh bạch
                      hóa quy trình
                    </li>
                    <li>
                      Đóng góp vào chiến lược phát triển kinh tế xanh của vùng
                      ĐBSCL
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <Image
              src={appImages.image4Blog1}
              alt="Mebi Farm"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex max-w-[640px] flex-col gap-4 p-4 md:gap-8 md:p-0">
          <p>
            Chuyến làm việc không chỉ là hoạt động tham quan doanh nghiệp, mà
            còn mở ra cơ hội hợp tác, kết nối và lan tỏa các mô hình sản xuất
            nông nghiệp tiên tiến, góp phần nâng cao hình ảnh doanh nghiệp Việt
            Nam trong tiến trình hội nhập.
          </p>
          <p>
            Sự hiện diện và đánh giá tích cực từ lãnh đạo VCCI ĐBSCL là sự ghi
            nhận đối với những nỗ lực đầu tư nghiêm túc, tầm nhìn dài hạn và cam
            kết phát triển bền vững của Mebi Farm. Buổi làm việc kết thúc trong
            tinh thần hợp tác và đồng hành, hướng đến mục tiêu chung: xây dựng
            cộng đồng doanh nghiệp năng động, minh bạch và có trách nhiệm với xã
            hội.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Content1
