'use client'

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
      <div className="flex flex-col gap-6 pb-4">
        <h1 className="text-[40px] font-black uppercase leading-[55px] text-[#0A0A0A]">
          Cận cảnh khu chăn nuôi hơn 1 triệu gà đẻ của Mebi Farm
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
      </div>

      <Separator className="mx-[-16px] h-[1px] w-[calc(100%+32px)]" />

      <div className="mt-4 flex flex-col gap-6 pb-4 shadow-sm">
        <div className="w-full border-l-4  border-[#EB5E25] pl-6">
          <p className="text-[20px] font-bold leading-7 text-[#737373]">
            Khu chăn nuôi gà đẻ trứng Mebi Farm của Công ty Cổ phần Mebi Farm có
            tổng diện tích hơn 70 hecta, với diện tích xây dựng khoảng 45 hecta,
            còn lại là đất trồng cây xanh làm vùng đệm an toàn sinh học.
          </p>
        </div>

        <div className="flex gap-8 text-lg leading-7">
          <div className="flex flex-1 flex-col gap-8">
            <div className="border-b-4 border-[#EB5E25] pb-10">
              <p>
                Quy mô thiết kế của khu chăn nuôi là 1.200.000 gà đẻ và 400.000
                gà hậu bị, được chia làm 2 giai đoạn; giai đoạn 1: 600.000 gà
                đẻ, 200.000 gà hậu bị; giai đoạn 2 với 600.000 gà đẻ, 200.000 gà
                hậu bị. Khu chăn nuôi có khả năng sản xuất hơn 375 triệu
                trứng/năm. Tổng mức đầu tư dự án trong 2 giai đoạn là hơn 1.000
                tỷ đồng.
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="uppercase text-[#737373] leading-8 font-bold">
                Khu chăn nuôi gà đẻ trứng Mebi Farm được đầu tư đồng bộ, hiện
                đại
              </h3>
              <Image src={appImages.image1Blog17} alt="Image 1" className='h-[553px]'/>
            </div>
          </div>

          <div className="flex-1 gap-8">
            <Image src={appImages.image2Blog17} alt="Image 1" className='h-[815px]'/>
            <h3 className="uppercase text-[#737373] leading-8 font-bold">
              Bên ngoài khu chăn nuôi gà hậu bị của Mebi Farm
            </h3>
          </div>
        </div>

        <p className="text-lg leading-7">
          Quy hoạch tổng thể của khu chăn nuôi gà đẻ Mebi Farm gồm các khu chức
          năng như sau: Khu văn phòng và nhà ở nhân viên; khu chăn nuôi gà hậu
          bị; khu chăn nuôi gà đẻ; nhà máy thức ăn; nhà máy đóng gói trứng; khu
          sản xuất phân bón hữu cơ; dự án điện mặt trời, panell sẽ được lắp đặt
          trên mái tất cả các nhà xưởng. Tất cả đều được thiết kế đường đi một
          chiều đảm bảo an toàn sinh học.
        </p>

        <div className="px-9 py-4 border-l-2 border-[#EB5E25]">
          <p className="text-2xl font-bold leading-9 ">
            An toàn sinh học tại khu chăn nuôi được đảm bảo chặt chẽ: Vệ sinh
            phun khử trùng và cách ly nhà sẵn sàng trước khi vào gà ít nhất 28
            ngày; thực hành cùng vào cùng ra; vệ sinh khử trùng lối đi, trong
            nhà, vật tư trước khi nhập vào khu nuôi. Y phục, giày dép bên ngoài
            được thay ra và để lại bên ngoài nhà tắm khử trùng. Sau khi tắm khử
            trùng phải  mặc y phục và giày dép trong khu nuôi theo quy định.
            Nhân viên của nhà máy tuyệt đối không được tự ý qua lại nhà nọ và
            nhà kia.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-2xl font-bold uppercase leading-8">
              khu chăn nuôi gà hậu bị
            </h3>
            <p className="text-lg leading-7">
              Cụ thể, với khu chăn nuôi gà hậu bị sẽ nuôi gà con từ 1 ngày tuổi
              đến khi đạt 17 tuần tuổi sẽ chuyển sang nuôi gà đẻ. Gà được ăn 04
              loại khẩu phần dinh dưỡng khác nhau. Nước uống và nước làm mát
              được lọc hoàn khoáng UF; thực hiện trung bình 25 chủng vắc xin.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Image src={appImages.image4Blog17} alt="Image 1" className='h-[500px]' />
            <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
              Khu lọc hoàn khoáng bên trong trại gà hậu bị
            </p>
          </div>

          <div className="flex gap-7">
            <div className="max-w-[262px]">
              <div className="flex flex-col gap-[20px]">
                <h3 className="text-2xl font-bold leading-8 text-justify">
                  Khu chăn nuôi gà hậu bị áp dụng công nghệ mới với:
                </h3>
                <div className="flex flex-col gap-6 border-b-4 border-[#EB5E25] pb-10 text-lg leading-7">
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

            <div className="flex-1 h-[888px] flex flex-col gap-1 items-center justify-center">
              <Image src={appImages.image5Blog17} alt="Image 1" className='h-[750px]' />
              <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                Hệ thống chuồng trại hiện đại, tự động
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold uppercase leading-8">
              Khu chăn nuôi gà đẻ
            </h3>
            <p className="text-lg leading-7">
              Thiết kế mối nhà gà đẻ có diện tích 19.54m *112m, 02 phòng mỗi
              phòng có 06 dãy Í06 tầng. Khu nhà thiết kế đủ sức tải để lắp đặt
              hệ thống pannel cho dự án điện mặt trời. Công suất mỗi nhà nuôi là
              100.000 con. Sử dụng hệ thống làm mát và thông gió bằng hệ thống
              cooling pad đầu nhà và quạt hút, nhiệt độ tù 26-28 độ C. Vỏ silo
              thức ăn được mạ hợp kim chống nắng nóng. Hệ thống cấp thức ăn và
              nước uống bán tự động. Hệ thống băng tải cào phân bán tự động.
            </p>
          </div>

          <div className="flex gap-7">
            <div className="flex max-w-[600px] h-[888px] flex-col justify-center items-center gap-1">
              <Image src={appImages.image6Blog17} alt="Image 1" className='h-[751px]' />
              <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                Bà Lâm Thúy Ái ( mặc áo dài) giới thiệu cho khách tham quan về
                hệ thống máy móc bên trong trang trại
              </p>
            </div>

            <div className="flex flex-1 flex-col gap-5">
              <h3 className="text-justify text-2xl font-bold leading-8">
                Khu chăn nuôi gà đẻ áp dụng công nghệ mới với:
              </h3>
              <p className="border-b-4 border-[#EB5E25] pb-10 text-lg leading-7">
                Hệ thống quạt phẩy trong từng dãy lồng giúp tăng cường thông
                gió; hệ thống phòng rủi ro 2 cấp: khi cúp điện đột ngột, trong
                vòng 60 giây hệ thống cửa sổ sẽ tự động bật mở (giúp gà không bị
                ngạt do thiếu oxy) và tự động khi có điện trở lại. <br /> Hệ
                thống cảm biến đo đếm, ghi nhận và báo cáo tình trạng lượng thức
                ăn và lượng  nước uống mà gà tiêu thụ hàng ngày. Hệ thống cảm
                biến đo đếm, ghi nhận và báo cáo các chỉ số môi trường như tốc
                độ gió, nhiệt độ, ẩm độ và tự động hiệu chỉnh bằng hệ thống quạt
                thông gió và coolingpad.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-2xl font-bold uppercase leading-8">
                Hệ thống băng tải trứng
              </h3>
              <p className="text-lg leading-7">
                Tích hợp hệ thống cảm biến đo đếm, ghi nhận và báo cáo sản lượng
                trứng từng dãy chuồng. Hệ thống băng tải chuyền trứng về nhà máy
                02 lần/1 ngày.
              </p>
            </div>

            <div className="flex gap-8">
              <div className="flex flex-1 flex-col gap-4">
                <Image
                  src={appImages.image8Blog17}
                  alt="Image 1"
                  className='h-[400px]'
                />
                <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                  Hệ thống băng tải trứng
                </p>
              </div>
              <div className="flex flex-1 flex-col gap-4">
                <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                  Bảng điều khiển điều chỉnh độ sáng thông minh tại chuồng gà đẻ
                </p>
                <Image
                  src={appImages.image7Blog17}
                  alt="Image 1"
                  className='h-[400px]'
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <h3 className="text-2xl font-bold uppercase leading-8">
                  Hệ thống xử lý phân
                </h3>
                <p className="text-lg leading-7">
                  Với mỗi khu chăn nuôi gà hậu bị, đẻ đều có khu xử lí phân
                  riêng. Cụ thể, máy compost xử lý phân gà khu hậu bị có thiết
                  kế: Sức chứa 120m3/1 máy, phục vụ 4 nhà hậu bị. <br /> Máy
                  compost xử lý phân gà đẻ có sức chứa 145m3/1 máy. Mỗi máy phục
                  vụ 01 nhà đẻ. Kết cấu thành vách máy bằng thép không gỉ, độ
                  bền 25 năm. <br />
                  Hệ thống quạt đảo nhằm giúp oxy và nhiệt được trộn đều giúp
                  quá trình lên men phân gà được hoàn hảo.
                </p>
              </div>

              <div className="flex gap-7">
                <div className="flex max-w-[600px] flex-col gap-1">
                  <Image
                    src={appImages.image9Blog17}
                    alt="Image 1"
                    className='h-[852px]'
                  />
                  <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                    Hệ thống băng tải trứng
                  </p>
                </div>

                <div className="flex-1">
                  <p className="border-b-4 border-[#EB5E25] pb-10 text-lg leading-7">
                    Hệ thống xử lý khí amoniac hoàn lưu nhiệt vào trong lòng máy
                    (duy trì nhiệt giúp lên men phân được hoàn hảo). Quá trình
                    lên men: Nhiệt độ bên trong lên tới 64-70 độ C, sau 7-10
                    ngày lên men, kể từ khi nhập liệu, phân gà tươi 70% được vi
                    sinh vật phân hủy hoàn toàn thành phân hữu cơ hoai và không
                    còn mùi hôi (độ ẩm 25-30%).
                  </p>
                </div>
              </div>

              <div className="flex gap-7">
                <div className="flex max-w-[262px] flex-col gap-1">
                  <p className="border-b-4 border-[#EB5E25] pb-10 text-lg leading-7">
                    Hệ thống xử lý khí amoniac hoàn lưu nhiệt vào trong lòng máy
                    (duy trì nhiệt giúp lên men phân được hoàn hảo). Quá trình
                    lên men: Nhiệt độ bên trong lên tới 64-70 độ C, sau 7-10
                    ngày lên men, kể từ khi nhập liệu, phân gà tươi 70% được vi
                    sinh vật phân hủy hoàn toàn thành phân hữu cơ hoai và không
                    còn mùi hôi (độ ẩm 25-30%).
                  </p>
                </div>

                <div className="flex-1">
                  <Image
                    src={appImages.image10Blog17}
                    alt="Image 1"
                    className='h-[852px]'
                  />
                  <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                    Khu chăn nuôi gà đẻ được lắp đặt điện mặt trời áp mái
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Image
                  src={appImages.image11Blog17}
                  alt="Image 1"
                  className='h-[500px]'
                />
                <p className="text-center text-lg uppercase leading-8 text-[#737373] font-bold">
                  Một góc xanh tại khu chăn nuôi gà đẻ Mebi Farm
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content17
