"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { Separator } from '@/components/ui/separator'
import NewsContainer from '@/components/news/NewsContainer'

const Content17 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog17.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            Mebi Farm - Hành trình mang trứng sạch đến mọi nhà
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                className="h-4 w-4 md:h-6 md:w-6"
              />
              <span className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5">
                Tháng 8 27, 2025
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                className="h-4 w-4 md:h-6 md:w-6"
              />
              <span className="text-xs leading-4 text-[#737373] md:text-sm md:leading-5">
                Admin
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="w-full border-l-4  border-[#EB5E25] pl-6">
            <p className="text-sm font-bold leading-5 text-[#737373] md:text-xl md:leading-7">
              Khu chăn nuôi gà đẻ trứng Mebi Farm của Công ty Cổ phần Mebi Farm
              có tổng diện tích hơn 70 hecta, với diện tích xây dựng khoảng 45
              hecta, còn lại là đất trồng cây xanh làm vùng đệm an toàn sinh
              học.
            </p>
          </div>

          <div className="flex flex-col gap-8 text-justify text-sm leading-5 md:flex-row md:text-base md:leading-6">
            <div className="flex flex-1 flex-col gap-4">
              <div className="border-b-4 border-[#EB5E25] pb-4 md:pb-5">
                <p>
                  Quy mô thiết kế của khu chăn nuôi là 1.200.000 gà đẻ và
                  400.000 gà hậu bị, được chia làm 2 giai đoạn; giai đoạn 1:
                  600.000 gà đẻ, 200.000 gà hậu bị; giai đoạn 2 với 600.000 gà
                  đẻ, 200.000 gà hậu bị. Khu chăn nuôi có khả năng sản xuất hơn
                  375 triệu trứng/năm. Tổng mức đầu tư dự án trong 2 giai đoạn
                  là hơn 1.000 tỷ đồng.
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-2 md:mt-0 md:gap-4">
                <h3 className="hidden text-center text-sm leading-5 md:block">
                  Khu chăn nuôi gà đẻ trứng Mebi Farm được đầu tư đồng bộ, hiện
                  đại
                </h3>
                <Image
                  src={appImages.image1Blog17}
                  alt="Image 1"
                  className="md:h-[628px] "
                />
                <h3 className="block text-center text-sm leading-5 md:hidden">
                  Khu chăn nuôi gà đẻ trứng Mebi Farm được đầu tư đồng bộ, hiện
                  đại
                </h3>
              </div>
            </div>

            <div className="flex-1 gap-2 md:gap-4">
              <Image
                src={appImages.image2Blog17}
                alt="Image 1"
                className="md:h-[852px]"
              />
              <h3 className="text-center text-sm leading-5">
                Bên ngoài khu chăn nuôi gà hậu bị của Mebi Farm
              </h3>
            </div>
          </div>

          <p className="hidden text-base leading-6 md:block">
            Quy hoạch tổng thể của khu chăn nuôi gà đẻ Mebi Farm gồm các khu
            chức năng như sau: Khu văn phòng và nhà ở nhân viên; khu chăn nuôi
            gà hậu bị; khu chăn nuôi gà đẻ; nhà máy thức ăn; nhà máy đóng gói
            trứng; khu sản xuất phân bón hữu cơ; dự án điện mặt trời, panell sẽ
            được lắp đặt trên mái tất cả các nhà xưởng. Tất cả đều được thiết kế
            đường đi một chiều đảm bảo an toàn sinh học.
          </p>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg leading-7 md:text-2xl md:leading-8 ">
              Khu chăn nuôi gà hậu bị
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cụ thể, với khu chăn nuôi gà hậu bị sẽ nuôi gà con từ 1 ngày tuổi
              đến khi đạt 17 tuần tuổi sẽ chuyển sang nuôi gà đẻ. Gà được ăn 04
              loại khẩu phần dinh dưỡng khác nhau. Nước uống và nước làm mát
              được lọc hoàn khoáng UF; thực hiện trung bình 25 chủng vắc xin.
            </p>

            <div className="flex flex-col gap-2 overflow-hidden rounded-lg md:gap-4">
              <Image src={appImages.image4Blog17} alt="Image 1" className="" />
              <p className="text-center text-sm leading-5">
                Khu lọc hoàn khoáng bên trong trại gà hậu bị
              </p>
            </div>
          </div>

          <div className="border-l-2 border-[#EB5E25] p-4 md:px-9 md:py-4">
            <p className="text-justify text-base font-bold leading-6 text-[#EB5E25] md:text-2xl md:leading-8">
              An toàn sinh học tại khu chăn nuôi được đảm bảo chặt chẽ: Vệ sinh
              phun khử trùng và cách ly nhà sẵn sàng trước khi vào gà ít nhất 28
              ngày; thực hành cùng vào cùng ra; vệ sinh khử trùng lối đi, trong
              nhà, vật tư trước khi nhập vào khu nuôi. Y phục, giày dép bên
              ngoài được thay ra và để lại bên ngoài nhà tắm khử trùng. Sau khi
              tắm khử trùng phải  mặc y phục và giày dép trong khu nuôi theo quy
              định. Nhân viên của nhà máy tuyệt đối không được tự ý qua lại nhà
              nọ và nhà kia.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:gap-8">
            <div className="md:max-w-[300px]">
              <div className="flex flex-col gap-2 md:gap-4">
                <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                  Khu chăn nuôi gà hậu bị áp dụng công nghệ mới:
                </h3>
                <div className="flex flex-col gap-4 text-justify text-sm leading-5 md:border-b-4 md:border-[#EB5E25] md:pb-10 md:text-base md:leading-6">
                  <p>
                    Hệ thống bơm chủ động cấp oxy tươi đến từng ô chuồng; hệ
                    thống phòng ngừa rủi ro 2 cấp: khi điện cúp đột ngột, trong
                    vòng 60 giây hệ thống cửa sổ sẽ tự động vật mở (giúp gà
                    không bị ngạt do thiếu oxy) và tự động đóng khi có điện trở
                    lại.
                  </p>
                  <p>
                    Hệ thống cảm biến đo đếm, ghi nhận và báo cáo tình trạng
                    lượng thức ăn và nước uống mà gà tiêu thụ hàng ngày và báo
                    cáo các chỉ số môi trường như tốc độ gió, nhiệt độ, ẩm độ và
                    tự động hiệu chỉnh bằng hệ thống quạt thông gió và cooling
                    pad.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center justify-center gap-2 md:gap-4">
              <Image
                src={appImages.image5Blog17}
                alt="Image 1"
                className="md:h-[412px] md:w-[524px]"
              />
              <p className="text-center text-sm leading-5">
                Hệ thống chuồng trại hiện đại, tự động
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Khu chăn nuôi gà đẻ
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Thiết kế mối nhà gà đẻ có diện tích 19.54m *112m, 02 phòng mỗi
              phòng có 06 dãy Í06 tầng. Khu nhà thiết kế đủ sức tải để lắp đặt
              hệ thống pannel cho dự án điện mặt trời. Công suất mỗi nhà nuôi là
              100.000 con.
            </p>
            <p className="text-sm leading-5 md:hidden md:text-base md:leading-6">
              Sử dụng hệ thống làm mát và thông gió bằng hệ thống cooling pad
              đầu nhà và quạt hút, nhiệt độ tù 26-28 độ C. Vỏ silo thức ăn được
              mạ hợp kim chống nắng nóng. Hệ thống cấp thức ăn và nước uống bán
              tự động. Hệ thống băng tải cào phân bán tự động.
            </p>
            <p className="text-sm leading-5 md:hidden md:text-base md:leading-6">
              Hệ thống quạt phẩy trong từng dãy lồng giúp tăng cường thông gió;
              hệ thống phòng rủi ro 2 cấp: khi cúp điện đột ngột, trong vòng 60
              giây hệ thống cửa sổ sẽ tự động bật mở (giúp gà không bị ngạt do
              thiếu oxy) và tự động khi có điện trở lại.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:flex-row md:gap-8">
            <div className="flex flex-1 flex-col items-center justify-center gap-2 md:gap-4">
              <Image src={appImages.image6Blog17} alt="Image 1" className="" />
              <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                Bà Lâm Thúy Ái ( mặc áo dài) giới thiệu cho khách tham quan về
                hệ thống máy móc bên trong trang trại
              </p>
            </div>

            <div className="flex flex-1 flex-col gap-2 md:gap-4 md:border-b-4 md:border-[#EB5E25] md:pb-10">
              <p className="hidden md:block">
                Sử dụng hệ thống làm mát và thông gió bằng hệ thống cooling pad
                đầu nhà và quạt hút, nhiệt độ tù 26-28 độ C. Vỏ silo thức ăn
                được mạ hợp kim chống nắng nóng. Hệ thống cấp thức ăn và nước
                uống bán tự động. Hệ thống băng tải cào phân bán tự động.
              </p>
              <p className="hidden md:block">
                Hệ thống quạt phẩy trong từng dãy lồng giúp tăng cường thông
                gió; hệ thống phòng rủi ro 2 cấp: khi cúp điện đột ngột, trong
                vòng 60 giây hệ thống cửa sổ sẽ tự động bật mở (giúp gà không bị
                ngạt do thiếu oxy) và tự động khi có điện trở lại.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Hệ thống cảm biến đo đếm, ghi nhận và báo cáo tình trạng lượng
                thức ăn và lượng  nước uống mà gà tiêu thụ hàng ngày.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Hệ thống cảm biến đo đếm, ghi nhận và báo cáo các chỉ số môi
                trường như tốc độ gió, nhiệt độ, ẩm độ và tự động hiệu chỉnh
                bằng hệ thống quạt thông gió và coolingpad.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-8">
            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                Hệ thống băng tải trứng
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Tích hợp hệ thống cảm biến đo đếm, ghi nhận và báo cáo sản lượng
                trứng từng dãy chuồng. Hệ thống băng tải chuyền trứng về nhà máy
                02 lần/1 ngày.
              </p>
            </div>

            <div className="flex flex-col gap-2 md:flex-row md:gap-8">
              <div className="flex flex-1 flex-col gap-2 md:gap-4">
                <Image
                  src={appImages.image8Blog17}
                  alt="Image 1"
                  className="w-full h-auto"
                />
                <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                  Hệ thống băng tải trứng
                </p>
              </div>
              <div className="flex flex-1 flex-col-reverse gap-1 md:flex-col md:gap-4">
                <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                  Bảng điều khiển điều chỉnh độ sáng thông minh tại chuồng gà đẻ
                </p>
                <Image
                  src={appImages.image7Blog17}
                  alt="Image 1"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 md:gap-4">
              <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
                Hệ thống xử lý phân
              </h3>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Với mỗi khu chăn nuôi gà hậu bị, đẻ đều có khu xử lí phân riêng.
                Cụ thể, máy compost xử lý phân gà khu hậu bị có thiết kế: Sức
                chứa 120m3/1 máy, phục vụ 4 nhà hậu bị.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Máy compost xử lý phân gà đẻ có sức chứa 145m3/1 máy. Mỗi máy
                phục vụ 01 nhà đẻ. Kết cấu thành vách máy bằng thép không gỉ, độ
                bền 25 năm.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Hệ thống quạt đảo nhằm giúp oxy và nhiệt được trộn đều giúp quá
                trình lên men phân gà được hoàn hảo.
              </p>
              <p className="text-sm leading-5 md:text-base md:leading-6">
                Hệ thống xử lý khí amoniac hoàn lưu nhiệt vào trong lòng máy
                (duy trì nhiệt giúp lên men phân được hoàn hảo).
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2 text-justify md:flex-row md:gap-8">
                <div className="flex flex-1 flex-col gap-2 md:gap-4">
                  <Image
                    src={appImages.image9Blog17}
                    alt="Image 1"
                    className=""
                  />
                  <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                    Hệ thống xử lý phân của khu gà đẻ
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-2 md:hidden md:gap-4">
                  <Image
                    src={appImages.image10Blog17}
                    alt="Image 1"
                    className=""
                  />
                  <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                    Khu chăn nuôi gà đẻ được lắp đặt điện mặt trời áp mái
                  </p>
                </div>

                <div className="md:flex-1">
                  <div className="flex flex-col gap-2 text-sm leading-5 md:gap-4 md:border-b-4 md:border-[#EB5E25] md:pb-10 md:text-base md:leading-6">
                    <p>
                      Quá trình lên men: Nhiệt độ bên trong lên tới 64-70 độ C,
                      sau 7-10 ngày lên men, kể từ khi nhập liệu, phân gà tươi
                      70% được vi sinh vật phân hủy hoàn toàn thành phân hữu cơ
                      hoai và không còn mùi hôi (độ ẩm 25-30%).
                    </p>
                    <p>
                      Trình tự hàng ngày mở cửa xả (bên dưới) để lấy phân hữu cơ
                      đã ủ ra trước, sau đó mới nhập liệu (phân gà tươi) vào cửa
                      máy (bên trên).
                    </p>
                    <p>
                      Phân hữu cơ đã ủ, được xe tải chuyển về nhà máy để sản
                      xuất các loại phân bón khác nhau (dạng bột, dạng viên với
                      nhiều công thức cho nhiều loại cây khác nhau).
                    </p>
                  </div>
                </div>
              </div>

              <div className="hidden flex-col gap-2 md:flex md:gap-4">
                <Image
                  src={appImages.image10Blog17}
                  alt="Image 1"
                  className=""
                />
                <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
                  Khu chăn nuôi gà đẻ được lắp đặt điện mặt trời áp mái
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <Image src={appImages.image11Blog17} alt="Image 1" className="" />
            <p className="text-center text-xs leading-4 md:text-sm md:leading-5">
              Một góc xanh tại khu chăn nuôi gà đẻ Mebi Farm
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content17
