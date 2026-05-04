"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppWebView } from '@/hook/useAppWebView';
import { Button } from '@/components/ui/button';

const Content9 = () => {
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
      <h1 className="sr-only">Lan toả hợp tác nâng tầm giá trị trứng Việt</h1>
      <div className="relative aspect-[16/9] w-full overflow-hidden">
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
          src={appImages.banenr9blog}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 1'}
          fill
          priority
        />
      </div>

      <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 md:p-8 py-4 px-4 text-justify md:w-[640px] md:px-0 md:text-base md:leading-6 text-sm leading-5">
        <p className="font-normal text-[#0A0A0A]">
          Sáng ngày 9/10, trong khuôn khổ Triển lãm Vietstock 2025, ông Nguyễn
          Thanh Sơn – Chủ tịch Hiệp hội Gia cầm Việt Nam (VPA) cùng đoàn lãnh
          đạo Hiệp hội đã tham quan các gian hàng tiêu biểu của ngành chăn nuôi,
          nhân dịp kỷ niệm Ngày Trứng thế giới (World Egg Day).{' '}
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Tại đây, Chủ tịch VPA đặc biệt dành thời gian ghé thăm gian trưng bày
          trứng Pinky của Mebi Farm – đơn vị tiên phong trong lĩnh vực chăn nuôi
          gà đẻ trứng công nghệ cao theo mô hình xanh, tuần hoàn và khép kín.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Nhân dịp Ngày Trứng thế giới, ông Nguyễn Thanh Sơn - Chủ tịch Hiệp hội
          Gia cầm Việt Nam (VPA) cùng đoàn lãnh đạo Hiệp hội đã có chuyến tham
          quan các gian hàng trọng điểm tại Triển lãm Vietstock 2025 vào sáng
          ngày 9/10.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Trong hành trình khảo sát các doanh nghiệp đầu ngành, đoàn đã dừng
          chân tại gian hàng trứng Pinky của Mebi Farm - thương hiệu dẫn đầu xu
          hướng chăn nuôi gà đẻ trứng công nghệ cao với mô hình xanh tuần hoàn
          và khép kín.
        </p>
      </div>

      <div className="relative aspect-[48/25] w-full overflow-hidden md:py-4 p-4">
        <Image
          src={appImages.blog9Container1}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 2'}
          fill
          priority
        />
      </div>

      <div className="flex w-full flex-col gap-2 text-center px-4 pt-4 md:pt-8">
        <h2 className="flex flex-col text-2xl leading-8 md:text-[60px] md:leading-[80px]">
          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            01
          </span>

          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            TRỨNG LÀ “SIÊU THỰC PHẨM” <br />
            CẦN ĐƯỢC ĐÁNH GIÁ ĐÚNG VỊ THẾ
          </span>
        </h2>
      </div>

      <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 md:py-8 p-4 text-justify md:w-[640px] md:px-0 md:text-base md:leading-6 text-sm leading-5">
        <p className="font-normal text-[#0A0A0A]">
          Phát biểu tại Vietstock 2025, Chủ tịch Nguyễn Thanh Sơn nhận định:
          “Chìa khóa cốt lõi để thúc đẩy ngành trứng Việt Nam chính là nâng cao
          mức tiêu thụ trên đầu người. Trứng không chỉ là nguồn dinh dưỡng tuyệt
          vời mà còn là thực phẩm an toàn, tiện lợi, phù hợp với mọi lứa tuổi và
          tầng lớp trong xã hội.”
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Theo ông Sơn, mỗi quả trứng thực sự là một “kỳ quan dinh dưỡng tự
          nhiên” khi hội tụ đầy đủ protein chất lượng cao, các axit amin thiết
          yếu, vitamin (A, D, E, B12) cùng các khoáng chất như sắt, kẽm và
          choline – những dưỡng chất vàng cho sự phát triển thể chất lẫn trí
          tuệ.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Với giá thành hợp lý, trứng sở hữu giá trị dinh dưỡng trên chi phí cao
          nhất trong nhóm protein động vật, đóng vai trò đặc biệt quan trọng
          trong khẩu phần ăn của học sinh, người lao động và người cao tuổi.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Chủ tịch VPA cũng nhấn mạnh, khi người tiêu dùng ngày càng khắt khe về
          sức khỏe, ngành trứng cần chuyển dịch trọng tâm từ sản lượng sang chất
          lượng – minh bạch – bền vững.
        </p>
      </div>

      <div className="relative aspect-[72/37] w-full overflow-hidden">
        <Image
          src={appImages.blog9Container2}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 3'}
          fill
        />
      </div>

      <div className="flex w-full flex-col gap-2 text-center px-4 pt-4 md:pt-8">
        <h2 className="flex flex-col text-2xl leading-8 md:text-[60px] md:leading-[80px] items-center">
          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            02
          </span>

          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent max-w-[1160px]">
            KHI CÔNG NGHỆ VÀ SỰ TỬ TẾ KIẾN TẠO
            NÊN NỀN NÔNG NGHIỆP XANH
          </span>
        </h2>
      </div>

      <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 p-4 md:py-8 text-justify md:w-[640px] md:px-0 md:text-base md:leading-6 text-sm leading-5">
        <p className="font-normal text-[#0A0A0A]">
          Ghé thăm không gian trưng bày của Mebi Farm, ông Nguyễn Thanh Sơn cùng
          đoàn lãnh đạo và khách tham quan đã hoàn toàn bị thuyết phục bởi dòng
          trứng gà hồng thuần chay Pinky Egg.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Là biểu tượng của lối sống “ăn sạch – sống xanh”, Pinky Egg được kết
          tinh từ quy trình chăn nuôi nhân văn: đàn gà ăn khẩu phần chay hoàn
          toàn, uống nước lọc siêu sạch và thư giãn trong không gian chuồng lạnh
          từ 26 – 28°C. Thành quả là những quả trứng có lòng đỏ dẻo mịn, lòng
          trắng sánh đặc, mang vị béo thanh tự nhiên và đạt chuẩn an toàn để
          thưởng thức sống theo phong cách ẩm thực Nhật Bản.
        </p>
      </div>

      <div className="mx-auto flex flex-col items-center  md:relative lg:flex-row lg:items-stretch lg:justify-between">
        <div className="md:pointer-events-none md:absolute md:left-0 md:top-0 md:z-20 md:h-[80px] md:w-full md:bg-gradient-to-b md:from-white md:to-transparent" />
        <div className="relative w-full max-w-[536px] overflow-hidden lg:flex-1">
          <Image
            src={appImages.blog9Container3}
            alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 4'}
            width={536}
            height={400}
            sizes="(max-width: 536px) 100vw, 536px"
          />
        </div>

        <div
          className="relative max-w-[330px] overflow-hidden rounded-t-[32px] bg-[linear-gradient(180deg,#5ECC51_0%,#D2FFDE_100%)] 
             m-4 lg:flex-1"
        >
          <div
            className="flex h-full w-full flex-col justify-center rounded-[inherit] bg-[linear-gradient(179.98deg,#75E579_0%,rgba(225,249,255,0.2)_50%)] p-6
               text-center"
          >
            <p className="bg-gradient-to-t from-[#295D17] to-[#0E761E] bg-clip-text text-base font-semibold italic leading-relaxed text-transparent lg:text-lg">
              “Trứng Pinky không chỉ là một sản phẩm, mà là{' '}
              <span className="font-extrabold">
                đại diện cho xu hướng sản xuất hiện đại và minh bạch.
              </span>{' '}
              Mebi Farm đã chứng minh được rằng nông nghiệp xanh chính là hướng
              đi tất yếu và chuẩn mực cho ngành gia cầm nước nhà.”
            </p>
            <p className="mt-4 bg-gradient-to-t from-[#295D17] to-[#15992A] bg-clip-text tracking-wider text-transparent text-base md:text-lg font-bold">
              Chủ tịch Nguyễn Thanh Sơn
            </p>
          </div>
        </div>

        <div className="relative w-full max-w-[536px] overflow-hidden lg:flex-1">
          <Image
            src={appImages.blog9Container4}
            alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 5'}
            width={536}
            height={400}
           sizes="(max-width: 536px) 100vw, 536px"
          />
        </div>
        <div className="md:pointer-events-none md:absolute md:bottom-0 md:left-0 md:z-20 md:h-[80px] md:w-full md:bg-gradient-to-t md:from-white md:to-transparent" />
      </div>

      <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 p-4 text-justify md:w-[640px] md:py-8 md:px-0 md:text-base md:leading-6 text-sm leading-5">
        <p className="font-normal text-[#0A0A0A]">
          Sức mạnh của Mebi Farm nằm ở hệ sinh thái nông trại công nghệ cao rộng
          hơn 70 ha tại Bình Thuận (Lâm Đồng), quy tụ 1,2 triệu gà đẻ và 400.000
          gà hậu bị. Sự kết hợp giữa công nghệ quản lý Nhật Bản, dây chuyền
          Nabel và hệ thống truy xuất nguồn gốc trực tuyến đã tạo nên một quy
          trình vận hành hoàn hảo.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Đúng như lời khẳng định của ông Long: “Chúng tôi khát vọng xây dựng
          Mebi Farm thành một biểu tượng của nông nghiệp tuần hoàn và bền vững.
          Ở đó, mỗi quả trứng trao đi là một câu chuyện về sự tử tế, đưa công
          nghệ Việt tự tin vươn tầm thế giới.”
        </p>
      </div>

      <div className="flex w-full flex-col gap-2 text-center p-4 md:pb-8">
        <h2 className="flex flex-col  text-2xl leading-8 md:text-[60px] md:leading-[80px]">
          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            03
          </span>

          <span className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga uppercase text-transparent">
            CÙNG NHAU NÂNG TẦM <br /> GIÁ TRỊ TRỨNG VIỆT
          </span>
        </h2>
      </div>

      <div className="flex w-full flex-col gap-4">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 lg:flex-row lg:items-stretch">
          <div className="relative w-full max-w-[675px] overflow-hidden lg:flex-1">
            <Image
              src={appImages.blog9Container5}
              alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 6'}
              width={675}
              height={520}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex w-full flex-col gap-4 lg:flex-1">
            <div className="flex flex-col justify-center p-6 text-justify lg:flex-1">
              <p className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-avo text-[40px] font-bold leading-[55px] text-transparent md:text-[100px]">
                &ldquo;
              </p>
              <p className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-avo text-base leading-6 text-transparent md:text-[23px] md:leading-9 uppercase">
                Sự kết hợp giữa công nghệ tiên tiến và tâm huyết của Mebi Farm
                sẽ tạo nên một đối tác kiểu mẫu, cùng Hiệp hội chăm sóc sức khỏe
                và tầm vóc cho thế hệ trẻ Việt Nam”.
              </p>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="relative flex-1 overflow-hidden px-4 lg:px-0">
                <Image
                  src={appImages.blog9Container6}
                  alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 7'}
                  width={370}
                  height={277}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative flex-1 overflow-hidden px-4 lg:px-0">
                <Image
                  src={appImages.blog9Container7}
                  alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 8'}
                  width={370}
                  height={277}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-4 lg:flex-row">
          <div className="relative w-full max-w-[472px] overflow-hidden px-4 lg:flex-1 lg:px-0">
            <Image
              src={appImages.blog9Container8}
              alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 9'}
              width={472}
              height={354}
            />
          </div>

          <div className="relative w-full max-w-[472px] overflow-hidden px-4 lg:flex-1 lg:px-0">
            <Image
              src={appImages.blog9Container9}
              alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 10'}
              width={472}
              height={354}
            />
          </div>

          <div className="relative w-full max-w-[472px] px-4 lg:flex-1 lg:px-0">
            <div className="relative mt-[-70px] lg:mt-[-100px]">
              <Image
                src={appImages.blog9Container10}
                alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 11'}
                width={472}
                height={462}
                className="w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 p-4 text-justify md:w-[640px] md:px-0 md:py-8 md:text-base md:leading-6 text-sm leading-5">
        <p className="font-normal text-[#0A0A0A]">
          Sự xuất hiện của Chủ tịch Nguyễn Thanh Sơn tại gian hàng Mebi Farm
          chính là lời khẳng định cho tinh thần đổi mới và khát vọng tiên phong
          của các doanh nghiệp Việt trong việc chuẩn hóa nguồn trứng sạch và
          minh bạch.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Tại đây, Chủ tịch VPA đã đưa ra lời mời Mebi Farm đồng hành cùng
          chương trình “Trứng học đường” – một sáng kiến đầy nhân văn nhằm mang
          nguồn dinh dưỡng vàng từ trứng sạch đến học đường.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Những buổi gặp gỡ và kết nối giữa VPA cùng các doanh nghiệp như Mebi
          Farm đang trở thành nhịp cầu quan trọng để đẩy mạnh sự phát triển của
          ngành. Đây là biểu tượng rõ nét cho tinh thần hợp tác, cùng nhau đưa
          sản phẩm gia cầm Việt vươn tới những tiêu chuẩn cao hơn.
        </p>
      </div>

      <div className="relative aspect-[120/67] w-full overflow-hidden">
        <Image
          src={appImages.blog9Container11}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 12'}
          fill
        />
      </div>

      <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 p-4 text-justify md:w-[640px] md:px-0 md:py-8 md:text-base md:leading-6 text-sm leading-5">
        <h3 className="font-normal text-[#0A0A0A]">
          Vừa qua, Mebi Farm và San Hà đã chính thức ký kết hợp tác chiến lược
          trong việc phân phối dòng trứng gà hồng Pinky Egg
        </h3>
        <p className="font-normal text-[#0A0A0A]">
          Sự bắt tay giữa hai đơn vị uy tín này không chỉ mở rộng kênh tiêu thụ
          mà còn khẳng định cam kết mang đến nguồn thực phẩm an toàn, có khả
          năng truy xuất nguồn gốc minh bạch cho người tiêu dùng.
        </p>
      </div>

      <div className="mx-auto flex w-full flex-col gap-3 px-4 text-center md:w-[1160px] md:px-0 pb-4 md:pb-8">
        <p className="bg-[linear-gradient(180deg,#7EF355_-31.32%,#28A1CF_100%)] bg-clip-text font-calistoga text-base font-normal leading-6 text-transparent md:text-[40px] md:leading-[56px]">
          Sản phẩm Pinky Egg sẽ hiện diện trên toàn hệ thống San Hà Foodstore,
          mở rộng kênh tiếp cận cho dòng trứng gà thuần chay không kháng sinh,
          không hormone tăng trưởng. Sản phẩm được sản xuất theo chuỗi khép kín
          tiêu chuẩn Nhật Bản, đạt chứng nhận ISO 22000 và HACCP.
        </p>
      </div>

      <div className="relative aspect-[144/95] w-full overflow-hidden">
        <Image
          src={appImages.blog9Container12}
          alt={'Lan toả hợp tác nâng tầm giá trị trứng Việt - ảnh 13'}
          fill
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

export default Content9
