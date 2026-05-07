'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content19 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 18);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.blog19Banner.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[36px] md:leading-10">
          Trang trại nuôi gà đẻ trứng Mebi Farm công nghệ Nhật Bản bắt đầu hoàn
          thiện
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
        <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4 md:pl-6">
          <p className="text-lg font-bold leading-7 text-[#EB5E25] md:text-2xl md:leading-8">
            Vào ngày 17-1, Công ty Cổ phần Mebi Farm đã long trọng tổ chức lễ
            khánh thành khu chăn nuôi gà đẻ trứng công nghệ cao tại thôn Hiệp
            Hòa, xã Tân Thắng, huyện Hàm Tân, tỉnh Bình Thuận. Đây là một cột
            mốc quan trọng, đánh dấu bước tiến mới của doanh nghiệp trong lĩnh
            vực nông nghiệp hiện đại.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex w-full flex-col gap-4">
            <p className="text-[18px] font-bold leading-[28px] text-[#0A0A0A] md:text-2xl md:leading-8">
              Công nghệ Nhật Bản và quy trình tự động hóa toàn diện
            </p>
            <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
              Dự án gây ấn tượng mạnh mẽ khi sở hữu dây chuyền công nghệ Nhật
              Bản hoàn toàn tự động. Trước đó, từ cuối tháng 5-2023, Công ty Cổ
              phần Mebi Farm đã bắt đầu triển khai lắp dựng và từng bước hoàn
              thiện trang trại gà đẻ trực thuộc Khu Chăn nuôi công nghệ cao Mebi
              Farm Bình Thuận để kịp đi vào vận hành đúng tiến độ.
            </p>
          </div>

          {/* container Tổng quan dự án */}
          <div className="mx-auto rounded-[8px] bg-[#FFF8F5] p-4">
            <h2 className="mb-4 text-center text-base font-bold leading-6 text-[#EB5E25] md:text-lg md:leading-7">
              TỔNG QUAN DỰ ÁN
            </h2>

            <div className="flex flex-col justify-center gap-4 md:flex-row">
              {/* cột trên mobile*/}
              <div className="block md:hidden">
                <div className="flex h-full w-full flex-col gap-2 md:w-[200px] md:justify-between md:gap-4">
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

              {/* cột trái*/}
              <div className="flex flex-1 flex-col items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-6 ">
                <h3 className="mb-4 text-center text-sm font-bold leading-5 text-[#EB5E25] md:text-base md:leading-6">
                  Trang thiết bị máy móc công nghệ Nhật Bản
                </h3>

                <ul className="list-inside space-y-2 text-xs leading-4 text-[#0A0A0A] md:text-base md:leading-6">
                  <li className="flex gap-2">
                    <span className="shrink-0 text-[#0A0A0A]">•</span>
                    <p>
                      <span className="font-bold text-[#0A0A0A]">Hytem:</span>{' '}
                      Hệ thống chuồng trại và thiết bị quản lý thông minh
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
                      <span className="font-bold text-[#0A0A0A]">NABEL:</span>{' '}
                      Xử lý vệ sinh, kiểm định chất lượng, phân loại và đóng gói
                    </p>
                  </li>
                </ul>
              </div>

              {/* cột phải*/}
              <div className="hidden md:block">
                <div className="flex h-full w-full flex-col gap-2 md:w-[200px] md:justify-between md:gap-4">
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
          </div>

          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] text-center">
            <Image
              src={appImages.blog19Container1.src}
              alt="Trang trại nuôi gà đẻ trứng Mebi Farm công nghệ Nhật Bản bắt đầu hoàn thiện - Hình 1"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
            <p className="pt-4 text-xs font-normal leading-4 text-[#737373] md:text-sm md:leading-5">
              Dự án có tổng diện tích 70 hecta, nằm tại xã Tân Thắng, huyện Hàm
              Tân, tỉnh Bình Thuận
            </p>
          </div>

          <div className="w-full border-l-4 border-[#EB5E25] px-2 pl-4">
            <p className="text-base font-bold leading-6 text-[#EB5E25] md:text-lg md:leading-7">
              Trang trại được đầu tư bài bản theo mô hình công nghệ cao với hệ
              thống chuồng trại thiết kế tự động hóa hoàn toàn. Sự kết nối đồng
              bộ giữa các hệ thống công năng đã tạo nên một chuỗi chăn nuôi và
              sản xuất theo quy trình khép kín, đảm bảo cung ứng ra thị trường
              những sản phẩm chất lượng vượt trội. Mọi công đoạn, từ kiểm soát
              nguồn nguyên liệu đầu vào cho đến khâu hoàn thiện sản phẩm đầu ra,
              đều được giám sát một cách nghiêm ngặt.
            </p>
          </div>

          {/* container Công nghệ Nhật Bản tự động hóa toàn bộ */}
          <div className="rounded-[8px] bg-[#FFF8F5] p-4">
            <h2 className="mb-6 text-center text-base font-bold uppercase leading-6 text-[#EB5E25] md:text-lg md:leading-7">
              Công nghệ Nhật Bản tự động hóa toàn bộ
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* cột 1 */}
              <div className="flex flex-col items-center gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                <div className="flex items-center gap-2 md:flex-col">
                  <Image
                    src={appImages.iconRobot}
                    alt="Robot"
                    width={24}
                    height={24}
                  />
                  <h3 className="text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
                    Chăm sóc gà theo hệ thống tự động
                  </h3>
                </div>
                <p className="text-center text-sm leading-relaxed text-[#0A0A0A]">
                  Hệ thống chuồng gà được vận hành hoàn toàn tự động, kết nối
                  đồng bộ với các công năng khác nhằm tạo nên chuỗi chăn nuôi và
                  sản xuất theo một quy trình khép kín hiện đại.
                </p>
              </div>

              {/* cột 2 */}
              <div className="flex flex-col items-center gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                <div className="flex items-center gap-2 md:flex-col">
                  <Image
                    src={appImages.iconSettings}
                    alt="Settings"
                    width={24}
                    height={24}
                  />
                  <h3 className="text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
                    Thu gom và xử lý phân tự động
                  </h3>
                </div>
                <p className="text-center text-sm leading-relaxed text-[#0A0A0A]">
                  Trang bị hệ thống thu gom và xử lý phân gà tươi thành phân hữu
                  cơ thành phẩm, đảm bảo tuân thủ nghiêm ngặt các quy trình và
                  tiêu chuẩn công nghệ COMPO tiên tiến từ Nhật Bản.
                </p>
              </div>

              {/* cột 3 */}
              <div className="flex flex-col items-center gap-2 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                <div className="flex items-center gap-2 md:flex-col">
                  <Image
                    src={appImages.iconSoftware}
                    alt="Software"
                    width={24}
                    height={24}
                  />
                  <h3 className="text-center text-sm font-bold leading-[20px] text-[#EB5E25]">
                    Quản lý dễ dàng qua phần mềm
                  </h3>
                </div>

                <p className="text-center text-sm leading-relaxed text-[#0A0A0A]">
                  Khu vực sơ chế và phân loại được trang bị hệ thống máy xử lý
                  trứng kết nối liên hoàn trực tiếp với cụm nhà gà đẻ thương
                  phẩm, giúp tối ưu hóa năng suất và chất lượng đầu ra.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 md:gap-4">
          <p className="text-[18px] font-bold leading-[28px] text-[#0A0A0A] md:text-2xl md:leading-8">
            Trang trại theo tiêu chí nông nghiệp tuần hoàn
          </p>
          <div className="flex flex-col gap-2 md:gap-4 text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
            <p>
              Đặc biệt, trang trại được xây dựng dựa trên các tiêu chí nông
              nghiệp tuần hoàn. Chia sẻ về tâm huyết này, ông Nguyễn Văn Ngà –
              Cố vấn chiến lược Mebi Group cho biết:
            </p>
            <p>
              &quot;Để thực hiện dự án này, chúng tôi đã tham quan và học hỏi
              tại rất nhiều quốc gia trên thế giới. Sau quá trình so sánh, đối
              chiếu, chúng tôi quyết định lựa chọn công nghệ của Nhật Bản – hệ
              thống tiên tiến nhất và đặc biệt phù hợp với môi trường nóng ẩm
              tại Việt Nam. Mọi hoạt động từ cho ăn, cho uống đến dọn vệ sinh
              đều được kiểm soát bằng phần mềm trên ứng dụng điện thoại. Nhờ đó,
              người quản lý có thể theo dõi và can thiệp vào vận hành hệ thống
              tự động tại bất cứ đâu trên thế giới.&quot;
            </p>
            <p>
              Về quy mô, Khu Chăn nuôi công nghệ cao Mebi Farm Bình Thuận được
              phân chia thành hai khu vực tổ chức riêng biệt: khu nuôi gà mái
              giai đoạn hậu bị và khu nuôi gà giai đoạn đẻ trứng thương phẩm.
              Việc phân tách này giúp tối ưu hóa quy trình chăm sóc và quản lý
              sức khỏe đàn gia cầm.
            </p>
          </div>

          {/* container Chăn nuôi công nghệ cao Mebi Farm */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-[12px] bg-[#FFF8F5] p-4 md:flex-row">
            <div className="flex-1 flex">
              <h2 className="text-center text-base font-bold leading-6 text-[#EB5E25] md:max-w-[400px]">
                Chăn nuôi công nghệ cao Mebi Farm Bình Thuận gồm hai khu tổ chức
                riêng biệt
              </h2>
            </div>

            <div className="flex w-full flex-row gap-4 md:w-auto">
              <div className="flex w-full items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 text-center md:max-w-[124px]">
                <p className="text-sm font-bold leading-5 text-[#EB5E25]">
                  Khu nuôi gà mái giai đoạn hậu bị
                </p>
              </div>

              <div className="flex w-full items-center justify-center rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4 text-center md:max-w-[124px]">
                <p className="text-sm font-bold leading-5 text-[#EB5E25]">
                  Gà trong giai đoạn đẻ trứng
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] text-center">
          <Image
            src={appImages.blog19Container2}
            alt="Trang trại nuôi gà đẻ trứng Mebi Farm công nghệ Nhật Bản bắt đầu hoàn thiện - Hình 2"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
          <p className="pt-4 text-xs font-normal leading-4 text-[#737373] md:text-sm md:leading-5">
            Trang trại theo tiêu chí nông nghiệp tuần hoàn
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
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
              <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
                Đây là dự án nông nghiệp tuần hoàn tiêu biểu, đáp ứng đầy đủ các
                tiêu chuẩn quốc tế về nông nghiệp sạch và xanh. Sau khi hoàn
                thành, dự án không chỉ trở thành một trong những mô hình ứng
                dụng công nghệ cao hiện đại bậc nhất Việt Nam và khu vực Đông
                Nam Á, mà còn giải quyết triệt để bài toán môi trường. Đáng chú
                ý, nguồn phân hữu cơ thu được còn được chuyển hóa thành nguồn
                thu chính, khẳng định giá trị bền vững của dự án.
              </p>
              <p className="text-sm font-normal italic leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
                Theo ông Huỳnh Công Tuấn – Chủ tịch HĐQT Mebi Farm
              </p>
            </div>
          </div>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
            Dự kiến trong năm 2024, Mebi Farm sẽ chính thức đưa những lô trứng
            gà đạt tiêu chuẩn Nhật Bản lên kệ tại các hệ thống siêu thị, mang
            đến sự lựa chọn an toàn và chất lượng cho người tiêu dùng Việt Nam.
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content19
