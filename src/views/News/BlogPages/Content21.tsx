'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content21 = () => {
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
      {/* image 1 */}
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
          src={appImages.blog21Banner}
          alt={'Quả trứng của sự tử tế - Hình 1'}
          priority
          sizes="100vw"
          fill
        />
      </div>

      <div
        style={{
          background:
            'linear-gradient(180deg, #FFDBEF -44.84%, #FFFFFF 47.51%, #FECACA 144.29%)',
        }}
        className="flex h-full flex-col items-center justify-center px-4 py-6 md:px-10 md:py-20 lg:max-h-[300px]"
      >
        <p className="max-w-[1268px] text-center font-bebas text-sm tracking-normal text-[#EE0F72] md:text-[40px] md:leading-[50px]">
          “Tôi nghĩ phụ nữ có lợi thế tự nhiên là luôn đặt yếu tố an toàn và sự
          tử tế lên trước khi nghĩ đến quy mô. Với Pinky Egg, chúng tôi không
          chạy theo sản lượng đơn thuần. Sự thấu cảm với người tiêu dùng giúp
          chúng tôi hiểu rằng: Thực phẩm sạch phải là chuẩn mực, không phải là
          đặc quyền”
        </p>
      </div>

      <div className="relative w-full">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={appImages.blog21Container1}
            alt="Quả trứng của sự tử tế - Hình 2"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="absolute left-1/2 top-0 z-20 aspect-[1440/173] w-full -translate-x-1/2 -translate-y-1/2">
          <Image
            src={appImages.blog21line}
            alt="Quả trứng của sự tử tế - Hình 3"
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-8">
        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Thương trường vốn dĩ là nơi của những quyết định lạnh lùng và đầy lý
            trí, nhưng với bà Lâm Thúy Ái, quản trị doanh nghiệp lại là sự giao
            thoa tinh tế giữa một &quot;khung xương&quot; nguyên tắc và một
            &quot;trái tim&quot; thấu cảm.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Tại Mebi Farm, các tiêu chuẩn vận hành luôn được đẩy lên mức khắt
            khe nhất: từ khẩu phần dinh dưỡng của đàn gà, môi trường chăn nuôi
            cho đến hệ thống xử lý trứng và truy xuất nguồn gốc minh bạch. Đó
            chính là phần kỷ luật thép và những nguyên tắc bất biến mà doanh
            nghiệp luôn kiên trì theo đuổi.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Thế nhưng, đằng sau lớp quy trình nghiêm ngặt ấy lại là những trăn
            trở rất đỗi &quot;con người&quot;: Liệu người tiêu dùng có thể đặt
            trọn niềm tin vào quả trứng này hay không? Và làm thế nào để tạo ra
            một sản phẩm chất lượng mà chính gia đình mình cũng muốn thưởng thức
            mỗi ngày?
          </p>
        </div>

        <h2 className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9A8D4]">
            <span className="font-calistoga text-2xl font-bold text-[#EE0F72] md:text-3xl">
              01
            </span>
          </div>
          <span className="text-center font-calistoga text-2xl font-normal leading-8 tracking-normal text-[#EE0F72] md:text-4xl md:leading-[50px]">
            Khi “khung xương” kỷ luật
            <br /> được vận hành bởi “trái tim”
          </span>
        </h2>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Mebi Farm khẳng định vị thế với thương hiệu Pinky Egg - dòng trứng
            gà thuần chay, giải pháp thực phẩm thân thiện với sức khỏe và môi
            trường. Tại đây, đàn gà mẹ được nuôi dưỡng bằng chế độ ăn hoàn toàn
            không chứa đạm động vật, không kháng sinh và không hormone tăng
            trưởng, trong hệ thống chuồng kín hiện đại nhập khẩu trực tiếp từ
            Nhật Bản và Trung Quốc.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Trứng sau khi thu hoạch sẽ trải qua quy trình khử khuẩn bằng tia UV,
            phân loại tự động và kiểm nghiệm định kỳ nghiêm ngặt. Sự đầu tư bài
            bản này nhằm đảm bảo mỗi sản phẩm khi đến tay khách hàng đều đáp ứng
            trọn vẹn các tiêu chuẩn an toàn thực phẩm quốc tế.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Giữa &quot;cơn lốc&quot; của nền kinh tế thị trường, khi nhiều doanh
            nghiệp trẻ bị cuốn vào áp lực tăng trưởng nhanh mà bỏ quên giá trị
            cốt lõi, bà Ái vẫn kiên định với một hướng đi riêng. Đứng trước sự
            lựa chọn giữa việc hạ chuẩn để giảm giá thành hay mở rộng quy mô
            bằng mọi giá, bà quyết chọn con đường khó: Ưu tiên giữ vững chuẩn
            mực trước khi nghĩ đến chuyện lớn mạnh.
          </p>
        </div>

        {/* image 3 */}
        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden lg:rounded-3xl">
            <Image
              src={appImages.blog21Container2}
              alt="Quả trứng của sự tử tế - Hình 4"
              className="h-auto"
              width={900}
              height={400}
              sizes="100vw"
            />
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Đó cũng chính là lý do nữ doanh nhân luôn dành lời khuyên chân thành
            cho các bạn trẻ khởi nghiệp: &quot;Các bạn hãy xác định rõ những
            điều mình không bao giờ đánh đổi. Đó chính là bản sắc&quot;.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Sự kiên định ấy bắt nguồn từ sự ngưỡng mộ sâu sắc của bà dành cho
            những người phụ nữ Việt Nam - những người luôn âm thầm, tỉ mỉ chăm
            lo cho từng bữa ăn gia đình. Với bà, thành công không chỉ được đo
            đếm bằng những con số doanh thu, mà hiện hữu trong khoảnh khắc người
            tiêu dùng nhìn thấy quả trứng hồng Pinky Egg và cảm thấy hoàn toàn
            an tâm khi đặt lên bàn ăn cho con trẻ.
          </p>
        </div>

        <h2 className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9A8D4] shadow-sm">
            <span className="font-calistoga text-xl font-bold text-[#EE0F72] md:text-3xl">
              02
            </span>
          </div>
          <span className="text-center font-calistoga text-2xl font-normal leading-8 tracking-normal text-[#EE0F72] md:text-4xl md:leading-[50px]">
            “Cân bằng” là biết
            <br />
            ưu tiên từng giai đoạn
          </span>
        </h2>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Cũng như nhiều nữ lãnh đạo khác, bà Lâm Thúy Ái không tin vào một
            trạng thái &quot;cân bằng tuyệt đối&quot; giữa công việc và gia
            đình. Thay vì cố gắng gồng gánh để mọi thứ trở nên hoàn hảo một cách
            khiên cưỡng, bà chọn cách bình tĩnh chấp nhận sự ưu tiên theo từng
            giai đoạn: có những lúc doanh nghiệp cần bà hơn, và cũng có lúc gia
            đình chính là ưu tiên số một.
          </p>
        </div>

        {/* image 4 */}
        <div className="relative flex w-full justify-center overflow-hidden">
          <Image
            src={appImages.blog21Container3}
            alt="Quả trứng của sự tử tế - Hình 5"
            className="h-auto"
            width={420}
            height={550}
            sizes="100vw"
          />
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Mỗi khi thị trường biến động, bà lại tìm về với trang trại. Nhìn
            những quả trứng được tạo ra từ quy trình minh bạch, bà tìm lại được
            sự tỉnh táo trong chiến lược. Bởi với bà, nông nghiệp đã dạy rằng
            những giá trị bền vững luôn cần thời gian để &quot;chín&quot;.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            “Chúng ta cần trí tuệ để quản trị, bản lĩnh để đối diện cạnh tranh
            và sự tử tế để không đánh mất lý do vì sao mình bắt đầu”, bà chia
            sẻ.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Với kinh nghiệm nhiều năm trong quản trị, đặc biệt là lĩnh vực nông
            nghiệp thực phẩm, bà Ái khẳng định niềm tin của người tiêu dùng
            chính là tài sản lớn nhất của doanh nghiệp.
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Bà đúc kết: &quot;Hãy tin rằng những lựa chọn tử tế rồi sẽ tạo ra
            giá trị. Với tôi, niềm tin rằng mỗi sản phẩm làm ra đang góp phần
            làm cuộc sống tốt đẹp hơn vẫn luôn là kim chỉ nam không bao giờ thay
            đổi&quot;.
          </p>
          <p className="flex justify-end text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Xin cảm ơn bà!
          </p>
        </div>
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

export default Content21
