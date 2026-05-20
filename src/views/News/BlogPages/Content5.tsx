"use client";
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView';
import Image from 'next/image'
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';


const Content5 = () => {
  const { isAppWebView } = useAppWebView();
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const currentQuery = searchParams.toString();

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1');
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`;
    router.push(listUrl);
  };

  return (
    <div className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}>
          <div className="relative aspect-[16/9] w-full ">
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
            <Image src={appImages.bannerBlog5} alt={'Mebifarm'} fill priority sizes="100vw"/>
          </div>
    
          <div
            className="relative flex flex-col justify-start bg-cover bg-no-repeat md:h-[776px] md:justify-between md:pt-[63px]"
          >
            <Image 
              src={appImages.bg1Blog5} 
              alt="Background Mebi Farm"
              fill
              priority
              sizes="100vw"
              className="object-cover z-0" 
              style={{ objectPosition: 'center -50px' }} 
            />
            <div className="p-4 xl:max-w-[1026px] mx-auto z-10">
              <p className="text-center font-bold text-base leading-6 md:text-center md:text-[30px] md:leading-[36px] ">
                Lần đầu tiên tham dự Giải thưởng Doanh nghiệp Xanh TP.HCM, Mebi Farm
                đã vinh dự được xướng tên trong danh sách các doanh nghiệp tiêu biểu
                năm 2025. Sự ghi nhận này đánh dấu một cột mốc quan trọng, đồng thời
                khẳng định con đường mà Mebi Farm đã và đang theo đuổi: phát triển
                nông nghiệp dựa trên giá trị cốt lõi “Real Farm – Real Food”, lấy sự
                minh bạch, an toàn và bền vững làm nền tảng.
              </p>
            </div>
    
            <Image
              src={appImages.image1Blog5}
              alt="Mebi Farm"
              priority
              className="hidden  object-cover md:block z-10"
              sizes="100vw"
            />
            <Image
              src={appImages.image4Blog5}
              alt="Mebi Farm"
              priority
              className="block object-cover md:hidden z-10"
              sizes="100vw"
            />
          </div>
    
          <div className="p-4 md:py-6">
            <h2 className="text-justify md:text-4xl md:leading-10 text-2xl leading-8 font-bold  md:text-center">
              Real Farm – làm nông nghiệp thật, từ gốc rễ
            </h2>
          </div>
    
          <div className="flex items-center justify-center px-4 md:py-6 md:text-base md:leading-6 text-sm leading-5">
            <div className="flex max-w-[640px] flex-col md:gap-4 gap-2 text-justify">
              <p>
                Ngay từ khi hình thành, Mebi Farm xác định xây dựng một mô hình
                trang trại “thật” theo đúng nghĩa: đầu tư bài bản, kiểm soát chặt
                chẽ từ con giống, môi trường chăn nuôi, dinh dưỡng đến quản lý vận
                hành. Trang trại được quy hoạch theo hướng công nghệ cao, xanh –
                tuần hoàn – khép kín, áp dụng các tiêu chuẩn nghiêm ngặt về an toàn
                sinh học, môi trường và phúc lợi vật nuôi.
              </p>
              <p>
                Với Mebi Farm, “Real Farm” không chỉ là quy mô hay công nghệ, mà là
                thái độ làm nghề tử tế, tôn trọng tự nhiên và tuân thủ chuẩn mực
                trong từng khâu sản xuất.
              </p>
            </div>
          </div>
    
          <div className="p-4 xl:py-6">
            <h2 className="text-justify md:text-4xl md:leading-10 text-2xl leading-8 font-bold md:text-center">
              Real Food – thực phẩm thật cho sức khỏe cộng đồng
            </h2>
          </div>
    
          <div className="flex flex-col items-center justify-center md:py-6">
            <div className="hidden flex-col items-start gap-4 xl:flex md:text-base md:leading-6 text-sm leading-5">
              <div className="flex max-w-[640px] flex-col gap-4 text-justify">
                <p>
                  Từ nền tảng trang trại thật, Mebi Farm hướng tới tạo ra “Real
                  Food” – thực phẩm có nguồn gốc rõ ràng, chất lượng được kiểm soát
                  và an toàn cao, tiêu biểu như trứng Pinky Egg, đáp ứng nhu cầu
                  dinh dưỡng sạch và gắn với sức khỏe cộng đồng.
                </p>
              </div>
              <div className="flex max-w-[460px] justify-start gap-4 text-justify">
                <div className="relative flex gap-4">
                  <div className="absolute right-[calc(100%+16px)] top-[-50%] w-[244px] overflow-hidden rounded-[16px]">
                    <Image
                      src={appImages.image2Blog5}
                      alt="Mebi Farm"
                      className="h-full w-full object-cover"
                      sizes="100vw"
                    />
                  </div>
                  <div className="flex flex-col items-start md:gap-4 gap-2">
                    <p>
                      Việc được vinh danh ngay trong lần đầu tham dự Giải thưởng
                      Doanh nghiệp Xanh TP.HCM không phải là đích đến, mà là điểm
                      khởi đầu cho một hành trình dài hơn. Mebi Farm xác định tiếp
                      tục kiên định với triết lý “Real Farm – Real Food”, đầu tư
                      chiều sâu vào công nghệ, quản trị và con người, hướng tới mục
                      tiêu phát triển bền vững cho cộng đồng và các thế hệ tương
                      lai.
                    </p>
                    <p>
                      Từ một trang trại được xây dựng bằng niềm tin và chuẩn mực,
                      Mebi Farm đang từng bước chứng minh rằng nông nghiệp xanh
                      không chỉ là xu hướng, mà là con đường tất yếu để bảo vệ sức
                      khỏe cộng đồng và kiến tạo tương lai bền vững cho Việt Nam.
                    </p>
                  </div>
                  <div className="absolute left-[calc(100%+16px)] top-0 h-full w-[332px]">
                    <Image
                      src={appImages.image3Blog5}
                      alt="Mebi Farm"
                      className="h-full w-full object-cover"
                      sizes="100vw"
                    />
                  </div>
                </div>
              </div>
            </div>
    
            <div className="block xl:hidden md:text-base md:leading-6 text-sm leading-5 max-w-[640px] text-justify">
              <div className="py-4">
                <p>
                  Từ nền tảng trang trại thật, Mebi Farm hướng tới tạo ra “Real
                  Food” – thực phẩm có nguồn gốc rõ ràng, chất lượng được kiểm soát
                  và an toàn cao, tiêu biểu như trứng Pinky Egg, đáp ứng nhu cầu
                  dinh dưỡng sạch và gắn với sức khỏe cộng đồng.
                </p>
              </div>
    
              <div className="px-4 max-w-[460px] mx-auto">
                <Image
                  src={appImages.image2Blog5}
                  alt="Mebi Farm"
                  className="h-full w-full object-cover"
                  sizes="100vw"
                />
              </div>
    
              <div className="py-4">
                <p>
                  Việc được vinh danh ngay trong lần đầu tham dự Giải thưởng Doanh
                  nghiệp Xanh TP.HCM không phải là đích đến, mà là điểm khởi đầu cho
                  một hành trình dài hơn. Mebi Farm xác định tiếp tục kiên định với
                  triết lý “Real Farm – Real Food”, đầu tư chiều sâu vào công nghệ,
                  quản trị và con người, hướng tới mục tiêu phát triển bền vững cho
                  cộng đồng và các thế hệ tương lai.
                </p>
              </div>
    
              <div className="py-4">
                <p>
                  Từ một trang trại được xây dựng bằng niềm tin và chuẩn mực, Mebi
                  Farm đang từng bước chứng minh rằng nông nghiệp xanh không chỉ là
                  xu hướng, mà là con đường tất yếu để bảo vệ sức khỏe cộng đồng và
                  kiến tạo tương lai bền vững cho Việt Nam.
                </p>
              </div>
    
              <div className="p-4 max-w-[460px] mx-auto">
                <Image
                  src={appImages.image3Blog5}
                  alt="Mebi Farm"
                  className="h-full w-full object-cover"
                  sizes="100vw"
                  quality={50}
                />
              </div>
     
            </div>
          </div>

          <Button 
            className='w-[225px] md:hidden bg-[#F5F5F5] shadow-xs mx-4 mb-4 px-2 py-4 flex gap-2 rounded-[8px] hover:bg-[#F5F5F5]'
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

export default Content5
