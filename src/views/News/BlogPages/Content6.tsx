"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { useLocale } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAppWebView } from '@/hook/useAppWebView';
import { Button } from '@/components/ui/button';

const Content6 = () => {
  const textPinky = [
    {
      id: 1,
      icons: appImages.iconEggblog,
      title: '1. Gà ăn chay – Không đạm động vật',
      description:
        'Gà đẻ trứng Pinky được nuôi bằng khẩu phần hoàn toàn thực vật, không sử dụng đạm động vật, giúp quả trứng sạch từ trong ra ngoài.',
    },
    {
      id: 2,
      icons: appImages.iconChartblog,
      title: '2. Đảm bảo chất lượng',
      description:
        ' Xử lý công nghệ Nabel Nhật Bản – khử khuẩn tia UV, giữ nguyên lớp cuticle tự nhiên.',
    },
    {
      id: 3,
      icons: appImages.iconShieldblog,
      title: '3. Tiêu chuẩn quốc tế',
      description:
        'Độ tươi – độ đồng nhất – độ an toàn đạt tiêu chuẩn quốc tế.',
    },
    {
      id: 4,
      icons: appImages.iconHourglassblog,
      title: '4. Minh bạch về nguồn gốc',
      description:
        'Hoàn toàn truy xuất nguồn gốc từ nông trại đô thị sinh thái 72ha Mebi Farm.',
    },
  ]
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
          src={appImages.blog6Banner}
          alt={'Khi pinky egg bước vào nhà bếp đẳng cấp quốc tế'}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="elative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <h1 className="max-w-[860px] text-center md:text-4xl md:leading-10 text-2xl leading-8 font-extrabold ">
            KHI PINKY EGG BƯỚC VÀO NHÀ BẾP ĐẲNG CẤP QUỐC TẾ
          </h1>
        </div>

        <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 text-justify md:w-[640px] md:px-0">
          <p className="font-normal md:text-base md:leading-6 text-sm leading-5 text-[#0A0A0A]">
            Tuần lễ sự kiện 100 FLAVORS – Michelin-Starred Chefs đã chính thức
            khởi động tại Sài Gòn, quy tụ 13 đầu bếp hàng đầu thế giới – sở hữu
            tổng cộng 27 sao Michelin.
          </p>
          <p className="font-normal md:text-base md:leading-6 text-sm leading-5 text-[#0A0A0A]">
            <span className="font-bold">Mebi Farm tự hào thông báo:</span> Pinky
            Egg sẽ đồng hành cùng các Michelin Chefs trong suốt tuần lễ, góp
            phần tạo nên những món ăn sáng tạo và đẳng cấp quốc tế
          </p>
          <p className="font-normal md:text-base md:leading-6 text-sm leading-5 text-[#0A0A0A]">
            Pinky Egg sẽ đồng hành cùng các Michelin Chefs trong suốt tuần lễ để
            tạo ra những món ăn sáng tạo và đẳng cấp nhất!
          </p>
        </div>

        <div className="relative flex w-full items-center justify-center">
          <Image
            src={appImages.blog6Container1}
            alt="Pinky Egg Kitchen"
            priority
            width={795}
            height={306}
            sizes="100vw"
            className="rounded-xl shadow-[0px_16px_40px_0px_#4285F426]"
          />
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-justify md:w-[600px] md:px-0">
          <h1 className="text-center md:text-[30px] md:leading-9 text-2xl leading-8 font-bold  text-[#0A0A0A]">
            Với tiêu chí ngon – sạch – chuẩn mực, Pinky Egg được các đầu bếp
            Michelin đánh giá cao nhờ:
          </h1>
        </div>

        <div className="flex w-full flex-col items-center justify-center">
          <div className="mx-auto grid max-w-[810px] grid-cols-1 gap-3 md:grid-cols-2">
            {textPinky.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-2 rounded-xl border border-dashed border-[#EB5E25] p-4"
              >
                <div className="text-[#EB5E25]">
                  <Image src={item.icons} alt="cart" width={20} height={20} />
                </div>
                <h4 className="text-sm font-bold leading-[20px] text-[#EB5E25]">
                  {item.title}
                </h4>
                <p className="text-xs leading-[16px] text-[#0A0A0A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex w-full items-center justify-center overflow-hidden">
          <Image
            src={appImages.blog6Container2}
            alt={'Khi pinky egg bước vào nhà bếp đẳng cấp quốc tế'}
            priority
            width={795}
            height={335}
            sizes="100vw"
          />
        </div>
        <div className="relative flex w-full items-center justify-center overflow-hidden">
          <Image
            src={appImages.blog6Container3}
            alt={'Pinky Egg – từ nông trại Việt bước vào gian bếp Michelin'}
            priority
            width={928}
            height={674}
            className="hidden sm:block"
            sizes="100vw"
          />
          <Image
            src={appImages.blog6Container4}
            alt={'Pinky Egg – từ nông trại Việt bước vào gian bếp Michelin'}
            priority
            width={928}
            height={674}
            className="block sm:hidden"
            sizes="100vw"
          />
          <div className="from-black/80 absolute bottom-0 left-0 right-0 flex max-w-full items-end justify-center bg-gradient-to-t to-transparent p-2 sm:p-4 md:p-6 lg:p-12">
            <p className="max-w-[720px] text-xs font-medium leading-relaxed text-[#0A0A0A] md:text-2xl md:font-bold md:leading-8">
              Trong bàn tay tài hoa của các đầu bếp Michelin, từng quả trứng
              Pinky sẽ trở thành nguyên liệu để sáng tạo ra những món ăn tinh
              tế, màu sắc và đầy cảm hứng – kết nối giá trị ẩm thực Việt Nam với
              tiêu chuẩn quốc tế.
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col md:gap-4 gap-2 text-justify md:w-[640px] md:px-0 md:text-base md:leading-6 text-sm leading-5">
          <p className="font-normal text-[#0A0A0A]">
            Đây không chỉ là sự đồng hành của một nguyên liệu, mà là bước tiến
            quan trọng của nông nghiệp Việt Nam:
            <br />
            Pinky Egg – từ nông trại Việt bước vào gian bếp Michelin.
          </p>
          <p className="font-normal text-[#0A0A0A]">
            Hãy cùng chờ đón những món ăn đặc biệt mà các Chef thế giới sẽ tạo
            ra cùng Pinky Egg trong tuần lễ sự kiện này! 
          </p>
          <p className="font-normal text-[#0A0A0A]">
            Pinky Egg không chỉ là một nguyên liệu, mà còn là đại diện cho chất
            lượng và khát vọng vươn ra thế giới của nông nghiệp Việt Nam.
          </p>
          <p className="font-normal text-[#0A0A0A]">
            Dưới bàn tay các đầu bếp Michelin, trứng Pinky trở thành nguyên liệu
            sáng tạo nên những món ăn tinh tế, kết nối ẩm thực Việt với chuẩn
            mực quốc tế.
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

export default Content6
