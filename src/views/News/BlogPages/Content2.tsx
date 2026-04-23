"use client";
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView';
import Image from 'next/image'
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';


const Content2 = () => {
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
    <div className={`${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'} flex flex-col text-justify`}>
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
        <Image src={appImages.bannerBlog2} alt={'Mebifarm'} fill priority />
      </div>

      <div className="bg-gradient-to-b from-[#FFFFFF] to-[#EEFCF3] p-4 md:py-[80px] justify-center flex">
        <p className="text-center font-bebas text-sm uppercase leading-[18px] text-[#1E3A8A] md:text-[40px] md:leading-none max-w-[1240px]">
          “Trong bối cảnh các tiêu chuẩn môi trường, phát thải và phát triển bền
          vững ngày càng trở thành “giấy thông hành” của hàng hóa trên thị
          trường quốc tế, câu chuyện xanh hóa sản xuất đã vượt ra khỏi phạm vi
          lựa chọn tự nguyện để trở thành yêu cầu bắt buộc.”
        </p>
      </div>

      <div className="flex items-center justify-center md:pt-[24px]">
        <Image
          src={appImages.iconSparkle}
          alt="Mebi Farm"
          className="h-[38px] w-[32px] object-cover md:h-[62px] md:w-[52px]"
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-2 p-4 text-center font-calistoga 
            font-bold md:text-4xl md:leading-12 text-2xl leading-8 md:py-6">
        <p className="text-[#1E3A8A] font-calistoga">01</p>
        <p className="font-calistoga bg-[linear-gradient(0deg,_#028037_-14.49%,_#FFDF77_197.83%)] bg-clip-text text-transparent md:leading-tight">
          “Giấy thông hành”, nhưng không dễ có
        </p>
      </div>

      <div className="flex items-center justify-center p-4 md:p-0 md:text-base md:leading-6 text-sm leading-5">
        <div className="flex w-full max-w-[640px] flex-col md:gap-4 gap-2">
          <p>
            Theo bà Lâm Thúy Ái - Giám đốc Công ty CP Mebi Farm, thị trường và
            người tiêu dùng đang có những bước chuyển mình nhanh chóng. Thay vì
            chọn lựa cảm tính, người mua ngày càng khắt khe hơn khi soi xét kỹ
            lưỡng mọi thông tin, từ nguồn gốc, tiêu chuẩn chất lượng cho đến các
            phản hồi thực tế trên thị trường trước khi đưa ra quyết định cuối
            cùng.
          </p>
          <p>
            Khi “sống xanh” đã trở thành một giá trị cốt lõi trong nhận thức xã
            hội, hành vi tiêu dùng tất yếu sẽ ưu tiên những sản phẩm minh bạch
            và bền vững. Chính sự thay đổi này đang tạo ra một áp lực tích cực,
            buộc các doanh nghiệp phải tự làm mới mình để thích nghi với đòi hỏi
            ngày càng cao của cộng đồng.
          </p>
          <p>
            Thực tế này được minh chứng rõ nét qua câu chuyện của Mebi Farm. Bà
            Lâm Thúy Ái chia sẻ, mô hình trang trại chăn nuôi và sản xuất trứng
            gia cầm công nghệ cao tại Lâm Đồng của doanh nghiệp được xây dựng
            vững chắc trên nền tảng kinh tế tuần hoàn. Tuy nhiên, để hiện thực
            hóa tầm nhìn bền vững đó, doanh nghiệp đã phải chấp nhận bài toán
            chi phí đầu tư ban đầu vô cùng lớn.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center px-4 py-6 md:px-[100px]">
        <Image
          src={appImages.quotaRight}
          alt="Mebi Farm"
          className="h-[20px] w-[30px] object-contain"
        />
        <p
          className="font-calistoga bg-[linear-gradient(0deg,_#028037_-14.49%,_#FFDF77_197.83%)] bg-clip-text text-center text-lg font-bold 
                    leading-8 text-transparent md:text-4xl md:leading-[48px] max-w-[920px]"
        >
          Không chỉ dừng ở yêu cầu sản xuất sạch, doanh nghiệp còn phải tính
          toán sao cho giá thành sản phẩm đủ hợp lý để tiếp cận số đông người
          tiêu dùng
        </p>
        <Image
          src={appImages.quotaLeft}
          alt="Mebi Farm"
          className="mt-2 h-[20px] w-[30px] object-contain"
        />
      </div>

      <div className="w-full">
        <Image
          src={appImages.image1Blog2}
          alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 1"
          className="w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-center p-4 md:py-6">
        <div className="flex w-full max-w-[640px] flex-col md:gap-4 gap-2 md:text-base md:leading-6 text-sm leading-5">
          <p>
            Để hiện thực hóa mô hình đó, nhiều doanh nghiệp buộc phải tối ưu hóa
            từng mắt xích trong chuỗi sản xuất, từ khâu logistics, nguồn nguyên
            liệu đến việc đầu tư nhà máy sản xuất thức ăn tại chỗ nhằm giảm
            thiểu chi phí vận chuyển. Việc tận dụng các phụ phẩm để tạo thêm
            nguồn thu cũng là một giải pháp then chốt giúp &quot;kéo&quot; giá
            thành xuống mức thị trường có thể chấp nhận. Tuy nhiên, không phải
            doanh nghiệp nào cũng có đủ tiềm lực tài chính và sự kiên nhẫn để
            theo đuổi lộ trình khắc nghiệt này.
          </p>
          <p>
            Trong bối cảnh đó, bà Ái đã chỉ ra một nghịch lý: tín dụng xanh hiện
            vẫn chưa thực sự đồng hành đúng lúc cùng doanh nghiệp. Thay vì được
            hỗ trợ từ giai đoạn khởi đầu, phần lớn doanh nghiệp phải tự xoay xở
            vốn đầu tư và hoàn thiện mọi tiêu chuẩn, chứng nhận khắt khe trước,
            rồi mới có cơ hội chạm tay vào nguồn vốn ưu đãi. Sự chậm trễ này vô
            tình tạo ra một rào cản lớn cho những đơn vị đang nỗ lực chuyển đổi
            bền vững.
          </p>
        </div>
      </div>

      <div className="md:mt-[-50px]">
        <Image
          src={appImages.image2Blog2}
          alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 2"
          className="w-full object-cover"
        />
      </div>

      <div className="flex items-center justify-center pt-4 md:pt-6">
        <Image
          src={appImages.iconSparkle}
          alt="Mebi Farm"
          className="h-[38px] w-[32px] object-cover md:h-[62px] md:w-[52px]"
        />
      </div>

      <div
        className="flex flex-col items-center justify-center gap-2 p-4 font-calistoga 
        font-bold md:py-6 text-2xl leading-8 md:text-4xl md:leading-[48px]"
      >
        <p className="text-[#1E3A8A] font-calistoga">02</p>
        <p className="font-calistoga bg-[linear-gradient(0deg,_#028037_-14.49%,_#FFDF77_197.83%)] bg-clip-text text-center text-transparent
        ">
          Doanh nghiệp chủ động <br className='block md:hidden'/> tìm lối “Xanh”
        </p>
      </div>

      <div className="flex items-center justify-center p-4 md:py-6 ">
        <div className="flex w-full max-w-[640px] flex-col md:gap-4 gap-2 md:text-base md:leading-6 text-sm leading-5">
          <p>
            Trong bối cảnh đó, các diễn giả khẳng định doanh nghiệp không thể
            chờ đợi một điều kiện lý tưởng mới bắt đầu chuyển đổi xanh. Thay vào
            đó, hành trình này cần khởi phát ngay từ trong tư duy quản trị. Một
            hướng đi chiến lược được nhiều đơn vị lựa chọn là chủ động áp dụng
            mô hình kinh tế tuần hoàn ngay trong nội bộ hệ thống vận hành.
          </p>
          <p className="block md:hidden">
            Theo bà Lâm Thúy Ái, thay vì xem phụ phẩm là một gánh nặng chi phí
            xử lý, doanh nghiệp cần nhìn nhận chúng như những nguồn tài nguyên
            thứ cấp giá trị. Việc biến đầu ra của công đoạn này thành đầu vào
            cho công đoạn khác không chỉ giúp giảm thiểu tối đa chất thải ra môi
            trường, mà còn tạo thêm nguồn thu mới, góp phần quan trọng trong
            việc tối ưu hóa giá thành sản phẩm.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="relative hidden h-[692px] w-full max-w-[1050px] lg:block xl:p-0 p-4">
          <div className="absolute xl:right-0 right-[16px] top-0 z-20 flex items-start justify-end gap-3">
            <p className="w-full max-w-[315px]">
              Theo bà Lâm Thúy Ái, thay vì xem phụ phẩm là một gánh nặng chi phí
              xử lý, doanh nghiệp cần nhìn nhận chúng như những nguồn tài nguyên
              thứ cấp giá trị. Việc biến đầu ra của công đoạn này thành đầu vào
              cho công đoạn khác không chỉ giúp giảm thiểu tối đa chất thải ra
              môi trường, mà còn tạo thêm nguồn thu mới, góp phần quan trọng
              trong việc tối ưu hóa giá thành sản phẩm.
            </p>
            <Image
              src={appImages.image3Blog2}
              alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 3"
              className="w-[515px] h-auto object-cover"
            />
          </div>
          <div className="absolute bottom-0 xl:left-0 left-[16px] z-10 h-[436px] w-full max-w-[665px]">
            <Image
              src={appImages.image4Blog2}
              alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 4"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className='flex flex-col gap-4 lg:hidden px-4'>
          <Image
            src={appImages.image3Blog2}
            alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 3"
            className="h-full w-full object-cover"
          />

          <Image
            src={appImages.image4Blog2}
            alt="Doanh Nghiệp Trước Bài Toán Chuyển Đổi Xanh Trong Kỷ Nguyên Mới - Hình 4"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="flex items-center justify-center md:py-6 p-4">
        <div className="flex w-full max-w-[640px] flex-col gap-4 md:text-base md:leading-6 text-sm leading-5">
          <p>
            Tọa đàm nghệ thuật với chủ đề “Vì một tương lai xanh” - một dấu ấn
            trong chiến dịch cộng đồng “Cùng HTV hành động xanh” - đã đóng vai
            trò là nhịp cầu kết nối mạnh mẽ giữa cộng đồng, doanh nghiệp và các
            chuyên gia trên hành trình bảo vệ môi trường. Tại sự kiện, HTV cũng
            đã chính thức công bố và giới thiệu Hoa hậu Ngọc Châu trong vai trò
            “Đại sứ xanh HTV 2026”, lan tỏa mạnh mẽ thông điệp phát triển bền
            vững đến xã hội.
          </p>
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

export default Content2
