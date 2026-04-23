"use client";
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppWebView } from '@/hook/useAppWebView';
import { Button } from '@/components/ui/button';

const Content8 = () => {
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
        <Image src={appImages.bannerBlog8} alt={'Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 1'} fill priority />
      </div>

      <div className="relative flex md:h-[645px] items-end justify-center bg-cover bg-no-repeat">
        <Image
          src={appImages.bg1Blog8}
          alt="Background Mebi Farm và San Hà"
          fill
          priority
          fetchPriority="high"
          className="object-cover -z-10"
          sizes="100vw"
          quality={20}
        />
        <div className="md:pb-[24px] md:pt-[50px] md:p-0 p-4 ">
          <div className="flex flex-col items-center md:gap-6 gap-8">

            <div className="flex max-w-[900px] flex-col items-center md:gap-[30px] text-center">
              <p
                className="font-pollerOne bg-clip-text md:text-[80px] text-[40px] leading-[100%] text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #FF0A0A 0%, #FFA9A9 73.33%, #FFFFFF 109.72%)',
                }}
              >
                01
              </p>
              <h3 className="md:text-4xl md:leading-10 text-2xl leading-8 font-bold  text-[#0D9488]">
                Mebi Farm bắt tay San Hà, đưa trứng Pinky Egg vào hệ thống bán
                lẻ
              </h3>
            </div>

            <div className="flex max-w-[600px] flex-col md:gap-4 gap-2 text-justify md:text-base md:leading-6 text-sm leading-5">
              <p>
                Trong bối cảnh người tiêu dùng ngày càng quan tâm đến thực phẩm
                sạch và minh bạch nguồn gốc, sự hợp tác giữa Công ty Cổ phần
                Mebi Farm và Công ty TNHH San Hà được xem là bước đi chiến lược
                nhằm đưa sản phẩm chất lượng cao đến gần hơn với thị trường.
              </p>
              <p>
                Tại sự kiện chào mừng Ngày Doanh nhân Việt Nam (13/10) do Hiệp
                hội Ẩm thực TP.HCM tổ chức, hai doanh nghiệp đã chính thức ký
                kết hợp tác phân phối dòng sản phẩm trứng gà hồng Pinky Egg –
                sản phẩm được phát triển theo tiêu chuẩn thuần chay, không kháng
                sinh, không hormone.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:h-[835px]">
        <Image
          src={appImages.image1Blog8}
          alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 2"
          className="w-full h-full object-cover"
          width={1200}
          height={835}
          sizes="(max-width: 768px) 100vw, 1200px"
        />
      </div>

      <div>
        <div className="md:pb-[24px] md:pt-[50px] p-4">
          <div className="flex flex-col items-center gap-6">
            <div className="flex max-w-[900px] flex-col items-center md:gap-[30px] text-center">
              <p
                className="font-pollerOne bg-clip-text md:text-[80px] text-[40px] leading-[100%] text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #FF0A0A 0%, #FFA9A9 73.33%, #FFFFFF 109.72%)',
                }}
              >
                02
              </p>
              <h3 className="md:text-4xl md:leading-10 text-2xl leading-8 font-bold text-[#0D9488]">
                Mở rộng kênh phân phối, khẳng định tiêu chuẩn chất lượng
              </h3>
            </div>

            <div className="flex max-w-[600px] flex-col md:gap-4 gap-2 text-justify md:text-base md:leading-6 text-sm leading-5">
              <p>
                Theo thỏa thuận hợp tác, Pinky Egg sẽ chính thức có mặt tại hệ
                thống San Hà Foodstore, mở rộng kênh tiêu thụ cho dòng sản phẩm
                trứng sạch hướng đến người tiêu dùng hiện đại.
              </p>
              <p>
                Sản phẩm được sản xuất theo mô hình chuỗi khép kín, áp dụng tiêu
                chuẩn Nhật Bản và đạt các chứng nhận quốc tế như ISO 22000 và
                HACCP, bảo đảm chất lượng cũng như an toàn thực phẩm trong toàn
                bộ quy trình.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1245px] mx-auto w-full">
        <div className='flex items-center md:justify-start justify-center md:mb-0 md:pt-0'>
          <Image
            src={appImages.image2Blog8}
            alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 3"
            className="w-[324px] object-cover hidden md:block"
          />
          <Image
            src={appImages.image4Blog8}
            alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 4"
            width={89}
            height={110}
            quality={50}
            className="w-[89px] object-cover block md:hidden"
          />
        </div>
        <div className="flex items-center justify-end md:px-0 px-4">
          <div className="w-[10%] hidden md:block"></div>
          <div
            style={{ backgroundImage: `url(${appImages.bg2Blog8.src})` }}
            className="flex-1 w-full bg-cover bg-no-repeat md:px-[46px] md:py-[30px] p-4 rounded-3xl max-w-[1120px]"
          >
            <p className="text-center md:text-[30px] text-md font-extrabold md:leading-[36px] leading-6">
              “Chúng tôi trân quý cơ hội hợp tác cùng San Hà, khi hai doanh
              nghiệp cùng chung khát vọng xây dựng một nền thực phẩm sạch, tử tế
              cho người Việt. Đây không chỉ là việc đưa Pinky Egg vào hệ thống
              phân phối lớn, mà còn là hành trình lan tỏa giá trị của nông
              nghiệp minh bạch, nhân văn và bền vững.”
            </p>
          </div>
        </div>
      </div>

      <div className="md:py-8 p-4 flex items-center justify-center">
        <div className="flex flex-col md:gap-4 gap-2 max-w-[600px] md:text-base md:leading-6 text-sm leading-5">
          <p>Chia sẻ tại sự kiện, bà Lâm Thúy Ái – Tổng giám đốc Mebi Farm – cho biết việc hợp tác với San Hà không chỉ giúp mở rộng kênh tiêu thụ mà còn góp phần đưa sản phẩm trứng an toàn, có khả năng truy xuất nguồn gốc rõ ràng đến gần hơn với người tiêu dùng.</p>
          <p>Theo đại diện doanh nghiệp, mỗi quả trứng Pinky Egg không chỉ là sản phẩm nông nghiệp mà còn là cam kết về chất lượng, sự tử tế và trách nhiệm với sức khỏe cộng đồng.</p>
          <p>Sự hợp tác giữa Mebi Farm và San Hà không chỉ dừng lại ở phân phối sản phẩm, mà còn mở ra định hướng phát triển lâu dài trong việc xây dựng hệ sinh thái thực phẩm an toàn, thân thiện với môi trường và đáp ứng xu hướng tiêu dùng mới.</p>
        </div>
      </div>

      <div className="w-full">
        <Image
          src={appImages.image3Blog8}
          alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 5"
          className="w-full object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
        />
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

export default Content8