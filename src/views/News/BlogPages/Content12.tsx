"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content12 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog12.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] uppercase leading-7 md:text-[36px] md:font-extrabold md:leading-10">
            TRỨNG PINKY – MINH BẠCH TỪ NÔNG TRẠI ĐẾN BÀN ĂN
          </h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                className='md:w-6 md:h-6 w-4 h-4'
              />
              <span className="md:text-sm text-xs md:leading-5 leading-4 text-[#737373]">
                Tháng 8 27, 2025
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                className='md:w-6 md:h-6 w-4 h-4'
              />
              <span className="md:text-sm text-xs md:leading-5 leading-4 text-[#737373]">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 md:p-8 md:gap-6">
          <div className="flex flex-col gap-4 md:gap-6">
            <div className="w-full border-l-2 border-[#EB5E25] px-3 md:border-l-4 md:pl-6">
              <p className="md:text-[14px] text-xs italic md:leading-7 leading-4 text-[#737373]">
                Trong bối cảnh thị trường thực phẩm đang đối mặt với nhiều vấn
                đề về an toàn và nguồn gốc, trứng Pinky của Mebi Farm ra đời với
                sứ mệnh mang đến cho người tiêu dùng sự yên tâm tuyệt đối. Điểm
                khác biệt lớn nhất của Pinky nằm ở sự minh bạch – mỗi quả trứng
                không chỉ chứa dinh dưỡng thuần khiết mà còn là minh chứng rõ
                ràng cho quy trình sản xuất chuẩn mực, có thể truy xuất đến từng
                lô gà đẻ.
              </p>
            </div>
          </div>

          <div className="">
            <Image
              src={appImages.image1Blog12}
              alt="Công ty cùng Ban điều hành"
              className="object-cover"
            />
          </div>

          <div className="rounded-[8px] bg-[#FFF8F5] p-4 md:px-4 md:py-6">
            <div className="mx-auto">
              <h2 className="mb-6 text-center text-2xl font-bold leading-8 text-[#EB5E25] md:mb-10 md:text-4xl md:leading-10">
                Hệ thống chăn nuôi chuẩn mực tại Mebi Farm
              </h2>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
                {/* card 1 */}
                <div className="flex flex-col gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6">
                      <Image
                        src={appImages.iconWheat}
                        alt="Công ty cùng Ban điều hành"
                        width={24}
                        height={24}
                      />
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-[#EB5E25]">
                      Thức ăn nguồn gốc thực vật
                    </h3>
                  </div>
                  <p className="md:text-base text-sm md:leading-6 leading-5">
                    Tại Mebi Farm, đàn gà được nuôi trong hệ thống chuồng trại
                    công nghệ cao theo tiêu chuẩn Nhật Bản, nhiệt độ và môi
                    trường được kiểm soát nghiêm ngặt.
                  </p>
                </div>

                {/* card 2 */}
                <div className="flex flex-col gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6">
                      <Image
                        src={appImages.iconWarehouse}
                        alt="Công ty cùng Ban điều hành"
                        width={24}
                        height={24}
                      />
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-[#EB5E25]">
                      Chuồng trại công nghệ cao
                    </h3>
                  </div>
                  <p className="md:text-base text-sm md:leading-6 leading-5">
                    Thức ăn 100% nguồn gốc thực vật, không kháng sinh, không
                    chất cấm.
                  </p>
                </div>

                {/* card 3 */}
                <div className="flex flex-col gap-3 rounded-[8px] border border-dashed border-[#EB5E25] bg-white p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6">
                      <Image
                        src={appImages.iconQrcode}
                        alt="Công ty cùng Ban điều hành"
                        width={24}
                        height={24}
                      />
                    </div>
                    <h3 className="text-sm font-bold leading-5 text-[#EB5E25]">
                      Quy trình giám sát chặt chẽ
                    </h3>
                  </div>
                  <p className="md:text-base text-sm md:leading-6 leading-5">
                    Toàn bộ quy trình từ chọn giống, chăm sóc, thu hoạch đến
                    đóng gói đều được giám sát và lưu hồ sơ chi tiết, cho phép
                    người mua tra cứu thông tin sản phẩm qua mã QR in trên bao
                    bì.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:mx-auto py-4">
            <div className="flex flex-col justify-center md:items-start items-center gap-4 md:flex-row">
              <div className="flex md:max-w-[266px] items-start gap-3">
                <div className="shrink-0 pt-1">
                  <Image
                    src={appImages.iconIgf}
                    alt="Icon Quote"
                    className='md:w-6 md:h-6 w-4 h-4'
                  />
                </div>

                <p className="md:text-sm text-xs font-bold italic md:leading-5 leading-4">
                  Minh bạch không chỉ nằm ở khâu sản xuất, mà còn ở cam kết công
                  khai dữ liệu: Mebi Farm thường xuyên công bố kết quả kiểm
                  nghiệm chất lượng, thành phần dinh dưỡng và tình trạng đàn gà
                  trên các kênh truyền thông chính thức. Điều này giúp người
                  tiêu dùng biết rõ họ đang ăn gì, sản phẩm được tạo ra như thế
                  nào và ai là người chịu trách nhiệm.
                </p>
              </div>

              <div className="relative w-full max-w-[290px] shrink-0 overflow-hidden rounded-[5px]">
                <Image
                  src={appImages.blog12Container}
                  alt="Kết quả kiểm nghiệm"
                  width={290}
                  height={290}
                  className="h-[290px] w-full object-cover"
                />
              </div>
            </div>
          </div>

            <p className="md:text-[16px] text-xs font-normal md:leading-6 leading-4 text-[#333333CC]">
              Nhờ sự minh bạch này, trứng Pinky không chỉ là thực phẩm, mà còn
              là biểu tượng cho lối sống sạch, trách nhiệm và tôn trọng sức khỏe
              cộng đồng. Mỗi quả trứng là một câu chuyện rõ ràng từ trang trại
              đến bàn ăn – để khi thưởng thức, bạn có thể tin tưởng tuyệt đối
              rằng giá trị dinh dưỡng và an toàn đã được bảo chứng.
            </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content12
