'use client'

import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

const Content21 = () => {
  return (
    <div className="mt-[100px] flex flex-col">
      {/* image 1 */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Image
          src={appImages.blog21Banner}
          alt={'VCCI đồng bằnd sông Cửu Long'}
          fill
          priority
        />
      </div>

      <div
        style={{
          background:
            'linear-gradient(180deg, #FFDBEF -44.84%, #FFFFFF 47.51%, #FECACA 144.29%)',
        }}
        className="px-4 py-6 md:px-10 md:py-16"
      >
        <p className="font-bebas text-center text-sm leading-[100%] tracking-normal text-[#EE0F72] md:text-[40px]">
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
            alt="VCCI"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="absolute left-1/2 top-0 z-20 aspect-[16/2] w-full -translate-x-1/2 -translate-y-1/2">
          <Image
            src={appImages.blog21line}
            alt="Line"
            fill
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-8">
        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-8">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Thương trường vốn đòi hỏi sự quyết đoán lạnh lùng, nhưng với bà Lâm
            Thuý Ái, quản trị doanh nghiệp là sự giao thoa giữa một &quot;khung
            xương&quot; nguyên tắc và một &quot;trái tim&quot; thấu cảm.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Tại Mebi Farm, tiêu chuẩn được đẩy lên mức khắt khe nhất: từ khẩu
            phần ăn của đàn gà, môi trường nuôi đến hệ thống xử lý trứng và truy
            xuất nguồn gốc. Đó là phần kỷ luật và nguyên tắc mà doanh nghiệp
            kiên trì.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Thế nhưng, đằng sau những quy trình nghiêm ngặt ấy lại là một câu
            hỏi rất &quot;con người&quot;: Người tiêu dùng có thể tin vào quả
            trứng này hay không? Làm thế nào để tạo ra một quả trứng mà chính
            gia đình mình cũng muốn ăn mỗi ngày?.
          </p>
        </div>

        <div className="elative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9A8D4]">
            <span className="font-calistoga text-2xl font-bold text-[#EE0F72] md:text-3xl">
              01
            </span>
          </div>
          <p className="font-calistoga text-center text-2xl leading-[100%] tracking-normal text-[#EE0F72] md:text-[28px]">
            Khi “khung xương” kỷ luật
            <br /> được vận hành bởi “trái tim”
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-8">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Mebi Farm tạo dấu ấn với trứng gà hồng Pinky Egg, dòng trứng thuần
            chay thân thiện với sức khỏe và môi trường. Đàn gà mẹ được nuôi bằng
            khẩu phần không chứa đạm động vật, không kháng sinh, không hormone
            tăng trưởng trong hệ thống chuồng kín hiện đại nhập từ Nhật Bản và
            Trung Quốc.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Trứng sau thu hoạch được khử khuẩn bằng tia UV, phân loại tự và kiểm
            nghiệm định kỳ, bảo đảm đáp ứng các tiêu chuẩn an toàn thực phẩm
            quốc tế.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Trong cơn lốc của nền kinh tế thị trường, không ít doanh nghiệp trẻ
            đối mặt với áp lực tăng trưởng nhanh mà bỏ quên giá trị cốt lõi.
            Đứng trước những lựa chọn như giảm tiêu chuẩn để hạ giá thành hay mở
            rộng bằng mọi giá, bà Ái vẫn chọn con đường khó: Giữ chuẩn mực trước
            khi nghĩ đến quy mô.
          </p>
        </div>

        {/* image 3 */}
        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden lg:rounded-3xl">
            <Image
              src={appImages.blog21Container2}
              alt="VCCI đồng bằng sông Cửu Long"
              priority
              className="h-auto"
              width={900}
              height={400}
            />
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-8">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Đó cũng là lý do nữ doanh nhân này dành lời khuyên chân thành dành
            cho các bạn trẻ khởi nghiệp: &quot;Các bạn hãy xác định rõ những
            điều mình không bao giờ đánh đổi. Đó chính là bản sắc&quot;.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Sự kiên định đó của nữ doanh nhân, được lý giải là bắt nguồn từ hình
            ảnh những người phụ nữ Việt Nam âm thầm chăm lo từng bữa ăn gia đình
            mà bà hằng ngưỡng mộ. Với bà, thành công không chỉ nằm ở con số
            doanh thu, mà là khoảnh khắc người tiêu dùng nhìn thấy quả trứng
            hồng Pinky Egg và cảm thấy hoàn toàn yên tâm khi đặt lên bàn ăn cho
            con trẻ.
          </p>
        </div>

        <div className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9A8D4] shadow-sm">
            <span className="font-calistoga text-xl md:text-3xl font-bold text-[#EE0F72]">
              02
            </span>
          </div>
          <p className="font-calistoga text-center text-2xl font-normal leading-[120%] tracking-normal text-[#EE0F72] md:text-[28px]">
            “Cân bằng” là biết
            <br />
            ưu tiên từng giai đoạn
          </p>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-8">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Cũng như nhiều nữ lãnh đạo khác, bà Lâm Thuý Ái không tin vào một
            trạng thái &quot;cân bằng tuyệt đối&quot; giữa công việc và gia
            đình. Thay vì cố gắng giữ mọi thứ hoàn hảo một cách khiên cưỡng, bà
            chọn cách bình tĩnh chấp nhận từng giai đoạn: có lúc doanh nghiệp
            cần mình hơn, có lúc gia đình là ưu tiên số một.
          </p>
        </div>

        {/* image 4 */}
        <div className="relative flex w-full justify-center overflow-hidden">
          <Image
            src={appImages.blog21Container3}
            alt="VCCI đồng bằng sông Cửu Long"
            priority
            className="h-auto"
            width={420}
            height={550}
          />
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-8">
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Mỗi khi thị trường biến động, bà lại tìm về trang trại. Nhìn những
            quả trứng được tạo ra từ quy trình minh bạch, bà tìm lại được sự
            tỉnh táo chiến lược. Bởi, theo bà, nông nghiệp đã dạy bản thân rằng,
            những giá trị bền vững luôn cần thời gian để &quot;chín&quot;.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            “Chúng ta cần trí tuệ để quản trị, bản lĩnh để đối diện cạnh tranh
            và sự tử tế để không đánh mất lý do vì sao mình bắt đầu”, bà chia
            sẻ.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            Với kinh nghiệm nhiều năm trong quản trị, nhất là lĩnh vực nông
            nghiệp và thực phẩm, theo bà Ái, niềm tin của người tiêu dùng chính
            là tài sản lớn nhất của doanh nghiệp.
          </p>
          <p className="text-base font-normal leading-6 text-[#0A0A0A]">
            &quot;Hãy tin rằng những lựa chọn tử tế rồi sẽ tạo ra giá trị. Với
            tôi, niềm tin rằng mỗi sản phẩm làm ra đang góp phần làm cuộc sống
            tốt đẹp hơn vẫn là kim chỉ nam không bao giờ thay đổi&quot;, bà Ái
            đúc kết.
          </p>
          <p className="flex text-base font-bold leading-6 text-[#0A0A0A] md:justify-end">
            Xin cảm ơn bà!
          </p>
        </div>
      </div>
    </div>
  )
}

export default Content21
