'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content10 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannr10i.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col !gap-6">
        <h1 className="text-[40px] font-black uppercase leading-[49px] text-[#0A0A0A]">
          MEBI FARM KHẲNG ĐỊNH VỊ THẾ TIÊN PHONG TRONG QUẢN LÝ AN TOÀN THỰC PHẨM
          NGÀNH TRỨNG
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={24}
              height={24}
            />
            <span className="text-sm leading-5 text-[#737373]">
              Tháng 8 27, 2025
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image src={appImages.iconUser} alt="role" width={24} height={24} />
            <span className="text-sm leading-5 text-[#737373]">Admin</span>
          </div>
        </div>
        <div className="flex w-full flex-col gap-[16px] md:flex-row">
          <div className="flex flex-1 flex-col gap-[16px]">
            <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A] ">
              TP.HCM, ngày 08/10/2025 – Trong khuôn khổ triển lãm quốc tế
              Vietstock 2025, ông Nguyễn Văn Ngà – Phó Tổng Giám đốc Mebi Farm –
              sẽ có buổi chia sẻ chuyên đề với chủ đề "Quản lý an toàn thực phẩm
              trong sản xuất trứng", diễn ra từ 14h00 đến 14h30 cùng ngày. Sự
              kiện dự kiến thu hút sự quan tâm lớn từ giới chuyên môn, doanh
              nghiệp và cơ quan quản lý trong lĩnh vực chăn nuôi – thực phẩm.
            </p>
            <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A] ">
              Hiện ông Nguyễn Văn Ngà đang trực tiếp điều hành hệ thống nông
              trại gà đẻ công nghệ cao Mebi Farm, quy mô lên đến 1,2 triệu con
              gà đẻ trứng và 400.000 gà hậu bị, cung cấp trung bình hơn 1 triệu
              quả trứng sạch, an toàn, đạt chuẩn Nhật Bản ra thị trường mỗi
              ngày. Đây là một trong những mô hình chăn nuôi hiện đại, tự động
              hóa cao, vận hành theo quy trình khép kín, có khả năng truy xuất
              nguồn gốc và kiểm soát chất lượng nghiêm ngặt hàng đầu tại Việt
              Nam.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <Image
              src={appImages.bannr101}
              alt="Mebi Farm tại sự kiện"
              className="h-auto w-full max-w-[432.5px] rounded-[8px] object-cover"
            />

            <p className="flex w-[432.5px] justify-center pt-2 text-center text-[14px] font-normal italic leading-[20px] text-[#0A0A0A]">
              Hình 2. Trứng gà hồng Pinky Egg của Mebi Farm được giới thiệu tại
              triển lãm Vietstock 2025. Ảnh: Nguyễn Thủy.
            </p>
          </div>
        </div>
        <div>
          <Image
            src={appImages.bannr102}
            alt="Mebi Farm tại sự kiện"
            className="h-[889px] w-[889px] rounded-[8px] object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-[12px]">
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Trong thời gian tới, ông Ngà sẽ chia sẻ 4 nội dung cốt lõi về chuỗi
            quản lý an toàn thực phẩm (ATTP) trong sản xuất trứng tại Mebi Farm:
          </p>
          <ul className="flex flex-col gap-3">
            <li className="flex items-start gap-2">
              <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
              <div>
                <p className="text-base font-bold text-[#EB5E25]">
                  Thế nào là thực phẩm an toàn?
                </p>
                <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
                  Phân tích các yếu tố then chốt tạo nên thực phẩm an toàn và
                  nhận diện các mối nguy trong chuỗi sản xuất thực phẩm nông
                  nghiệp.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
              <div>
                <p className="text-base font-bold text-[#EB5E25]">
                  Quản lý ATTP tại nông trại Mebi Farm
                </p>
                <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
                  Giới thiệu quy trình chăn nuôi khép kín ứng dụng công nghệ
                  cao, đảm bảo chất lượng từ con giống, nguồn gốc thức ăn, môi
                  trường sống đến vệ sinh chuồng trại.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
              <div>
                <p className="text-base font-bold text-[#EB5E25]">
                  Quản lý ATTP tại nhà máy xử lý và đóng gói trứng
                </p>
                <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
                  Trình bày quy trình thu hoạch, phân loại, đóng gói trứng theo
                  tiêu chuẩn ISO, HACCP và các tiêu chí kiểm định nghiêm ngặt.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
              <div>
                <p className="text-base font-bold text-[#EB5E25]">
                  Khuyến nghị bảo quản, vận chuyển và sử dụng
                </p>
                <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
                  Cung cấp hướng dẫn thực tiễn giúp duy trì chất lượng trứng
                  trong suốt quá trình từ nhà máy đến tay người tiêu dùng.
                </p>
              </div>
            </li>
          </ul>
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Sự kiện không chỉ thể hiện cam kết mạnh mẽ của Mebi Farm trong việc
            bảo vệ sức khỏe cộng đồng, mà còn khẳng định vai trò tiên phong của
            doanh nghiệp trong việc thúc đẩy nông nghiệp sạch, bền vững và có
            trách nhiệm tại Việt Nam.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <h3 className="text-[20px] font-bold uppercase leading-[26px] text-[#EB5E25]">
              THÔNG TIN VỀ BUỔI CHIA SẺ
            </h3>
            <ul className="flex flex-col gap-2">
              <li className="flex items-start gap-2">
                <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="flex text-[16px] font-bold leading-[24px] text-[#0A0A0A]">
                  <p className="font-bold text-[#EB5E25]">Thời gian:&nbsp;</p>
                  14h00 – 14h30, ngày 08/10/2025
                </p>
              </li>
              <li className="flex items-start gap-2">
                <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="flex text-[16px] font-bold leading-[24px] text-[#0A0A0A]">
                  <p className="font-bold text-[#EB5E25]">Địa điểm:&nbsp;</p>
                  Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC) – 799 Nguyễn Văn
                  Linh, P. Tân Phú, Q.7, TP. Hồ Chí Minh
                </p>
              </li>
              <li className="flex items-start gap-2">
                <p className="mt-1 block h-2 w-2 min-w-[8px] rounded-full bg-[#EB5E25]" />
                <p className="flex text-[16px] font-bold leading-[24px] text-[#0A0A0A]">
                  <p className="font-bold text-[#EB5E25]">Khu vực:&nbsp;</p>
                  Nhà A – EGOCCELLENT THEATRE, gian hàng A.M14
                </p>
              </li>
            </ul>
          </div>
          <p className="mt-4 text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Đặc biệt, tại gian hàng trưng bày, Mebi Farm sẽ mang đến trải nghiệm
            miễn phí sản phẩm trứng gà thuần chay Pinky Egg. Lần đầu tiên xuất
            hiện tại Vietstock – một bước tiến mới trong xu hướng thực phẩm
            xanh, vì sức khỏe và môi trường.
          </p>
        </div>
        <div>
          <p className="flex justify-center text-center text-[16px] font-bold leading-[28px] text-[#EB5E25]">
            MEBI FARM HÂN HẠNH ĐÓN TIẾP QUÝ KHÁCH HÀNG, QUÝ ĐỐI TÁC ĐẾN THAM
            QUAN VÀ CÙNG ĐỒNG HÀNH VÌ MỘT NGÀNH CHĂN NUÔI AN TOÀN – BỀN VỮNG!
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content10
