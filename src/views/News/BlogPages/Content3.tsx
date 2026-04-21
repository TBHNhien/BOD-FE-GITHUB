"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView';
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

const Content3 = () => {
  const { isAppWebView } = useAppWebView();
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const currentQuery = searchParams.toString();

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1');
    const listUrl = `/${locale}/media-news${currentQuery ? `?${currentQuery}` : ''}`;
    router.push(listUrl);
  };

  return (
    <div className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}>
      <div className="relative hidden aspect-[16/9] w-full overflow-hidden lg:block">
        <Image
          src={appImages.blog3Banner}
          alt={'Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 1'}
          fill
          priority
        />
      </div>
      <div className="relative block aspect-[375/250] w-full overflow-hidden lg:hidden">
        <Button
          onClick={handleBackToList}
          className='md:hidden absolute top-4 p-[10px] left-4 flex items-center justify-center z-20 rounded-full border border-[#E5E5E5] bg-white/50 hover:bg-white'
        >
          <Image 
            src={appImages.iconBack}
            alt='icon-back'
            width={20}
            height={20}
            // className="object-cover"         
          />
        </Button>
        <Image
          src={appImages.blog3BannerMobi}
          alt={'Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 2'}
          fill
          priority
        />
      </div>

      <div className="flex flex-col gap-4 lg:gap-6">
        <div className="mx-auto flex w-full flex-col gap-2 px-4 text-justify lg:w-[640px] lg:gap-4 lg:px-0 py-4">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            Thời gian gần đây, doanh nghiệp đã mạnh dạn đầu tư khu chăn nuôi gà
            đẻ trứng công nghệ cao với tổng vốn hơn 1.000 tỷ đồng tại thôn Hiệp
            Hòa, xã Sơn Mỹ, tỉnh Lâm Đồng.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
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
            <div className="relative mb-4 flex w-full flex-col items-center justify-center md:gap-4 gap-2 overflow-hidden lg:mb-6">
              <div className="flex h-[53px] w-[53px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686] shadow-inner">
                <span className="block translate-y-[1px] transform font-oleoScript text-2xl font-bold leading-none text-[#431407] lg:text-[30px]">
                  01
                </span>
              </div>
              <p className="w-[230px] text-center font-phudu text-2xl font-bold leading-10 tracking-normal text-[#0D9488] lg:w-[760px] lg:text-4xl lg:leading-10">
                Thị trường đón nhận trứng Pinky ra sao?
              </p>
            </div>

            {/* content 1.2 */}
            <div className="mx-auto flex w-full flex-col gap-2 px-4 text-justify md:gap-4 lg:mb-10 lg:w-[640px] lg:px-0">
              <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
                Theo ông Nguyễn Văn Ngà, hành trình đưa trứng Pinky ra thị
                trường không hề dễ dàng khi Mebi Farm phải đối mặt với hàng loạt
                thách thức ngay từ những bước đi đầu tiên. Trước hết là việc
                triển khai mô hình chăn nuôi quy mô lớn, tự động hóa và khép kín
                tại cùng một địa điểm – một cách làm còn khá mới tại Việt Nam.
                Trong bối cảnh chưa có tiền lệ để tham chiếu, doanh nghiệp buộc
                phải vừa triển khai thực tế, vừa phối hợp chặt chẽ với các
                chuyên gia quốc tế nhằm xây dựng giải pháp phù hợp.
              </p>
              <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
                Bên cạnh đó, việc nâng cao nhận thức người tiêu dùng cũng là một
                bài toán quan trọng. Doanh nghiệp cần phối hợp với các hiệp hội
                ngành hàng và đơn vị truyền thông để lan tỏa xu hướng tiêu dùng
                xanh, khuyến khích lựa chọn các sản phẩm chăn nuôi nhân đạo và
                thân thiện với môi trường. Khi người tiêu dùng cùng chung tay,
                ngành chăn nuôi sẽ có thêm động lực chuyển mình theo hướng xanh
                và phát triển bền vững.
              </p>
            </div>

            <div className="mx-auto flex w-full max-w-[940px] pb-4 pt-10">
              <div
                className="relative flex flex-row items-center lg:rounded-[20px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(250, 248, 190, 0.5) 0%, #F9E459 100%)',
                  boxShadow: '7px 6px 3.4px 0px #00000040',
                }}
              >
                <div className="relative h-[120px] w-[35%] shrink-0 lg:h-[290px] lg:w-[300px]">
                  <div className="absolute bottom-0 left-0 h-[118%] w-full">
                    <Image
                      src={appImages.blog3Container1}
                      alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 3"
                      fill
                      priority
                      className="object-contain object-bottom"
                      sizes="(max-width: 768px) 35vw, 300px"
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-center md:gap-2 gap-[6px] pr-4 lg:pr-10">
                  <h3 className="text-[10px] font-bold leading-tight text-[#0A0A0A] lg:mb-2 lg:text-[36px] lg:leading-[48px]">
                    Ông Nguyễn Văn Ngà
                  </h3>
                  <p className="text-justify text-[9px] leading-[13px] text-[#0A0A0A] lg:text-[20px] lg:leading-8">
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
        <div className="relative flex w-full flex-col items-center justify-center md:gap-4 gap-2 overflow-hidden">
          <div className="flex h-[53px] w-[53px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686] shadow-inner">
            <span className="block translate-y-[1px] transform font-oleoScript text-2xl font-bold leading-none text-[#431407] lg:text-[30px]">
              02
            </span>
          </div>
          <p className="w-[300px] px-1 text-center font-phudu text-2xl font-bold leading-10 tracking-normal text-[#0D9488] lg:w-[760px] lg:text-4xl lg:leading-10">
            PV: Thưa Ông, dòng trứng gia cầm này đã được cộng đồng đón nhận ra
            sao?
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify lg:w-[640px] lg:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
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
        <div className="mx-auto mt-14 max-w-[1100px] px-2 lg:px-0">
          <div className="relative z-10 -mt-10 p-6 shadow-xl lg:-mt-8 lg:p-10">
            <div className="absolute -top-[23px] left-1/2 z-20 h-[47px] w-[64px] -translate-x-1/2">
              <Image
                src={appImages.blog3paper}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 4"
                width={64}
                height={47}
              />
            </div>
            <div className="absolute inset-0 z-0 overflow-hidden">
              <Image
                src={appImages.blog3bgcontent}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 5"
                fill
                priority
                className="hidden sm:block"
              />
              <Image
                src={appImages.blog3bgcontent1}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 6"
                fill
                priority
                className="block sm:hidden"
              />
            </div>

            {/* Văn bản bên trong */}
            <div className="relative z-10 text-center">
              <p className="text-xl font-bold leading-7 text-[#0A0A0A] lg:text-[30px] lg:leading-[36px]">
                “Song song đó, Mebi Farm áp dụng hệ thống quản lý ISO 9001:2015
                và ISO 22000:2018 từ khu chăn nuôi đến nhà máy đóng gói trứng.
                Nhờ vậy, doanh nghiệp vinh dự nằm trong Top 155 “Doanh nghiệp
                xanh năm 2025” do UBND TP. Hồ Chí Minh trao tặng.”
              </p>
            </div>
          </div>
        </div>

        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden rounded-[5px]">
            <Image
              src={appImages.blog3Container2}
              alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 7"
              priority
              className="h-auto"
              width={1024}
              height={780}
            />
          </div>
        </div>

        {/* content 3 */}
        <div className="elative flex w-full flex-col items-center justify-center md:gap-4 gap-2 overflow-hidden">
          <div className="flex h-[53px] w-[53px] items-center justify-center rounded-full bg-gradient-to-b from-[#F7ED8B] to-[#DCD686] shadow-inner">
            <span className="block translate-y-[1px] transform font-oleoScript text-2xl font-bold leading-none text-[#431407] lg:text-[30px]">
              03
            </span>
          </div>
          <p className="px-1 text-center font-phudu text-2xl font-bold leading-10 tracking-normal text-[#0D9488] lg:w-[760px] lg:text-4xl lg:leading-10">
            PV: Ông có thể chia sẻ các quy chuẩn kỹ thuật trong chăn nuôi, con
            giống, thức ăn và quy trình xử lý sau thu hoạch tạo nên sự khác biệt
            của trứng Pinky, hướng đến tiêu chuẩn “xanh”?
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 px-4 text-justify md:gap-4 lg:w-[640px] lg:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            Theo ông Nguyễn Văn Ngà, hành trình đưa trứng Pinky ra thị trường
            không hề dễ dàng khi Mebi Farm phải đối mặt với hàng loạt thách thức
            ngay từ những bước đi đầu tiên. Trước hết là việc triển khai mô hình
            chăn nuôi quy mô lớn, tự động hóa và khép kín tại cùng một địa điểm
            – một cách làm còn khá mới mẻ tại Việt Nam. Trong bối cảnh chưa có
            tiền lệ để tham chiếu, doanh nghiệp buộc phải vừa triển khai thực
            tế, vừa phối hợp chặt chẽ với các chuyên gia quốc tế nhằm xây dựng
            giải pháp phù hợp.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            Không chỉ dừng lại ở bài toán kỹ thuật, áp lực tài chính cũng là một
            thách thức lớn. Mô hình chăn nuôi công nghệ cao đòi hỏi nguồn vốn
            đầu tư rất lớn, trong khi giá trị của từng sản phẩm lại không cao.
            Để cân bằng bài toán này, Mebi Farm đã chủ động kết nối với các
            chuyên gia trong lĩnh vực công nghệ, chăn nuôi và tài chính, từng
            bước tối ưu hóa quy trình sản xuất và kiểm soát chi phí một cách
            hiệu quả.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            Bên cạnh đó, việc xây dựng niềm tin với người tiêu dùng cũng đặt ra
            yêu cầu không nhỏ trong bối cảnh thị trường thực phẩm còn nhiều biến
            động về chất lượng. Trước thực tế này, doanh nghiệp đã mạnh tay đầu
            tư vào hệ thống truy xuất nguồn gốc, đồng thời áp dụng các tiêu
            chuẩn quản lý quốc tế như ISO 9001:2015 và ISO 22000:2018 nhằm đảm
            bảo tính minh bạch và chất lượng sản phẩm.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] lg:text-base lg:leading-6">
            Những nỗ lực đó đã góp phần giúp Mebi Farm ghi dấu ấn trên thị
            trường, đồng thời được vinh danh trong Top 155 doanh nghiệp tiêu
            biểu, nhận danh hiệu “Doanh nghiệp xanh năm 2025” do UBND TP.HCM
            trao tặng.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:gap-0">
          {/* image 3 */}
          <div className="flex w-full justify-center">
            <div className="relative isolate overflow-hidden rounded-[5px]">
              <Image
                src={appImages.bannr14}
                alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 8"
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
              className="relative w-full items-end justify-center lg:flex lg:flex-row lg:rounded-t-[80px]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255, 251, 251, 0.88) 0%, #F2E284 100%)',
                overflow: 'visible',
              }}
            >
              <div className="relative z-10 flex max-w-[780px] flex-col justify-center p-4 pb-28 lg:flex-1 lg:py-10 lg:pl-24 lg:pr-0">
                {/* 1: Xu hướng */}
                <div className="mb-4 flex flex-col items-center">
                  <h3 className="mb-2 w-[300px] text-center text-2xl font-bold leading-8 text-[#0A0A0A] lg:w-[700px] lg:text-4xl lg:leading-10">
                    <span className="text-[#DC2626]">Xu hướng</span> thị trường
                    trứng Việt Nam
                  </h3>
                  <p className="mt-1 text-justify text-sm leading-5 text-[#0A0A0A] lg:mt-2 lg:text-base lg:leading-6">
                    Theo ông Nguyễn Văn Ngà, thị trường trứng Việt Nam thời gian
                    qua có nhiều biến động, tuy nhiên xu hướng tiêu dùng xanh và
                    thực phẩm an toàn đang ngày càng rõ rệt. Người tiêu dùng,
                    đặc biệt là thế hệ trẻ, ngày càng quan tâm đến nguồn gốc sản
                    phẩm và tính minh bạch trong sản xuất.
                  </p>
                  <p className="mt-1 text-justify text-sm leading-5 text-[#0A0A0A] lg:mt-2 lg:text-base lg:leading-6">
                    Trong bối cảnh đó, các doanh nghiệp cần xây dựng thương hiệu
                    uy tín, đảm bảo chất lượng và minh bạch thông tin để tạo
                    niềm tin với người tiêu dùng.
                  </p>
                </div>

                <div className="mb-4 flex flex-col items-center lg:mb-0">
                  <h3 className="mb-2 w-[300px] text-center text-2xl font-bold leading-8 text-[#0A0A0A] md:w-[700px] lg:text-4xl lg:leading-10">
                    <span className="text-[#DC2626]">Định hướng</span> phát
                    triển của Mebi Farm
                  </h3>
                  <p className="mt-1 text-justify text-sm leading-5 text-[#0A0A0A] lg:mt-2 lg:text-base lg:leading-6">
                    Trong thời gian tới, Mebi Farm sẽ tiếp tục cải tiến quy
                    trình công nghệ nhằm nâng cao hiệu quả sản xuất. Đồng thời,
                    doanh nghiệp cũng nghiên cứu phát triển các dòng trứng giá
                    trị gia tăng, hướng tới những phân khúc khách hàng cao cấp.
                  </p>
                </div>

                <p className="relative z-20 ml-10 mt-4 w-full text-[16px] leading-6 text-[#0A0A0A] lg:text-right">
                  Trân trọng cảm ơn Ông.
                </p>
              </div>

              <div
                className="absolute bottom-0 right-0 z-0 h-[150px] w-[40%] max-w-[560px] flex-none
              overflow-visible lg:relative lg:h-[290px] lg:shrink-0"
              >
                <div className="absolute bottom-0 left-0 h-[100%] w-full lg:h-[200%]">
                  <Image
                    src={appImages.blog3Container3}
                    alt="Làm ra thực phẩm sạch là bổn phận của nhà sản xuất - Hình 9"
                    fill
                    priority
                    className="object-contain object-bottom"
                    sizes="(max-width: 768px) 40vw, 559px"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ====================== */}
        </div>
      </div>
      <Button 
          className='w-[225px] md:hidden bg-[#F5F5F5] shadow-xs m-4 px-2 py-4 flex gap-2 rounded-[8px] hover:bg-[#F5F5F5]'
          onClick={handleBackToList}
        >
          <Image 
            src={appImages.iconBack}
            alt='icon-back'
            width={16}
            height={16}
          />
          <p className='text-sm font-medium text-[#171717]'>Quay về danh sách bài viết</p>
        </Button>
    </div>
  )
}

export default Content3
