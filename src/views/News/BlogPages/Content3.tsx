'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content3 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannr11.src}
      bannerTitle=""
      bannerTime=''
      bannerRole=''
    >
      <div>
        <div className="flex flex-col gap-4 p-4 md:p-8">
          <div className="flex flex-col gap-6">
            <h1 className="font-black uppercase text-[#0A0A0A] text-[20px] leading-[28px] md:text-[36px] md:leading-[40px]">
              LÀM RA THỰC PHẨM SẠCH LÀ BỔN PHẬN NHÀ SẢN XUẤT
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Image
                  src={appImages.iconCalendarDays}
                  alt="time"
                  width={24}
                  height={24}
                />
                <span className="text-sm text-[#737373]">Tháng 8 27, 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Image
                  src={appImages.iconUser}
                  alt="role"
                  width={24}
                  height={24}
                />
                <span className="text-sm text-[#737373]">Admin</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#EB5E25]"></div>

        <div className="p-4 md:p-8">
          <div className="flex w-full flex-col ">
            <div className="w-full border-l-4 border-[#EB5E25] !px-2 !pl-4 md:max-h-[196px] md:!pl-6 mb-4 md:mb-8">
              <p className="text-[20px] font-bold leading-[28px] text-[#737373]">
                [Nguồn: Báo Chăn Nuôi Việt Nam] – Trong bối cảnh ngành chăn nuôi
                gia cầm Việt Nam chuyển dịch theo hướng hiện đại và bền vững,
                Mebi Farm đang nổi lên với những bước đi đột phá, khi đầu tư khu
                chăn nuôi gà đẻ trứng công nghệ cao hơn <span className="font-black">{" "}1.000 tỷ đồng{" "}</span> tại thôn
                Hiệp Hòa, xã Sơn Mỹ, tỉnh Lâm Đồng, được quy hoạch đồng bộ, ứng
                dụng năng lượng tái tạo và đáp ứng các tiêu chuẩn xanh, ESG (Môi
                trường – Xã hội – Quản trị); đồng thời doanh nghiệp cũng ra mắt
                dòng trứng gà ăn chay, tạo dấu ấn mới trên thị trường và thu hút
                sự quan tâm của người tiêu dùng.
              </p>
            </div>

            <p className="text-[16px] leading-[24px] text-[#0A0A0A]">
              Song song đó, <span className="font-bold">Mebi Farm</span> ra mắt
              dòng trứng gà ăn chay Pinky Egg, thu hút sự quan tâm của thị
              trường.
            </p>

            <div className="flex w-full h-[508px] flex-col gap-[12px] md:flex-row my-4 md:my-8">
              <div className="flex flex-1 flex-col gap-[12px]">
                <h3 className="text-[18px] leading-[28px] font-bold text-[#0A0A0A] ">
                  Thị trường đón nhận trứng Pinky ra sao?
                </h3>
                <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A] ">
                  <span className="font-bold">Ông Nguyễn Văn Ngà:{" "}</span> Một trong những quyền chính đáng của con
                  người là được ăn thực phẩm sạch và an toàn cho sức khỏe. Theo
                  đó, ở góc độ nhà sản xuất, việc tạo ra thực phẩm an toàn cho
                  khách hàng được Mebi Farm xem là bổn phận. Với dòng trứng gà
                  ăn chay Pinky Egg, Mebi Farm muốn gửi thông điệp mạnh mẽ tới
                  ngành chăn nuôi nói riêng và người tiêu dùng nói chung rằng:{" "}<span className="font-bold">
                  &quot;Được ăn thực phẩm sạch là quyền của con người, làm ra
                  thực phẩm sạch là bổn phận của nhà sản xuất&quot;.{" "}</span> Điều này
                  góp phần định hình lại ngành chăn nuôi theo hướng sản xuất
                  xanh, minh bạch, tử tế và phát triển bền vững.
                </p>
                <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A] ">
                  Mặt khác, chúng ta cần phối hợp với các Hiệp hội ngành hàng và
                  các đơn vị truyền thông để tuyên truyền giúp người tiêu dùng
                  nâng cao nhận thức và hưởng ứng xu hướng tiêu dùng xanh, có
                  trách nhiệm bằng cách lựa chọn các sản phẩm chăn nuôi tử tế và
                  thân thiện môi trường. Khi mọi người cùng chung tay, thực hiện
                  được những điều đó, chúng ta sẽ góp phần đưa ngành chăn nuôi
                  trở thành ngành sản xuất xanh và phát triển bền vững.
                </p>
              </div>

              <div className="relative w-full shrink-0 overflow-hidden  md:w-[427px] md:pt-5">
                <Image
                  src={appImages.mrThanhNga}
                  alt="Ông Nguyễn Văn Ngà"
                  width={427}
                  height={461}
                  className="rounded-[8px] object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-[12px] ">
            <h3 className="text-[16px] font-bold text-[#0A0A0A] md:text-[18px]">
              PV: Thưa Ông, dòng trứng gia cầm này đã được cộng đồng đón nhận ra
              sao?
            </h3>
            <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Ông Nguyễn Văn Ngà: Mebi Farm đã đầu tư hệ thống sản xuất gần như
              khép kín, từ công đoạn chăn nuôi với hệ thống chuồng lạnh tự động
              điều tiết môi trường, thức ăn pha chế theo công thức riêng, nước
              uống siêu lọc, hệ thống thiết bị compost xử lý phân hữu cơ, hệ
              thống điện mặt trời áp mái và nhà máy xử lý đóng gói trứng tại
              khuôn viên nông trại. Nhờ vậy, mỗi quả trứng Pinky được đưa đến
              tay người tiêu dùng không chỉ đạt phẩm chất tươi nhất mà còn đáp
              ứng được nhu cầu của phân khúc khách hàng theo xu hướng tiêu dùng
              xanh, sống khỏe và trách nhiệm bảo tồn môi trường.
            </p>
          </div>

          <div
            className="flex w-full flex-col items-center gap-[12px] my-4 md:my-8"
            style={{
              borderTop: '2px solid #EB5E25',
              borderBottom: '2px solid #EB5E25',
            }}
          >
            <p className="px-4 py-6 text-center text-[24px] font-bold italic leading-[24px] text-[#EB5E25] md:px-[36px] md:py-[40px] md:leading-[28px]">
              &ldquo;Song song đó, Mebi Farm áp dụng hệ thống quản lý ISO
              9001:2015 và ISO 22000:2018 từ khu chăn nuôi đến nhà máy đóng gói
              trứng. Nhờ vậy, doanh nghiệp vinh dự nằm trong Top 155
              &ldquo;Doanh nghiệp xanh năm 2025&rdquo; do UBND TP. Hồ Chí Minh
              trao tặng.&rdquo;
            </p>
          </div>

          <div className="flex w-full flex-col gap-[12px]">
            <div className="w-full overflow-hidden rounded-[8px] md:w-[850px]">
              <Image
                src={appImages.newsBannerC32}
                alt="Sản phẩm thực phẩm sạch"
                width={850}
                height={506}
                className="rounded-[8px] object-cover"
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 mt-4 md:mt-8">
            <h3 className="text-[16px] font-bold text-[#0A0A0A] md:text-[18px]">
              PV: Ông có thể chia sẻ những quy chuẩn kỹ thuật đặc thù trong các
              khâu chuồng trại, con giống, thức ăn, chăm sóc và xử lý sau thu
              hoạch đã được áp dụng nhằm tạo nên sự khác biệt của trứng Pinky so
              với các dòng trứng khác trên thị trường hiện nay? Rộng tìm lối
              &ldquo;xanh&rdquo;
            </h3>
            <p className="text-[14px] leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Theo ông Nguyễn Văn Ngà, trong quá trình đưa trứng Pinky ra thị
              trường, Mebi Farm phải đối mặt với nhiều thách thức. Trước hết là
              việc triển khai mô hình chăn nuôi quy mô lớn, tự động hóa và khép
              kín tại cùng một địa điểm – điều còn khá mới tại Việt Nam. Do chưa
              có mô hình tương tự để tham khảo, doanh nghiệp phải vừa triển khai
              vừa phối hợp với các chuyên gia quốc tế để xây dựng giải pháp phù
              hợp.
            </p>
            <p className="text-[14px] leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Bên cạnh đó, bài toán tài chính cũng là thách thức lớn khi dự án
              chăn nuôi công nghệ cao đòi hỏi vốn đầu tư rất lớn, trong khi giá
              trị mỗi quả trứng không cao. Để giải quyết vấn đề này, Mebi Farm
              đã phối hợp cùng các chuyên gia về công nghệ, chăn nuôi và tài
              chính nhằm tối ưu quy trình sản xuất và kiểm soát chi phí.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 my-4">
            <div className="w-full  overflow-hidden rounded-[8px]">
              <Image
                src={appImages.bannr14}
                alt="Mebi Farm - Doanh nghiệp xanh"
                width={850}
                height={551}
                className="rounded-[8px] object-cover md:!max-w-[850px]"
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-3 mb-4 md:mb-8">
            <p className="text-[14px] leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
              Một thách thức khác là xây dựng niềm tin với người tiêu dùng trong
              bối cảnh thị trường thực phẩm còn nhiều sản phẩm kém chất lượng.
              Vì vậy, doanh nghiệp đầu tư mạnh vào hệ thống truy xuất nguồn gốc
              và áp dụng các tiêu chuẩn quản lý như ISO 9001:2015 và ISO
              22000:2018. Nhờ đó, Mebi Farm đã được vinh danh trong Top 155
              doanh nghiệp tiêu biểu nhận danh hiệu &ldquo;Doanh nghiệp xanh năm
              2025&rdquo; do UBND TP.HCM trao tặng.
            </p>
          </div>

          <div className="flex w-full flex-col gap-[12px] ">
            <h3 className="text-[18px] font-bold text-[#0A0A0A]">
              Định hướng phát triển của Mebi Farm
            </h3>
            <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
              Trong thời gian tới, Mebi Farm 
              sẽ tiếp tục cải tiến quy trình công nghệ nhằm nâng cao hiệu quả
              sản xuất. Đồng thời, doanh nghiệp cũng nghiên cứu phát triển các
              dòng trứng giá trị gia tăng, hướng tới những phân khúc khách hàng
              cao cấp.
            </p>
            <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A] ">
              Về thị trường, sản phẩm trứng của Mebi Farm hiện đã đạt các tiêu
              chuẩn ISO 9001:2015 và ISO 22000:2018, tạo nền tảng để doanh
              nghiệp sẵn sàng tiếp cận các thị trường xuất khẩu trong tương lai.
            </p>
          </div>

          <div className="flex w-full flex-col gap-[12px] my-4 md:my-8">
            <div className="w-full overflow-hidden rounded-[8px]">
              <Image
                src={appImages.newsBannerC34}
                alt="Pinky Egg - Cam kết với cộng đồng"
                width={850}
                height={588}
                className="rounded-[8px] object-cover md:max-w-[850px]"
              />
            </div>
          </div>

          <div className="flex w-full flex-col gap-[12px] mb-4">
            <h3 className="text-[18px] font-bold text-[#0A0A0A]">
              Xu hướng thị trường trứng Việt Nam
            </h3>
            <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A]">
              Theo ông Nguyễn Văn Ngà, thị trường trứng Việt Nam thời gian qua
              có nhiều biến động, tuy nhiên xu hướng tiêu dùng xanh và thực phẩm
              an toàn đang ngày càng rõ rệt. Người tiêu dùng, đặc biệt là thế hệ
              trẻ, ngày càng quan tâm đến nguồn gốc sản phẩm và tính minh bạch
              trong sản xuất.
            </p>
            <p className="text-[16px] font-normal leading-[24px] text-[#0A0A0A] ">
              Trong bối cảnh đó, các doanh nghiệp cần xây dựng thương hiệu uy
              tín, đảm bảo chất lượng và minh bạch thông tin để tạo niềm tin với
              người tiêu dùng.
            </p>
          </div>

          <div className="flex w-full flex-col">
            <div className="w-full overflow-hidden rounded-[8px]">
              <Image
                src={appImages.newsBannerC35}
                alt="Mebi Farm tại sự kiện"
                width={850}
                height={485}
                className="rounded-[8px] object-cover md:max-w-[850px]"
              />
            </div>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content3
