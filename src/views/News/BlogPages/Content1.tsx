'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content1 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`flex flex-col gap-0 md:gap-8 md:pb-8 ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'} text-justify`}
    >
      <div className="relative aspect-[16/9] w-full ">
        <Button
          onClick={handleBackToList}
          className="absolute left-4 top-4 z-20 flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white/50 p-[10px] hover:bg-white md:hidden"
        >
          <Image
            src={appImages.iconBack}
            alt="icon-back"
            width={20}
            height={20}
            // className="object-cover"
          />
        </Button>
        <Image
          src={appImages.bannerBlog1}
          alt={'VCCI đồng bằnd sông Cửu Long'}
          fill
          className="absolute z-10"
          priority
          sizes="100vw"
        />
      </div>

      <div
        className={`flex min-h-[100vh] flex-col items-center gap-0 md:gap-8 md:p-0`}
      >
        <div className="flex flex-col gap-4">
          <p className="max-w-[640px] p-4 text-sm font-bold italic leading-5  md:p-0 md:text-base  md:leading-6">
            Vào ngày 26/02, đoàn công tác do ông Nguyễn Phương Lam - Giám đốc
            Liên đoàn Thương mại và Công nghiệp Việt Nam (VCCI) Chi nhánh Đồng
            bằng sông Cửu Long dẫn đầu - đã đến tham quan và làm việc tại Công
            ty Cổ phần Mebi Farm.
          </p>
          <p className="max-w-[640px] p-4 pt-0 text-sm font-normal leading-5 md:p-0 md:text-base md:leading-6">
            Đón tiếp đoàn có ông Huỳnh Công Tuấn – Chủ tịch HĐQT, bà Lâm Thúy Ái
            – Tổng Giám đốc Công ty Cổ phần Mebi Farm cùng các thành viên trong
            Ban điều hành. Buổi làm việc tập trung khẳng định vai trò của doanh
            nghiệp trong hệ sinh thái kinh tế vùng, đồng thời nhấn mạnh vị thế
            của VCCI ĐBSCL với tư cách là tổ chức đại diện cộng đồng doanh
            nghiệp khu vực.
          </p>
        </div>

        <div className="flex flex-col items-center gap-8 md:gap-0">
          <div className="relative flex w-full flex-col items-center justify-center lg:flex-row">
            <div className="flex max-w-[640px] flex-col gap-4 p-4 xl:p-0">
              <h3 className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-start text-2xl font-bold leading-8  text-transparent md:whitespace-pre-line md:text-[36px] md:leading-10">
                {`Giới Thiệu Mô Hình\nNông Nghiệp Công Nghệ Cao\n- Quản Trị Minh Bạch`}
              </h3>
              <div>
                <p className="text-sm font-normal leading-5 md:text-base md:leading-6">
                  Tại buổi làm việc, bà Lâm Thúy Ái đã trực tiếp giới thiệu đến
                  đoàn công tác các trụ cột cốt lõi trong hoạt động của doanh
                  nghiệp, bao gồm:
                </p>
                <ul className="ml-6 list-disc text-justify text-sm leading-5 md:text-base md:leading-6">
                  <li>
                    <span className="font-bold">
                      Mô hình trang trại công nghệ cao:
                    </span>{' '}
                    Vận hành theo chuỗi giá trị khép kín, tối ưu hóa mọi công
                    đoạn từ sản xuất đến thành phẩm.
                  </li>
                  <li>
                    <span className="font-bold">
                      Hệ thống quản trị chất lượng:
                    </span>{' '}
                    Thiết lập các tiêu chuẩn an toàn sinh học nghiêm ngặt, đảm
                    bảo tính bền vững và an toàn tuyệt đối cho hệ sinh thái chăn
                    nuôi.
                  </li>
                  <li>
                    <span className="font-bold">Tiên phong chuyển đổi số:</span>{' '}
                    Ứng dụng công nghệ số để kiểm soát dữ liệu sản xuất theo
                    thời gian thực, giúp nâng cao độ chính xác và hiệu quả điều
                    hành.
                  </li>
                  <li>
                    <span className="font-bold">
                      Chiến lược thương hiệu minh bạch:
                    </span>{' '}
                    Định hướng phát triển dòng trứng gà hồng Pinky Egg dựa trên
                    nền tảng truy xuất nguồn gốc rõ ràng, khẳng định cam kết về
                    sự minh bạch với người tiêu dùng.
                  </li>
                </ul>
              </div>
            </div>

            <div className="block overflow-hidden lg:hidden">
              <Image
                src={appImages.image1Blog1}
                alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 1"
                className="h-full w-full object-contain"
                sizes="100vw"
                quality={20}
              />
            </div>

            <div className="absolute right-0 hidden aspect-[400/380] w-full overflow-hidden lg:-top-14 lg:block lg:w-[20%] lg:max-w-[400px] xl:-top-28 xl:w-[27%]">
              <Image
                src={appImages.image1Blog1}
                alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 1.1"
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
          </div>

          <div className="mt-4 w-full md:mt-6">
            <Image
              src={appImages.image2Blog1}
              alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 2"
              className="w-full object-cover"
              sizes="100vw"
            />
          </div>

          <div className="flex max-w-[640px] flex-col gap-4 p-4 md:mt-8 md:px-0 md:py-0">
            <div className="border-l-4 border-[#EB5E25] pl-6 text-lg font-bold text-[#EB5E25] md:text-xl">
              <p className="leading-7">
                Bà Lâm Thúy Ái khẳng định đầy tâm huyết: “Mebi Farm phát triển
                dựa trên nền tảng quản trị chuẩn mực, lấy chất lượng và tính
                minh bạch làm trung tâm. Chúng tôi xem đây là điều kiện tiên
                quyết để xây dựng niềm tin vững chắc trên thị trường và nâng cao
                giá trị vị thế cho nông sản Việt.”
              </p>
            </div>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Chuyến thăm và làm việc của VCCI ĐBSCL là minh chứng cho sự quan
              tâm sát sao đối với các mô hình nông nghiệp công nghệ cao, vận
              hành minh bạch và đi theo định hướng kinh tế xanh – tuần hoàn. Đây
              là những mô hình tiêu biểu cần được khích lệ để lan tỏa tư duy sản
              xuất bền vững trong khu vực.
            </p>
          </div>
        </div>

        <div className="w-full">
          <Image
            src={appImages.image3Blog1}
            alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 3"
            className="w-full object-cover"
            sizes="100vw"
          />
        </div>

        <div className="w-full">
          <div className="relative">
            <div className="inset-0 z-40 flex flex-col items-center justify-start gap-4 p-4 md:absolute md:p-0">
              <div className="flex w-full max-w-[640px] flex-col gap-4 pt-4">
                <h3 className="bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text pt-4 text-start text-2xl font-bold leading-8 text-transparent md:pt-0 md:text-[36px] md:leading-10">
                  Đối Thoại Về Chuyển Đổi Xanh{' '}
                  <br className="hidden md:block" /> Và Nâng Cao Năng Lực Cạnh
                  Tranh
                </h3>
                <div>
                  <p className="text-start text-sm font-normal leading-5 md:text-base md:leading-6 ">
                    Tại buổi làm việc, hai bên đã đi sâu thảo luận về vai trò
                    then chốt của doanh nghiệp trong việc hiện thực hóa các mục
                    tiêu phát triển kinh tế khu vực:
                  </p>
                  <ul className="ml-6 list-disc text-justify text-sm leading-5 md:text-base md:leading-6">
                    <li>
                      <span className="font-bold">
                        Xây dựng chuẩn mực nông nghiệp mới:
                      </span>{' '}
                      Tiên phong tham gia thiết lập các tiêu chuẩn sản xuất hiện
                      đại, đáp ứng yêu cầu khắt khe của thị trường.
                    </li>
                    <li>
                      <span className="font-bold">
                        Thúc đẩy liên kết chuỗi giá trị:
                      </span>{' '}
                      Tạo dựng sự kết nối bền vững giữa các thành tố trong chuỗi
                      cung ứng, đảm bảo lợi ích hài hòa và sự phát triển ổn
                      định.
                    </li>
                    <li>
                      <span className="font-bold">
                        Nâng tầm giá trị sản phẩm:
                      </span>{' '}
                      Gia tăng sức cạnh tranh thông qua việc chuẩn hóa quy trình
                      và minh bạch hóa mọi công đoạn sản xuất.
                    </li>
                    <li>
                      <span className="font-bold">
                        Đóng góp vào kinh tế xanh:
                      </span>{' '}
                      Hiện thực hóa các cam kết về bảo vệ môi trường, góp phần
                      tích cực vào chiến lược phát triển kinh tế xanh và bền
                      vững của vùng Đồng bằng sông Cửu Long.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <Image
              src={appImages.image4Blog1}
              alt="VCCI Đồng Bằng Sông Cửu Long Thăm Và Làm Việc Tại Mebi Farm - Hình 4"
              className="h-full w-full object-cover"
              sizes="100vw"
            />
          </div>
        </div>

        <div className="flex max-w-[640px] flex-col gap-2 p-4 text-sm leading-5 md:gap-4 md:p-0 md:text-base md:leading-6">
          <p>
            Vượt qua khuôn khổ của một hoạt động tham quan thông thường, chuyến
            làm việc đã mở ra những cơ hội hợp tác và kết nối sâu rộng. Đây là
            tiền đề để lan tỏa các mô hình sản xuất nông nghiệp tiên tiến, góp
            phần định vị và nâng cao hình ảnh của doanh nghiệp Việt Nam trên lộ
            trình hội nhập quốc tế.
          </p>
          <p>
            Sự hiện diện cùng những đánh giá tích cực từ lãnh đạo VCCI ĐBSCL
            chính là sự ghi nhận xứng đáng cho những nỗ lực đầu tư bài bản, tầm
            nhìn dài hạn và cam kết phát triển bền vững của Mebi Farm. Những giá
            trị này không chỉ khẳng định vị thế doanh nghiệp mà còn tạo động lực
            cho các đơn vị cùng ngành.
          </p>
          <p>
            Buổi làm việc khép lại trong tinh thần hợp tác và đồng hành chặt
            chẽ, cùng hướng tới một mục tiêu chung: xây dựng cộng đồng doanh
            nghiệp năng động, vận hành minh bạch và luôn đặt trách nhiệm với xã
            hội lên hàng đầu.
          </p>
        </div>
      </div>

      <Button
        className="shadow-xs mx-4 mb-4 flex w-[225px] gap-2 rounded-[8px] bg-[#F5F5F5] px-2 py-4 hover:bg-[#F5F5F5] md:hidden"
        onClick={handleBackToList}
      >
        <Image
          src={appImages.iconBack}
          alt="icon-back"
          width={16}
          height={16}
        />
        <p className="text-sm font-medium text-[#171717]">
          Quay về danh sách bài viết
        </p>
      </Button>
    </div>
  )
}

export default Content1
