'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content7 = () => {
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
      className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden">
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
          src={appImages.blog7Banner}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 1"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="relative aspect-[180/136] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container1}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 2"
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="p-4 md:px-0 md:py-6">
        <div className="mx-auto flex w-full flex-col gap-2 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:text-base md:leading-6">
          <p className="font-normal text-[#0A0A0A]">
            Với hơn hai thập kỷ gắn bó cùng ngành thuốc thú y và thủy sản, bà
            Lâm Thúy Ái - Tổng Giám đốc Công ty Cổ phần Mebi Farm - thấu hiểu
            sâu sắc những giá trị cốt lõi nhất cho sức khỏe vật nuôi, cộng đồng
            và sự bền vững của môi trường.
          </p>
          <p className="font-normal text-[#0A0A0A]">
            “Vì sao người Việt vẫn chưa có nhiều cơ hội tiếp cận những sản phẩm
            đạt chuẩn quốc tế với mức giá hợp lý ngay trên sân nhà?”, câu hỏi
            đầy trăn trở ấy chính là động lực thôi thúc bà cùng các cộng sự dấn
            thân vào hành trình kiến tạo Mebi Farm.
          </p>
          <p className="font-normal text-[#0A0A0A]">
            Từ những trăn trở đó, một hệ sinh thái chăn nuôi khép kín, ứng dụng
            công nghệ hiện đại từ Nhật Bản đã ra đời. Đây là lời giải cho bài
            toán tạo ra những sản phẩm an toàn tuyệt đối và minh bạch hoàn toàn,
            bắt đầu từ chính gốc rễ nơi trang trại.
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-center">
          <div className="flex flex-col">
            <p className="inline-block bg-[linear-gradient(to_top,#FFFFFF_0%,#FE7B2A_40%,#EF4444_60%)] bg-clip-text font-avo text-[30px] font-bold  uppercase text-transparent md:text-[60px]">
              01
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7  text-[#028037] md:text-[36px] md:leading-[60px]">
              Nỗi niềm
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7 text-[#EF4444] md:text-[36px] md:leading-[60px]">
              Và sự trăn trở
            </p>
          </div>
        </div>
      </div>
      <div className="relative aspect-[36/25] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container2}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 3"
          fill
          sizes="100vw"
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">
          Tọa lạc tại xã Sơn Mỹ, tỉnh Lâm Đồng, nông trại rộng 72ha của Mebi
          Farm được đầu tư bài bản và biệt lập với khu dân cư. Vị trí chiến lược
          này không chỉ giúp bảo vệ hệ sinh thái tự nhiên mà còn thiết lập một
          “lá chắn” an toàn sinh học tuyệt đối cho đàn gà. Hệ thống hạ tầng tại
          đây được xây dựng đồng bộ, từ khu chuồng gà hậu bị, gà đẻ đến các phân
          khu chức năng hiện đại: trạm xử lý nước cấp và nước thải, hệ thống
          kiểm soát không khí, khu thu gom và đóng gói trứng tự động, trạm trộn
          thức ăn chăn nuôi cùng hệ thống điện năng lượng tái tạo tối ưu.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Mọi hoạt động tại nông trại đều xoay quanh hệ giá trị cốt lõi với 6
          trụ cột xanh vững chắc: Nguồn nước sạch – Không khí trong lành – Thức
          ăn thuần chay – Năng lượng tái tạo – Xử lý phân triệt để – Tuần hoàn
          chất thải hiệu quả. Đây chính là công thức giúp Mebi Farm duy trì sự
          cân bằng giữa sản xuất thực phẩm và bảo vệ môi trường.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Bà Lâm Thúy Ái chia sẻ đầy tâm huyết: “Công nghệ hay thiết bị đều có
          thể mua, nhưng một mô hình nông nghiệp xanh chỉ đứng vững nhờ kỷ luật
          và sự minh bạch tuyệt đối. Từ con giống, quy trình vận hành đến các
          tiêu chuẩn ESG, tất cả đều phải chuẩn mực thì mới tạo ra giá trị bền
          vững. ”
        </p>
      </div>

      <div className="relative aspect-[36/17] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container3}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 4"
          fill
          sizes="100vw"
        />
      </div>

      <div className="flex flex-col gap-4 p-4 md:gap-8 md:px-0 md:pb-8">
        <div className="mx-auto flex w-full flex-col gap-2 text-center">
          <div className="flex flex-col">
            <p className="inline-block bg-[linear-gradient(to_top,#FFFFFF_0%,#FE7B2A_40%,#EF4444_60%)] bg-clip-text font-avo text-[30px] font-bold  uppercase text-transparent md:text-[60px]">
              02
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7  text-[#028037] md:text-[36px] md:leading-[60px]">
              TẠO NIỀM TIN
            </p>
            <p className="font-avo text-2xl font-normal uppercase leading-7  text-[#EF4444] md:text-[36px] md:leading-[60px]">
              TỪ QUẢ TRỨNG PINKY EGG
            </p>
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-2 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:text-base md:leading-6">
          <p className="font-normal text-[#0A0A0A]">
            Trở lại trang trại sau gần một năm, chúng tôi không khỏi ngỡ ngàng
            trước khung cảnh thơ mộng hiện ra giữa rừng tràm. Với vườn rau xanh
            mướt, những giàn bầu, giàn mướp trĩu quả bên hồ nước trong veo, nơi
            đây giống một khu nghỉ dưỡng cao cấp hơn là một trang trại chăn nuôi
            đơn thuần. Không gian sản xuất tĩnh lặng, môi trường sạch sẽ tuyệt
            đối và hoàn toàn không có mùi hôi hay rác thải; thay vào đó là hình
            ảnh một trang trại hiện đại, vận hành tự động đầy ấn tượng.
          </p>
          <p className="font-normal text-[#0A0A0A]">
            “Trong khi chăn nuôi truyền thống vẫn dựa nhiều vào kinh nghiệm,
            chúng tôi chọn lấy dữ liệu làm nền tảng, công nghệ làm công cụ và
            chuẩn hóa làm kỷ luật vận hành”, bà Ái chia sẻ. Bà vẫn nhớ như in
            những ngày đầu khi hệ thống làm mát gặp trục trặc, cả đội ngũ đã
            phải thức trắng đêm vì hiểu rằng chỉ cần nhiệt độ lệch đi một độ,
            đàn gà sẽ bị stress và chất lượng trứng sẽ giảm sút ngay lập tức.
          </p>
          <p className="font-normal text-[#0A0A0A]">
            Chính những nỗ lực không ngừng nghỉ đó đã kết tinh thành niềm hạnh
            phúc khó tả. Bà Ái mỉm cười nhớ lại: “Chúng tôi đã vô cùng xúc động
            khi cầm trên tay quả trứng Pinky đầu tiên với sắc hồng tự nhiên và
            phần lòng đỏ sánh đặc, giàu dinh dưỡng.”
          </p>
          <p className="font-normal text-[#0A0A0A]">
            Hệ sinh thái chăn nuôi tại Mebi Farm được tự động hóa hoàn toàn, từ
            khâu cho ăn, thu hoạch trứng, đóng gói cho đến việc kiểm soát môi
            trường lý tưởng. Nhờ hệ thống cảm biến IoT theo dõi sát sao từng
            phút về nhiệt độ, độ ẩm, ánh sáng và sự hỗ trợ của trí tuệ nhân tạo
            (AI), mọi chỉ số sản xuất đều được tối ưu hóa, đảm bảo khả năng truy
            xuất nguồn gốc chính xác đến từng quả trứng khi đến tay người tiêu
            dùng.
          </p>
        </div>
      </div>

      <div className="relative aspect-[120/67] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container4}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 5"
          fill
          sizes="100vw"
        />
      </div>
      <div className="mx-auto flex w-full flex-col gap-2 p-4 text-center md:px-0 md:pb-8">
        <div className="flex flex-col">
          <p className="inline-block bg-[linear-gradient(to_top,#FFFFFF_0%,#FE7B2A_40%,#EF4444_60%)] bg-clip-text font-avo text-[30px] font-bold  uppercase text-transparent md:text-[60px]">
            03
          </p>
          <p className="font-avo text-2xl font-normal uppercase leading-7 text-[#028037] md:text-[36px] md:leading-[60px]">
            HỆ SINH THÁI THÔNG MINH
          </p>
          <p className="font-avo text-2xl font-normal uppercase leading-7 text-[#EF4444] md:text-[36px] md:leading-[60px]">
            VÀ PHÁT TRIỂN BỀN VỮNG
          </p>
        </div>
      </div>
      <div className="relative aspect-[2/1] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container5}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 6"
          fill
          sizes="100vw"
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">
          Mebi Farm thiết lập hệ thống kiểm soát an ninh sinh học khắt khe qua 4
          cấp độ, từ khu hành chính đến tận chuồng nuôi. Sức khỏe đàn gà được
          truy xuất nguồn gốc chặt chẽ ngay từ đời bố mẹ, trạm ấp cho đến quá
          trình vận chuyển. Gà được kiểm soát dịch bệnh nghiêm ngặt từ 1 ngày
          tuổi để đảm bảo sự đồng đều về thể chất.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Song song đó, nguồn thức ăn được lưu trữ hồ sơ truy xuất theo từng lô,
          còn nguồn nước uống được lọc qua hệ thống UF 100% và kiểm định định
          kỳ. Trong khâu chăm sóc, đơn vị áp dụng nguyên tắc một chiều, ghi chép
          nhật ký đầy đủ bởi đội ngũ nhân sự được đào tạo chuyên sâu về an toàn
          thực phẩm.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Đàn gà đẻ tại đây được chăm sóc trong không gian lý tưởng với nhiệt độ
          duy trì ổn định từ 26 – 28°C. Chúng được thưởng thức nguồn cám tươi
          sản xuất ngay trong ngày và uống nước lọc UF tinh khiết nhưng vẫn giữ
          trọn khoáng chất tự nhiên, giúp tối ưu hóa hàm lượng dinh dưỡng cho
          từng quả trứng.
        </p>
      </div>

      <div className="relative aspect-[180/133] w-full overflow-hidden bg-gradient-to-t from-white to-red-600">
        <Image
          src={appImages.blog7Container6}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 7"
          fill
          sizes="100vw"
        />
      </div>

      <div className="mx-auto flex w-full flex-col gap-2 px-4 py-4 text-justify text-sm leading-5 md:w-[640px] md:gap-4 md:px-0 md:py-8 md:text-base md:leading-6">
        <p className="font-normal text-[#0A0A0A]">
          Ngay sau khi gà đẻ, trứng sẽ được hệ thống tự động thu gom và chuyển
          thẳng về trung tâm xử lý, đóng gói. Toàn bộ trang trại được vận hành
          bởi các kỹ sư tự động hóa tài năng. Nhờ sự đầu tư này, hành trình của
          quả trứng từ lúc rời ổ đến khi lên kệ siêu thị hầu như không có sự can
          thiệp trực tiếp từ bàn tay con người, đảm bảo độ tinh khôi và an toàn
          cao nhất.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          Tại nhà máy, trứng được vận chuyển bằng băng tải, soi chiếu và phân
          loại chính xác qua thiết bị hiện đại từ Nhật Bản, sau đó đi qua hệ
          thống tia UV diệt khuẩn trước khi đóng gói. Toàn bộ quy trình vận hành
          đều tuân thủ nghiêm ngặt tiêu chuẩn ISO 22000:2018, áp dụng toàn diện
          cho tất cả các khâu: từ nuôi gà hậu bị, gà đẻ đến quản lý thức ăn,
          nước sạch và vật tư đầu vào.
        </p>
        <p className="font-normal text-[#0A0A0A]">
          “Một quả trứng an toàn phải an toàn ngay từ bên trong, bắt nguồn từ
          một đàn gà khỏe mạnh được nuôi dưỡng trong môi trường kiểm soát chặt
          chẽ về cả thức ăn và nguồn nước. Với chúng tôi, sự minh bạch trong
          truy xuất nguồn gốc từ trang trại đến bàn ăn chính là lời cam kết mạnh
          mẽ nhất để người tiêu dùng hoàn toàn yên tâm”, ông Ngà nhấn mạnh.
        </p>
      </div>

      <div className="mx-auto flex w-full flex-col gap-4 px-4 py-4 text-center md:w-[1220px] md:px-0 md:py-8">
        <p
          className="bg-clip-text font-avo text-base font-normal uppercase leading-6 text-transparent md:text-[36px] md:leading-[45px]"
          style={{
            backgroundImage:
              'linear-gradient(180deg, #EF4444 26.33%, #FE7B2A 98.87%)',
          }}
        >
          Với quy mô hơn 1,2 triệu gà đẻ trứng và 400.000 gà hậu bị được chăn
          nuôi theo mô hình khép kín, MebiFarm đặt mục tiêu cung ứng 375 triệu
          quả trứng mỗi năm, từng bước góp phần vào công cuộc xây dựng nông thôn
          mới của xã Sơn Mỹ, tỉnh Lâm Đồng.
        </p>
      </div>

      <div className="relative aspect-[16/7] w-full overflow-hidden">
        <Image
          src={appImages.blog7Container7}
          alt="Nơi gà được nghe nhạc, ở máy lạnh ăn thức ăn thuần chay - Hình 8"
          fill
          sizes="100vw"
        />
      </div>

      <Button
        className="shadow-xs m-4 flex w-[225px] gap-2 rounded-[8px] bg-[#F5F5F5] px-2 py-4 hover:bg-[#F5F5F5] md:hidden"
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

export default Content7
