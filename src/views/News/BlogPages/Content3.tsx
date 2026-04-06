'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

const Content3 = () => {
  return (
    <div className="mt-[64px] flex flex-col lg:mt-[100px]">
      <div className="relative flex aspect-[380/360] w-full items-end overflow-hidden md:aspect-[1440/1255]">
        <div className="absolute inset-0 z-0 hidden lg:block">
          <Image
            src={appImages.blog3Banner}
            alt="Làm ra thực phẩm sạch"
            fill
            priority
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 z-0 block lg:hidden">
          <Image
            src={appImages.blog3BannerMobi}
            alt="Làm ra thực phẩm sạch"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div
          className="relative z-10 w-full px-4 pb-2 text-center shadow-lg sx:pb-6 sm:pb-8 md:pb-10 lg:pb-16"
        >
          <p
            className="lg-text:[30px] mx-auto max-w-[1124px] text-[14px] font-extrabold
            leading-5 text-white xs:text-[18px] xs:leading-6 sm:text-[22px] sm:leading-7 md:text-[24px] md:leading-8 lg:text-[36px] lg:leading-[45px]"
          >
            Trong bối cảnh ngành chăn nuôi gia cầm Việt Nam đẩy mạnh chuyển đổi
            theo hướng hiện đại và bền vững, Mebi Farm đang nổi lên như một
            doanh nghiệp tiên phong với những bước đi đột phá.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-4 md:gap-6 md:pt-8">
        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Thời gian gần đây, doanh nghiệp đã mạnh dạn đầu tư khu chăn nuôi gà
            đẻ trứng công nghệ cao với tổng vốn hơn 1.000 tỷ đồng tại thôn Hiệp
            Hòa, xã Sơn Mỹ, tỉnh Lâm Đồng.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Song song với đầu tư hạ tầng, Mebi Farm cũng ra mắt dòng sản phẩm
            trứng gà ăn chay, tạo dấu ấn mới trên thị trường và thu hút sự quan
            tâm của người tiêu dùng.
          </p>
        </div>

        {/* content 1 done */}
        <div className="relative w-full overflow-hidden">
          <div className="absolute bottom-20 left-0 right-0 z-0">
            <Image src={appImages.blog3backgoud} alt="Background" priority />
          </div>

          <div className="relative z-10">
            {/* content 1.1 */}
            <div className="relative mb-4 md:mb-6 flex w-full flex-col items-center justify-center gap-3 overflow-hidden">
              <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686]">
                <span className="font-oleoScript text-2xl font-bold text-[#431407] md:text-3xl">
                  01
                </span>
              </div>
              <p className="font-phudu text-center text-[32px] font-bold leading-10 tracking-normal text-[#0D9488] md:w-[760px] md:text-4xl">
                Thị trường đón nhận trứng Pinky ra sao?
              </p>
            </div>

            {/* content 1.2 */}
            <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:mb-10 md:w-[640px] md:px-0">
              <p className="text-base font-normal leading-6 text-[#0A0A0A]">
                Ông Nguyễn Văn Ngà: Một trong những quyền chính đáng của con
                người là được ăn thực phẩm sạch và an toàn cho sức khỏe. Theo
                đó, ở góc độ nhà sản xuất, việc tạo ra thực phẩm an toàn cho
                khách hàng được Mebi Farm xem là bổn phận. Với dòng trứng gà ăn
                chay Pinky Egg, Mebi Farm muốn gửi thông điệp mạnh mẽ tới ngành
                chăn nuôi nói riêng và người tiêu dùng nói chung rằng: “Được ăn
                thực phẩm sạch là quyền của con người, làm ra thực phẩm sạch là
                bổn phận của nhà sản xuất”. Điều này góp phần định hình lại
                ngành chăn nuôi theo hướng sản xuất xanh, minh bạch, tử tế và
                phát triển bền vững.
              </p>
              <p className="text-base font-normal leading-6 text-[#0A0A0A]">
                Mặt khác, chúng ta cần phối hợp với các Hiệp hội ngành hàng và
                các đơn vị truyền thông để tuyên truyền giúp người tiêu dùng
                nâng cao nhận thức và hưởng ứng xu hướng tiêu dùng xanh, có
                trách nhiệm bằng cách lựa chọn các sản phẩm chăn nuôi tử tế và
                thân thiện môi trường. Khi mọi người cùng chung tay, thực hiện
                được những điều đó, chúng ta sẽ góp phần đưa ngành chăn nuôi trở
                thành ngành sản xuất xanh và phát triển bền vững.
              </p>
            </div>

            <div className="mx-auto flex w-full max-w-[940px] pb-4 pt-10">
              <div
                className="relative flex flex-row items-center md:rounded-[20px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(250, 248, 190, 0.5) 0%, #F9E459 100%)',
                  boxShadow: '7px 6px 3.4px 0px #00000040',
                }}
              >
                <div className="relative h-[120px] w-[35%] shrink-0 md:h-[290px] md:w-[300px]">
                  <div className="absolute bottom-0 left-0 h-[118%] w-full">
                    <Image
                      src={appImages.blog3Container1}
                      alt="Ông Nguyễn Văn Ngà"
                      fill
                      priority
                      className="object-contain object-bottom"
                      sizes="(max-width: 768px) 35vw, 300px"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center pr-4 md:pr-10 gap-2">
                  <h3 className="text-[12px] font-bold leading-tight text-[#0A0A0A] md:mb-2 md:text-[36px] md:leading-[48px]">
                    Ông Nguyễn Văn Ngà
                  </h3>
                  <p className="text-justify text-[9px] leading-[13px] text-[#0A0A0A] md:text-[20px] md:leading-7">
                    “Không ngừng đổi mới sáng tạo để nâng cao hiệu quả sản xuất
                    kinh doanh. Ứng dụng công nghệ số và tự động hóa vào hệ
                    thống vận hành, nhằm đưa doanh nghiệp trở nên hiệu suất hơn,
                    sử dụng tài nguyên tối ưu hơn, góp phần giảm phát thải vì
                    mục tiêu phát triển bền vững.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* content 2 */}
        <div className="elative flex w-full flex-col items-center justify-center gap-3 overflow-hidden">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686]">
            <span className="font-oleoScript text-2xl font-bold text-[#431407] md:text-3xl">
              02
            </span>
          </div>
          <p className="font-phudu text-center text-[32px] font-bold leading-10 tracking-normal text-[#0D9488] md:w-[760px] md:text-4xl px-1">
            PV: Thưa Ông, dòng trứng gia cầm này đã được cộng đồng đón nhận ra
            sao?
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Ông Nguyễn Văn Ngà: Mebi Farm đã đầu tư hệ thống sản xuất gần như
            khép kín, từ công đoạn chăn nuôi với hệ thống chuồng lạnh tự động
            điều tiết môi trường, thức ăn pha chế theo công thức riêng, nước
            uống siêu lọc, hệ thống thiết bị compost xử lý phân hữu cơ, hệ thống
            điện mặt trời áp mái và nhà máy xử lý đóng gói trứng tại khuông viên
            nông trại. Nhờ vậy, mỗi quả trứng Pinky được đưa đến tay người tiêu
            dùng không chỉ đạt phẩm chất tươi nhất mà còn đáp ứng được nhu cầu
            của phân khúc khách hàng theo xu hướng tiêu dùng xanh, sống khỏe và
            trách nhiệm bảo tồn môi trường.
          </p>
        </div>

        {/* ------------------ */}
        <div className="mx-auto mt-8 max-w-[1100px] px-2 md:px-0">
          <div className="relative z-0 w-full bg-[#FD9300] pb-1 pl-0 pr-1 pt-6">
            <div className="relative z-10 -mt-10 p-6 shadow-xl md:-mt-8 md:p-10">
              <div className="absolute -top-[23px] left-1/2 z-20 h-[47px] w-[64px] -translate-x-1/2">
                <Image
                  src={appImages.blog3paper} 
                  alt="Pin Icon"
                  width={64}
                  height={47}
                />
              </div>
              <div className="absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={appImages.blog3bgcontent}
                  alt="Background Frame"
                  fill
                  priority
                />
              </div>

              {/* Văn bản bên trong */}
              <div className="relative z-10 text-center">
                <p className="text-[16px] font-bold leading-6 text-[#0A0A0A] md:text-[30px] md:leading-[45px]">
                  “Song song đó, Mebi Farm áp dụng hệ thống quản lý ISO
                  9001:2015 và ISO 22000:2018 từ khu chăn nuôi đến nhà máy đóng
                  gói trứng. Nhờ vậy, doanh nghiệp vinh dự nằm trong Top 155
                  “Doanh nghiệp xanh năm 2025” do UBND TP. Hồ Chí Minh trao
                  tặng.”
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog3Container2}
              alt="VCCI đồng bằng sông Cửu Long"
              priority
              className="h-auto"
              width={1024}
              height={780}
            />
          </div>
        </div>

        {/* content 3 */}
        <div className="elative flex w-full flex-col items-center justify-center gap-3 overflow-hidden">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686]">
            <span className="font-oleoScript text-2xl font-bold text-[#431407] md:text-3xl">
              03
            </span>
          </div>
          <p className="font-phudu text-center text-[32px] font-bold leading-10 tracking-normal text-[#0D9488] md:w-[760px] md:text-4xl px-1">
            PV: Ông có thể chia sẻ các quy chuẩn kỹ thuật trong chăn nuôi, con
            giống, thức ăn và quy trình xử lý sau thu hoạch tạo nên sự khác biệt
            của trứng Pinky, hướng đến tiêu chuẩn “xanh”?
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Theo ông Nguyễn Văn Ngà, hành trình đưa trứng Pinky ra thị trường
            không hề dễ dàng khi Mebi Farm phải đối mặt với hàng loạt thách thức
            ngay từ những bước đi đầu tiên. Trước hết là việc triển khai mô hình
            chăn nuôi quy mô lớn, tự động hóa và khép kín tại cùng một địa điểm
            – một cách làm còn khá mới mẻ tại Việt Nam. Trong bối cảnh chưa có
            tiền lệ để tham chiếu, doanh nghiệp buộc phải vừa triển khai thực
            tế, vừa phối hợp chặt chẽ với các chuyên gia quốc tế nhằm xây dựng
            giải pháp phù hợp.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Bên cạnh đó, bài toán tài chính cũng là thách thức lớn khi dự án
            chăn nuôi công nghệ cao đòi hỏi vốn đầu tư rất lớn, trong khi giá
            trị mỗi quả trứng không cao. Để giải quyết vấn đề này, Mebi Farm đã
            phối hợp cùng các chuyên gia về công nghệ, chăn nuôi và tài chính
            nhằm tối ưu quy trình sản xuất và kiểm soát chi phí.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Bên cạnh đó, bài toán tài chính cũng là thách thức lớn khi dự án
            chăn nuôi công nghệ cao đòi hỏi vốn đầu tư rất lớn, trong khi giá
            trị mỗi quả trứng không cao. Để giải quyết vấn đề này, Mebi Farm đã
            phối hợp cùng các chuyên gia về công nghệ, chăn nuôi và tài chính
            nhằm tối ưu quy trình sản xuất và kiểm soát chi phí.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Một thách thức khác là xây dựng niềm tin với người tiêu dùng trong
            bối cảnh thị trường thực phẩm còn nhiều sản phẩm kém chất lượng. Vì
            vậy, doanh nghiệp đầu tư mạnh vào hệ thống truy xuất nguồn gốc và áp
            dụng các tiêu chuẩn quản lý như ISO 9001:2015 và ISO 22000:2018. Nhờ
            đó, Mebi Farm đã được vinh danh trong Top 155 doanh nghiệp tiêu biểu
            nhận danh hiệu “Doanh nghiệp xanh năm 2025” do UBND TP.HCM trao
            tặng.
          </p>
        </div>

        {/* image 3 */}
        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden rounded-[5px]">
            <Image
              src={appImages.newsBannerC33}
              alt="VCCI đồng bằng sông Cửu Long"
              priority
              className="h-auto"
              width={715}
              height={555}
            />
          </div>
        </div>

        {/* ====================== */}

        <div className="mx-auto flex w-full ">
          <div
            className="relative w-full justify-center items-end lg:flex lg:flex-row lg:rounded-t-[80px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(255, 251, 251, 0.88) 0%, #F2E284 100%)',
              overflow: 'visible',
            }}
          >
            <div className="relative z-10 flex flex-col justify-center p-4 pb-28 lg:flex-1 lg:py-10 lg:pl-24 lg:pr-0 max-w-[780px]">
              {/* 1: Xu hướng */}
              <div className="mb-4">
                <h3 className="text-center text-[30px] font-bold leading-9 text-[#0A0A0A] mb-4">
                  <span className="text-[#DC2626]">Xu hướng</span> thị trường
                  trứng Việt Nam
                </h3>
                <p className="mt-1 text-justify text-[16px] leading-6 text-[#0A0A0A] lg:mt-2">
                  Theo ông Nguyễn Văn Ngà, thị trường trứng Việt Nam thời gian
                  qua có nhiều biến động, tuy nhiên xu hướng tiêu dùng xanh và
                  thực phẩm an toàn đang ngày càng rõ rệt. Người tiêu dùng, đặc
                  biệt là thế hệ trẻ, ngày càng quan tâm đến nguồn gốc sản phẩm
                  và tính minh bạch trong sản xuất.
                </p>
                <p className="mt-1 text-justify text-[16px] leading-6 text-[#0A0A0A] lg:mt-2">
                  Trong bối cảnh đó, các doanh nghiệp cần xây dựng thương hiệu
                  uy tín, đảm bảo chất lượng và minh bạch thông tin để tạo niềm
                  tin với người tiêu dùng.
                </p>
              </div>

              <div className="mb-4 lg:mb-0">
                <h3 className="text-center text-[30px] font-extrabold leading-9 text-[#0A0A0A] mb-4">
                  <span className="text-[#DC2626]">Định hướng</span> phát triển
                  của Mebi Farm
                </h3>
                <p className="mt-1 text-justify text-[16px] leading-6 text-[#0A0A0A] lg:mt-2">
                  Trong thời gian tới, Mebi Farm sẽ tiếp tục cải tiến quy trình
                  công nghệ nhằm nâng cao hiệu quả sản xuất. Đồng thời, doanh
                  nghiệp cũng nghiên cứu phát triển các dòng trứng giá trị gia
                  tăng, hướng tới những phân khúc khách hàng cao cấp.
                </p>
              </div>

              <p className="w-fullitalic relative z-20 mt-4 text-[16px] leading-6 text-[#0A0A0A] lg:text-right">
                Trân trọng cảm ơn Ông.
              </p>
            </div>

            <div
              className="absolute bottom-0 right-0 z-0 h-[150px] w-[40%] flex-none overflow-visible
             lg:relative lg:h-[290px] lg:w-[560px] lg:shrink-0"
            >
              <div className="absolute bottom-0 left-0 h-[100%] w-full lg:h-[200%]">
                <Image
                  src={appImages.blog3Container3}
                  alt="Phạm Thị Huân - Mebi Farm"
                  fill
                  priority
                  className="object-contain object-bottom"
                  sizes="(max-width: 768px) 40vw, 559px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Content3
