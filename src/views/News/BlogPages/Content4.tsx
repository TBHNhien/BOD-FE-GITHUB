"use client";
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView';
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';

const Content4 = () => {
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
    <div className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'} text-justify`}>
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
        <Image src={appImages.bannerBlog4} alt={'Mebi Farm '} fill priority sizes="100vw"
        />
      </div>

      <div className="hidden w-full md:block">
        <Image
          src={appImages.image1Blog4}
          alt="Mebi Farm"
          priority
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>
      <div className="block w-full md:hidden">
        <Image
          src={appImages.image2Blog4}
          alt="Mebi Farm"
          priority
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative flex items-center justify-center pb-[16px] pt-[36px] md:pb-[24px]">
        <Image
          src={appImages.image3Blog4}
          alt="Mebi Farm"
          className="h-[102px] w-[95px] object-cover md:h-[178px] md:w-[166px]"
        />
        <h3 className="absolute text-center font-calistoga text-[24px] leading-7 text-[#028037] md:text-[36px] md:leading-[47px]">
          3 Năm Giữ Vững Vị Thế “Doanh Nghiệp Xanh”
        </h3>
      </div>

      <div className="flex items-center justify-center p-4 md:py-6">
        <div className="flex max-w-[640px] flex-col gap-4 md:text-base md:leading-6 text-sm leading-5">
          <p>
            Việc Mebipha 3 năm liên tiếp được vinh danh &quot;Doanh nghiệp
            Xanh&quot; là minh chứng đanh thép cho thấy đây không phải là một
            thành tích nhất thời hay phong trào bề nổi. Đó là kết quả của một
            hành trình bền bỉ, khẳng định vị thế và cam kết dài hạn của doanh
            nghiệp trên con đường phát triển bền vững.
          </p>
          <p>
            Trong bối cảnh ngành nông nghiệp, chăn nuôi và thú y đang đối mặt
            với những thách thức bủa vây về môi trường, an toàn thực phẩm và các  
            rào cản khắt khe từ tiến trình hội nhập, Mebipha đã chọn cho mình
            một lối đi riêng: khó khăn hơn nhưng vững chãi hơn. Doanh nghiệp xác
            định lấy thượng tôn pháp luật làm nền tảng, khoa học công nghệ làm
            công cụ hỗ trợ và lợi ích cộng đồng là mục tiêu xuyên suốt.
          </p>
          <p>
            Từ một đơn vị chuyên trách sản xuất thuốc thú y và thủy sản, Mebipha
            đã thực hiện bước chuyển mình mạnh mẽ, chuẩn hóa toàn diện từ khâu
            nghiên cứu, sản xuất đến quản trị hiện đại. Việc đầu tư bài bản vào
            công nghệ cao cùng hệ thống kiểm soát môi trường minh bạch đã chứng
            minh rằng: &quot;Xanh&quot; tại Mebipha không còn là một khẩu hiệu
            truyền thông, mà đã trở thành chuẩn mực hành động bắt buộc, thấm sâu
            vào mọi quyết định điều hành của doanh nghiệp.
          </p>
        </div>
      </div>

      <div className="hidden w-full md:block">
        <Image
          src={appImages.image4Blog4}
          alt="Mebi Farm"
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>

      <div className="block w-full md:hidden">
        <Image
          src={appImages.image13Blog4}
          alt="Mebi Farm"
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>

      <div
        style={{ backgroundImage: `url(${appImages.bg1Blog4.src})` }}
        className="bg-cover  bg-no-repeat"
      >
        <div className="relative flex items-center justify-center py-4 md:pb-[24px] md:pt-[36px] ">
          <Image
            src={appImages.image5Blog4}
            alt="Mebi Farm"
            className="h-[102px] w-[105px] object-cover md:h-[178px] md:w-[182px]"
            sizes="100vw"
          />
          <h3 className="absolute text-center font-calistoga text-[24px] leading-7 text-[#028037] md:text-[36px] md:leading-[47px]">
            Triết Lý <br className='md:hidden'/> “Real Farm - Real Food&quot;
          </h3>
        </div>

        <div className="flex items-center justify-center p-4 md:py-6">
          <div className="flex max-w-[640px] flex-col gap-4 md:text-base md:leading-6 text-sm leading-5">
            <p>
              Được đầu tư bài bản như một biểu mẫu trang trại chăn nuôi công
              nghệ cao, Mebi Farm chính là sự hiện thực hóa sống động cho chiến
              lược dài hạn của hệ sinh thái Mebi Group. Vận hành nhất quán theo
              triết lý “Real Farm - Real Food”, trang trại ngay từ những ngày
              đầu đã khước từ việc chạy theo sản lượng ngắn hạn để dồn lực ưu
              tiên xây dựng một nền tảng giá trị vững chắc.
            </p>
            <p>
              Tại đây, mọi mắt xích trong chuỗi vận hành đều được đặt dưới sự
              kiểm soát nghiêm ngặt: từ tối ưu hóa môi trường nuôi, thắt chặt an
              toàn sinh học, thiết lập chế độ dinh dưỡng chuyên biệt cho đến
              việc đảm bảo phúc lợi vật nuôi và minh bạch hóa khả năng truy xuất
              nguồn gốc. Tất cả tạo nên một quy trình khép kín, chuẩn mực và đầy
              trách nhiệm.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full ">
        <div className="block md:hidden">
          <p className="p-4 text-center text-sm font-extrabold leading-[41px] text-[#04622B]">
            “Trong bối cảnh người tiêu dùng đặc biệt quan tâm đến nguồn gốc,
            Mebi Farm kiên định theo đuổi các giá trị “thật”: Trang trại thật,
            quy trình thật và thực phẩm thật. Các sản phẩm tiêu biểu như trứng
            Pinky là ví dụ điển hình cho sự ổn định về chất lượng và minh bạch
            thông tin, giúp củng cố niềm tin của người tiêu dùng vào nông sản
            nội địa.”
          </p>
          <Image
            src={appImages.image6Blog4}
            alt="Mebi Farm"
            className="w-full object-cover "
            sizes="100vw"
          />
        </div>

        <Image
          src={appImages.image7Blog4}
          alt="Mebi Farm"
          className="hidden w-full object-cover md:block"
          sizes="100vw"
        />
      </div>

      <div
        style={{
          backgroundImage: `url(${appImages.bg2Blog4.src}), linear-gradient(to bottom, #ffffff, #E5FFEC)`,
        }}
        className="bg-cover bg-no-repeat pb-[100px] xl:pb-[700px]"
      >
        <div className="flex items-center justify-center p-4 md:py-6">
          <div className="flex max-w-[640px] flex-col md:gap-4 gap-2 md:text-base md:leading-6 text-sm leading-5">
            <p>
              Hệ thống vận hành được thiết kế đồng bộ để đảm bảo mỗi sản phẩm đầu ra không chỉ chạm đến các tiêu chuẩn khắt khe của thị trường, mà còn đáp ứng trọn vẹn kỳ vọng ngày càng cao của xã hội về một nền thực phẩm an toàn, minh bạch và đầy trách nhiệm.
            </p>
            <p>
              Việc Mebi Farm lần đầu tham dự và ngay lập tức được vinh danh là Doanh nghiệp Xanh chính là minh chứng đanh thép cho một tư duy làm nông nghiệp nghiêm túc và bài bản. Thành quả này không chỉ ghi nhận nỗ lực của doanh nghiệp, mà còn khẳng định hướng đi đúng đắn trong việc kiến tạo những giá trị thực chất cho cộng đồng.
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center md:py-[36px]">
          <Image
            src={appImages.image8Blog4}
            alt="Mebi Farm"
            className="h-[102px] w-[103px] object-cover md:h-[178px] md:w-[181px]"
            sizes="100vw"
          />
          <h3 className="absolute text-center font-calistoga text-[24px] leading-7 text-[#028037] md:text-[36px] md:leading-[47px]">
            Kiến tạo hệ sinh thái <br className='md:hidden'/> nông nghiệp <br className='hidden md:block'/> Tuần hoàn <br className='md:hidden'/> và trách nhiệm
          </h3>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${appImages.bg3Blog4.src})` }}
        className="hidden bg-cover bg-no-repeat xl:block"
      >
        <div className="mx-auto mt-[-700px] flex w-fit flex-wrap justify-center gap-8">
          <Image
            src={appImages.image10Blog4}
            alt="Mebi Farm"
            className="w-[634px] rounded-br-[60px] rounded-tl-[60px] object-cover"
            sizes="100vw"
          />
          <Image
            src={appImages.image9Blog4}
            alt="Mebi Farm"
            className="w-[634px] object-cover rounded-tr-[60px] rounded-bl-[60px]"
            sizes="100vw"
          />
          <Image
            src={appImages.image12Blog4}
            alt="Mebi Farm"
            className="w-[634px] object-cover rounded-tr-[60px] rounded-bl-[60px]"
            sizes="100vw"
          />
          <Image
            src={appImages.image11Blog4}
            alt="Mebi Farm"
            className="w-[634px] object-cover rounded-br-[60px] rounded-tl-[60px]"
            sizes="100vw"
          />
        </div>

        <div className="flex items-center justify-center pb-[36px] pt-6 text-white md:py-6">
          <div className="flex max-w-[640px] flex-col gap-4 md:text-base md:leading-6 text-sm leading-5">
            <p>
              Điểm chung lớn nhất gắn kết Mebipha và Mebi Farm chính là cách
              tiếp cận phát triển bền vững không tách rời trách nhiệm xã hội và
              bảo vệ môi trường. Đây là lộ trình để doanh nghiệp từng bước lan
              tỏa tư duy “làm nông nghiệp có trách nhiệm”, kiến tạo giá trị lâu
              dài cho cộng đồng chăn nuôi trong bối cảnh toàn ngành đang đứng
              trước yêu cầu chuyển đổi mạnh mẽ.
            </p>
            <p>
              Trong giai đoạn phát triển tới, Mebipha xác định tiếp tục đầu tư
              chiều sâu vào khoa học – công nghệ, tối ưu hóa quản trị và phát
              triển nguồn nhân lực chất lượng cao. Đặc biệt, doanh nghiệp lấy
              khung tham chiếu ESG (Môi trường - Xã hội - Quản trị) làm kim chỉ
              nam xuyên suốt cho mọi hoạt động vận hành và chiến lược.
            </p>
            <p>
              Song song đó, mục tiêu của Mebi Farm không dừng lại ở việc mở rộng
              quy mô, mà hướng tới hoàn thiện mô hình nông nghiệp xanh, tuần
              hoàn toàn diện. Hệ sinh thái này được kỳ vọng sẽ trở thành hình
              mẫu tham chiếu tiêu biểu, góp phần dẫn dắt và thúc đẩy sự phát
              triển bền vững cho bức tranh chung của nông nghiệp Việt Nam.
            </p>
          </div>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${appImages.bg3Blog4.src})` }}
        className="block bg-cover bg-no-repeat p-4 xl:hidden"
      >
        <div className="text-white">
          <Image
            src={appImages.image10Blog4}
            alt="Mebi Farm"
            className="rounded-[16px] object-cover mt-[-100px]"
            sizes="100vw"
          />
          <div className="mt-4 flex flex-col gap-4 md:leading-6 text-sm leading-5">
            <p>
              Điểm chung lớn nhất gắn kết Mebipha và Mebi Farm chính là cách
              tiếp cận phát triển bền vững không tách rời trách nhiệm xã hội và
              bảo vệ môi trường. Đây là lộ trình để doanh nghiệp từng bước lan
              tỏa tư duy “làm nông nghiệp có trách nhiệm”, kiến tạo giá trị lâu
              dài cho cộng đồng chăn nuôi trong bối cảnh toàn ngành đang đứng
              trước yêu cầu chuyển đổi mạnh mẽ.
            </p>
            <Image
              src={appImages.image9Blog4}
              alt="Mebi Farm"
              className="rounded-[16px] object-cover"
              sizes="100vw"
            />
            <p>
              Trong giai đoạn phát triển tới, Mebipha xác định tiếp tục đầu tư
              chiều sâu vào khoa học – công nghệ, tối ưu hóa quản trị và phát
              triển nguồn nhân lực chất lượng cao. Đặc biệt, doanh nghiệp lấy
              khung tham chiếu ESG (Môi trường - Xã hội - Quản trị) làm kim chỉ
              nam xuyên suốt cho mọi hoạt động vận hành và chiến lược.
            </p>
            <Image
              src={appImages.image12Blog4}
              alt="Mebi Farm"
              className="rounded-[16px] object-cover"
              sizes="100vw"
            />
            <p>
              Song song đó, mục tiêu của Mebi Farm không dừng lại ở việc mở rộng
              quy mô, mà hướng tới hoàn thiện mô hình nông nghiệp xanh, tuần
              hoàn toàn diện. Hệ sinh thái này được kỳ vọng sẽ trở thành hình
              mẫu tham chiếu tiêu biểu, góp phần dẫn dắt và thúc đẩy sự phát
              triển bền vững cho bức tranh chung của nông nghiệp Việt Nam.
            </p>
            <Image
              src={appImages.image11Blog4}
              alt="Mebi Farm"
              className="rounded-[16px] object-cover"
              sizes="100vw"
            />
          </div>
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

export default Content4
