'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

import { News_Mocks } from '../data'

const Content19 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.blog19Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div>
        <h1 className="text-[40px] font-black uppercase">
          Trang trại nuôi gà đẻ trứng Mebi Farm công nghệ Nhật Bản bắt đầu hoàn
          thiện
        </h1>
        <div className="flex items-center gap-4 border-b py-4">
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

        <div className="my-6 w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:max-h-[196px] md:pl-6">
          <p className="text-[16px] leading-[24px] text-[#0A0A0A]">
            Dự án có{' '}
            <span className="font-bold">
              tổng diện tích 70 hecta, nằm tại xã Tân Thắng, huyện Hàm Tân, Bình
              Thuận.{' '}
            </span>
            Trang trại nuôi gà đẻ trứng theo công nghệ và tiêu chuẩn Nhật Bản
            với mục đích cung cấp cho người tiêu dùng Việt Nam sản phẩm trứng
            chất lượng cao, an toàn và dinh dưỡng.
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
          <p className="text-[18px] font-bold leading-[28px] text-[#0A0A0A]">
            Công nghệ Nhật Bản hoàn toàn tự động
          </p>
          <p className="text-[16px] font-normal leading-[28px] text-[#0A0A0A]">
            Cuối tháng 5.2023, Công ty Cổ phần Mebi Farm đã triển khai lắp dựng
            và hoàn thiện trang trại gà đẻ tại Khu Chăn nuôi công nghệ cao Mebi
            Farm Bình Thuận.
          </p>
        </div>

        {/* container Tổng quan dự án */}
        <div className="mx-auto my-6 rounded-[8px] bg-[#FFF8F5] p-4">
          <h2 className="mb-4 text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
            TỔNG QUAN DỰ ÁN
          </h2>

          <div className="flex flex-col justify-center gap-2 md:flex-row">
            {/* cột phải*/}
            <div className="flex flex-1 flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-6 ">
              <h3 className="mb-4 text-center text-[16px] font-bold leading-[20px] text-[#EB5E25]">
                Trang thiết bị máy móc công nghệ Nhật Bản
              </h3>

              <ul className="list-inside space-y-2 text-[16px] leading-[20px] text-[#0A0A0A]">
                <li className="flex gap-2">
                  <span className="shrink-0 text-[#0A0A0A]">•</span>
                  <p>
                    <span className="font-bold text-[#0A0A0A]">Hytem:</span> Hệ
                    thống chuồng trại và thiết bị quản lý thông minh
                  </p>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0 text-[#0A0A0A]">•</span>
                  <p>
                    <span className="font-bold text-[#0A0A0A]">
                      Chubu Ecotec:
                    </span>{' '}
                    Hệ thống xử lý, chuyển hóa chất thải, kiểm soát môi trường
                    và tuần hoàn kinh tế.
                  </p>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0 text-[#0A0A0A]">•</span>
                  <p>
                    <span className="font-bold text-[#0A0A0A]">NABEL:</span> Xử
                    lý vệ sinh, kiểm định chất lượng, phân loại và đóng gói
                  </p>
                </li>
              </ul>
            </div>

            {/* cột phải*/}
            <div className="flex w-full flex-col gap-3 md:w-[220px] md:justify-between">
              <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                  1,2 Triệu+
                </p>
                <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                  Gà đẻ trứng
                </p>
              </div>

              <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                  400 Ngàn+
                </p>
                <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                  Gà hậu bị
                </p>
              </div>

              <div className="flex h-full flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-3 shadow-sm">
                <p className="text-sm font-[800] leading-[20px] text-[#EB5E25]">
                  70 Hecta
                </p>
                <p className="text-[10px] font-normal leading-[16px] text-[#0A0A0A]">
                  Tổng diện tích
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] text-center">
          <Image
            src={appImages.blog19Container1.src}
            alt="Dự án có tổng diện tích 70 hecta, nằm tại xã Tân Thắng, huyện Hàm
            Tân, tỉnh Bình Thuận"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
          <p className="p-4 text-[14px] font-normal leading-[20px] text-[#737373]">
            Dự án có tổng diện tích 70 hecta, nằm tại xã Tân Thắng, huyện Hàm
            Tân, tỉnh Bình Thuận
          </p>
        </div>

        <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:max-h-[196px]">
          <p className="text-[16px] leading-[24px] text-[#0A0A0A]">
            Trang trại gà đẻ trứng công nghệ cao Mebi Farm được đầu tư theo mô
            hình công nghệ cao, hệ thống chuồng trại được thiết kế hoàn toàn tự
            động, có kết nối với các hệ thống công năng khác tạo nên chuỗi chăn
            nuôi và sản xuất theo quy trình khép kín tạo ra sản phẩm chất lượng
            cao. Sản phẩm được kiểm soát chặt chẽ từ nguồn nguyên liệu đầu vào
            cho đến khâu hoàn thiện sản phẩm đầu ra.
          </p>
        </div>

        {/* container Công nghệ Nhật Bản tự động hóa toàn bộ */}
        <div className="my-6 rounded-[8px] bg-[#FFF8F5] p-4">
          <h2 className="mb-6 text-center text-2xl font-bold uppercase leading-[32px] text-[#EB5E25]">
            Công nghệ Nhật Bản tự động hóa toàn bộ
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* cột 1 */}
            <div className="flex flex-col gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
              <div className="flex items-center gap-2">
                <Image
                  src={appImages.iconRobot}
                  alt="Robot"
                  width={24}
                  height={24}
                />
                <h3 className="text-sm font-bold leading-[20px] text-[#EB5E25]">
                  Cho gà ăn và uống tự động
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#0A0A0A]">
                Hệ thống chuồng gà được thiết kế vận hành hoàn toàn tự động, có
                kết nối đồng bộ với hệ thống công năng khác tạo nên chuỗi chăn
                nuôi và sản xuất theo quy trình khép kín.
              </p>
            </div>

            {/* cột 2 */}
            <div className="flex flex-col gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
              <div className="flex items-center gap-2">
                <Image
                  src={appImages.iconSettings}
                  alt="Settings"
                  width={24}
                  height={24}
                />
                <h3 className="text-sm font-bold leading-[20px] text-[#EB5E25]">
                  Thu gom phân tự động
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#0A0A0A]">
                Trang bị hệ thống thu gom phân gà tự động và xử lý từ phân gà
                tươi thành phân gà hữu cơ thành phẩm theo quy trình và tiêu
                chuẩn công nghệ COMPO của Nhật Bản.
              </p>
            </div>

            {/* cột 3 */}
            <div className="flex flex-col gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
              <div className="flex items-center gap-2">
                <Image
                  src={appImages.iconSoftware}
                  alt="Software"
                  width={24}
                  height={24}
                />
                <h3 className="text-sm font-bold leading-[20px] text-[#EB5E25]">
                  Quản lý qua phần mềm
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#0A0A0A]">
                Khu sơ chế, phân loại và đóng gói trứng với hệ thống máy xử lý
                được kết nối liên hoàn với cụm nhà gà đẻ thương phẩm.
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-4">
          <p className="text-[18px] font-bold leading-[28px] text-[#0A0A0A]">
            Trang trại theo tiêu chí nông nghiệp tuần hoàn
          </p>
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Ông Nguyễn Văn Ngà, Cố vấn chiến lược Mebi Group, chia sẻ: “Để thực
            hiện dự án này, chúng tôi đi rất nhiều nước trên thế giới và sau khi
            so sánh đối chiếu thì lựa chọn thiết bị công nghệ của Nhật Bản, tiên
            tiến nhất và phù hợp môi trường nóng ẩm của Việt Nam.
            <span className="font-bold">
              {' '}
              Thiết bị công nghệ tự động hóa từ khâu cho ăn, cho uống, dọn phân…
              được kiểm soát bằng phần mềm cài trên ứng dụng điện thoại di động.
            </span>{' '}
            Người quản lý có thể ngồi bất cứ đâu trên thế giới cũng biết hiện
            trạng hoạt động trang trại và can thiệp qua hệ thống tự động”.
          </p>
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Khu Chăn nuôi công nghệ cao Mebi Farm Bình Thuận gồm hai khu tổ chức
            riêng biệt: khu nuôi gà mái giai đoạn hậu bị và khu nuôi gà giai
            đoạn đẻ trứng thương phẩm.
          </p>
        </div>

        {/* container Chăn nuôi công nghệ cao Mebi Farm */}
        <div className="my-6 flex flex-col items-center justify-between gap-6 rounded-[12px] bg-[#FFF8F5] p-4 md:flex-row">
          <h2 className="text-base font-bold uppercase leading-[24px] text-[#EB5E25] md:max-w-[412px]">
            Chăn nuôi công nghệ cao Mebi Farm Bình Thuận gồm hai khu tổ chức
            riêng biệt
          </h2>

          <div className="flex w-full flex-col gap-6 sm:flex-row md:w-auto">
            <div className="flex items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 text-center md:w-[195px]">
              <p className="text-[16px] font-normal leading-[24px] text-[#EB5E25]">
                Khu nuôi gà mái giai đoạn hậu bị
              </p>
            </div>

            <div className="flex items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 text-center md:w-[195px]">
              <p className="text-[16px] font-normal leading-[24px] text-[#EB5E25]">
                Gà trong giai đoạn đẻ trứng
              </p>
            </div>
          </div>
        </div>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] text-center">
          <Image
            src={appImages.blog19Container2}
            alt="Trang trại theo tiêu chí nông nghiệp tuần hoàn"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
          <p className="pt-4 text-[14px] font-normal leading-[20px] text-[#737373]">
            Trang trại theo tiêu chí nông nghiệp tuần hoàn
          </p>
        </div>

        <div className="flex w-full flex-col gap-4 my-6">
          <div className="flex items-start gap-3">
            <div className="shrink-0">
              <Image
                src={appImages.iconIgf}
                alt="Icon Quote"
                width={16}
                height={16}
              />
            </div>
            <div className="flex flex-col gap-3 px-2">
              <p className="text-[16px] font-normal leading-[24px] text-[#737373]">
                Đây là dự án nông nghiệp tuần hoàn, đáp ứng tiêu chí nông nghiệp
                sạch, xanh theo chuẩn quốc tế. Dự án này hoàn thành là một mô
                hình ứng dụng công nghệ cao hiện đại bậcnhất Việt Nam cũng như
                Đông Nam Á. Chúng tôi giải quyết rất tốt vấn đề môi trường, còn
                mang lại nguồn thu từ phân hữu cơ là nguồn thu chính của dự án
              </p>
              <p className="text-[16px] font-normal italic leading-[24px] text-[#0A0A0A]">
                Theo ông Huỳnh Công Tuấn – Chủ tịch HĐQT Mebi Farm
              </p>
            </div>
          </div>
          <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
            Trong 2024, MebiFarm sẽ có những lô trứng gà tiêu chuẩn Nhật Bản
            trên kệ các siêu thị phục vụ người tiêu dùng Việt Nam.
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content19
