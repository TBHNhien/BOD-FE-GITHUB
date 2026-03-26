'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content9 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.banenr9blog.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div>
        <h1 className="text-[40px] font-black uppercase">
          LAN TOẢ HỢP TÁC - NÂNG TẦM GIÁ TRỊ TRỨNG VIỆT
        </h1>
        <div className="flex items-center gap-4 py-4">
          <div className="flex items-center gap-2">
            <Image
              src={appImages.iconCalendarDays}
              alt="Lan toả hợp tác - nâng tầm trứng Việt"
              width={20}
              height={20}
            />
            <span className="text-sm text-[#737373]">Tháng 8 27, 2025</span>
          </div>
          <div className="flex items-center gap-2">
            <Image src={appImages.iconUser} alt="role" width={20} height={20} />
            <span className="text-sm text-[#737373]">Admin</span>
          </div>
        </div>

        {/* container 1 */}
        <div className="flex w-full border-t border-[#E5E5E5] py-4">
          <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A] md:text-[16px] md:leading-[24px]">
            Sáng 9/10, tại Triển lãm Vietstock 2025, ông Nguyễn Thanh Sơn – Chủ
            tịch Hiệp hội Gia cầm Việt Nam (VPA) cùng đoàn lãnh đạo Hiệp hội đã
            có chuyến tham quan các gian hàng tiêu biểu của ngành chăn nuôi Việt
            Nam, nhân dịp Ngày Trứng thế giới (World Egg Day).
          </p>
        </div>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px]">
          <Image
            src={appImages.blog9Container1.src}
            alt="Hình 1. Lãnh đạo VPA đến thăm gian hàng gian trưng bày trứng
              Pinky của Mebi Farm"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
          <div className="flex items-center justify-center pt-4 italic">
            <span className="text-sm text-[#0A0A0A]">
              Hình 1. Lãnh đạo VPA đến thăm gian hàng gian trưng bày trứng
              Pinky của Mebi Farm. Ảnh: Vũ Mưa
            </span>
          </div>
        </div>

        <div className="flex w-full py-4">
          <p className="text-[14px] font-normal leading-[22px] text-[#0A0A0A]">
            Chủ tịch VPA Nguyễn Thanh Sơn đã ghé thăm nhiều gian hàng của các
            doanh nghiệp trong ngành, đặc biệt là gian trưng bày trứng Pinky
            của Mebi Farm – thương hiệu tiên phong trong lĩnh vực chăn nuôi gà
            đẻ trứng công nghệ cao theo mô hình xanh – tuần hoàn – khép kín.
          </p>
        </div>

        {/* container 2 */}
        <div className="flex w-full justify-center p-4">
          <p className="text-[20px] font-bold leading-[22px] text-[#EB5E25]">
            TRỨNG - THỰC PHẨM HOÀN HẢO CẦN ĐƯỢC NHÌN ĐÚNG GIÁ TRỊ
          </p>
        </div>

        <div className="flex flex-col gap-6 py-4 md:flex-row md:items-center">
          <div className="flex flex-col gap-4">
            <p className="text-base leading-[22px] text-[#0A0A0A]">
              Phát biểu tại Vietstock 2025, Chủ tịch Nguyễn Thanh Sơn chia sẻ:
              “Điều quan trọng nhất để thúc đẩy phát triển ngành trứng Việt Nam
              là nâng mức tiêu thụ trứng trên đầu người. Bởi trứng không chỉ là
              sản phẩm dinh dưỡng tuyệt vời, mà còn là thực phẩm an toàn, dễ chế
              biến, phù hợp với mọi lứa tuổi và mọi tầng lớp xã hội”.
            </p>
            <p className="text-base leading-[22px] text-[#0A0A0A]">
              Theo ông Sơn, mỗi quả trứng là một “kỳ quan dinh dưỡng tự nhiên”,
              chứa đầy đủ protein chất lượng cao, các axit amin thiết yếu,
              Vitamin A, D, E, B12 cùng khoáng chất như sắt, kẽm và choline –
              những dưỡng chất thiết yếu cho phát triển thể chất và trí tuệ. Với
              giá thành hợp lý, trứng là thực phẩm có giá trị dinh dưỡng trên
              chi phí cao nhất trong nhóm protein động vật, đặc biệt quan trọng
              trong khẩu phần của học sinh, người lao động và người cao tuổi.
              Cũng theo ông Sơn cũng, trong bối cảnh người tiêu dùng ngày càng
              quan tâm đến sức khỏe và an toàn thực phẩm, ngành trứng Việt Nam
              cần hướng đến chất lượng – minh bạch – bền vững, thay vì chỉ tập
              trung vào sản lượng.
            </p>
            <p className="text-base italic leading-[22px] text-[#0A0A0A]">
              “Mỗi quả trứng đến tay người tiêu dùng cần được coi là một cam kết
              về an toàn, trách nhiệm và niềm tin,” ông Sơn nhấn mạnh.
            </p>
          </div>
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] md:w-[432px]">
            <Image
              src={appImages.blog9Container2}
              alt="Hình 2. Trứng gà hồng Pinky Egg của Mebi Farm được giới thiệu
                tại triển lãm Vietstock 2025."
              width={432}
              height={324}
              className="h-[324] w-full object-cover"
            />
            <div className="flex items-center justify-center pt-4 text-center italic">
              <span className="text-sm text-[#0A0A0A]">
                Hình 2. Trứng gà hồng Pinky Egg của Mebi Farm được giới thiệu
                tại triển lãm Vietstock 2025. Ảnh: Nguyễn Thủy.
              </span>
            </div>
          </div>
        </div>

        {/* container 3 */}
        <div className="flex w-full justify-center p-4">
          <p className="text-[20px] font-bold leading-[22px] text-[#EB5E25]">
            MEBIFARM - BIỂU TƯỢNG CỦA NÔNG NGHIỆP XANH, TUẦN HOÀN VÀ MINH BẠCH
          </p>
        </div>

        <div className="flex flex-col gap-6 pt-4 md:flex-row md:items-center">
          <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] md:w-[427px]">
            <Image
              src={appImages.blog9Container3}
              alt="Hình 3. Khách hàng hào hứng với dòng sản phẩm Pinky Egg"
              width={427}
              height={461}
              className="h-auto w-full object-cover"
            />
            <div className="flex items-center justify-center pt-4 italic">
              <span className="text-sm text-[#0A0A0A]">
                Hình 3. Khách hàng hào hứng với dòng sản phẩm Pinky Egg.
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-base leading-[22px] text-[#0A0A0A]">
              Tại gian hàng của Mebi Farm, ông Sơn và các đơn vị thành viên,
              khách tham quan đã rất ấn tượng với dòng sản phẩm trứng gà hồng
              thuần chay Pinky Egg, biểu tượng cho hướng đi “ăn sạch – sống xanh
              – tiêu dùng có trách nhiệm. Sản phẩm được sản xuất từ đàn gà ăn
              khẩu phần chay hoàn toàn (không đạm động vật, không kháng sinh,
              không hormone tăng trưởng), uống nước siêu lọc UF và được nuôi
              trong chuồng lạnh khép kín 26 – 28°C. Trứng Pinky có vỏ dày, lòng
              đỏ dẻo, lòng trắng sánh, vị béo thanh tự nhiên, đạt tiêu chuẩn an
              toàn vi sinh, có thể ăn sống theo phong cách Nhật Bản.
            </p>
            <p className="text-base leading-[22px] text-[#0A0A0A]">
              “Tôi thật sự ấn tượng với trứng Pinky. Đây là sản phẩm thể hiện xu
              hướng sản xuất hiện đại, minh bạch và nhân văn. Mebi Farm đã chứng
              minh rằng chăn nuôi xanh và an toàn hoàn toàn có thể trở thành
              hướng đi chuẩn mực cho ngành gia cầm Việt Nam”, ông Sơn bày tỏ.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 py-4">
          <p className="text-base leading-[22px] text-[#0A0A0A]">
            Hiện Mebi Farm vận hành nông trại sinh thái công nghệ cao hơn 70 ha
            tại Bình Thuận (nay là tỉnh Lâm Đồng), với quy mô 1,2 triệu gà đẻ và
            400.000 gà hậu bị, áp dụng công nghệ Nhật Bản trong quản lý chuồng
            lạnh, dây chuyền xử lý trứng Nabel và hệ thống truy xuất nguồn gốc
            theo thời gian thực.
          </p>
          <p className="text-base leading-[22px] text-[#0A0A0A]">
            “Mục tiêu của chúng tôi là phát triển Mebi Farm thành mô hình nông
            nghiệp minh bạch – tuần hoàn – bền vững, nơi mỗi quả trứng là một
            câu chuyện về sự tử tế và công nghệ Việt Nam vươn tầm quốc tế”, ông
            Long khẳng định.
          </p>
        </div>

        {/* container 4 */}
        <div className="flex w-full justify-center p-4">
          <p className="text-[20px] font-bold leading-[22px] text-[#EB5E25]">
            HỢP TÁC NÂNG TẦM GIÁ TRỊ TRỨNG VIỆT
          </p>
        </div>

        <div className="relative w-full shrink-0 overflow-hidden rounded-[5px] py-4">
          <Image
            src={appImages.blog9Container4}
            alt="Hình 4. Sản phẩm trứng gà của MEBI FARM"
            width={427}
            height={461}
            className="h-auto w-full object-cover"
          />
          <div className="flex items-center justify-center pt-4 italic">
            <span className="text-sm text-[#0A0A0A]">
              Hình 4. Sản phẩm trứng gà của MEBI FARM.
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 pb-2">
          <p className="text-base leading-[22px] text-[#0A0A0A]">
            Chuyến thăm gian hàng Mebi Farm của ông Nguyễn Thanh Sơn được xem là
            sự ghi nhận đối với nỗ lực đổi mới và tiên phong của doanh nghiệp
            Việt trong việc nâng cao tiêu chuẩn sản xuất trứng sạch, minh bạch
          </p>
          <p className="text-base leading-[22px] text-[#0A0A0A]">
            Tại buổi gặp, ông Sơn cũng trân trọng mời Mebi Farm tham gia chương
            trình “Trứng học đường” do Hiệp hội Gia cầm Việt Nam khởi xướng,
            hướng tới việc đưa nguồn trứng sạch, an toàn và giàu dinh dưỡng đến
            học sinh các trường tiểu học, trung học trên cả nước. “Với nền tảng
            công nghệ hiện đại và triết lý nhân văn, Mebi Farm hoàn toàn có thể
            trở thành đối tác tiêu biểu của chương trình, góp phần nuôi dưỡng
            thế hệ tương lai khỏe mạnh và năng động”, ông Sơn bày tỏ.
          </p>
          <p className="text-base leading-[22px] text-[#0A0A0A]">
            Việc kết nối, gặp gỡ giữa VPA và các doanh nghiệp như Mebi Farm là
            một trong những hoạt động được Hiệp hội đẩy mạnh. Đây cũng là minh
            chứng cho tinh thần hợp tác và khát vọng nâng tầm sản phẩm gia cầm
            Việt.
          </p>
        </div>

        {/* container 5 */}
        <div className="my-4 border-y border-[#EB5E25] p-6 text-center">
          <p className="text-[20px] font-bold italic text-[#EB5E25]">
            Vừa qua, Mebi Farm và San Hà ký đã kết hợp tác phân phối trứng gà
            hồng Pinky Egg. Theo thỏa thuận, Pinky Egg sẽ chính thức được phân
            phối trong hệ thống San Hà Foodstore, mở rộng kênh tiêu thụ cho dòng
            sản phẩm trứng thuần chay không kháng sinh, không hormone, được sản
            xuất theo chuỗi khép kín chuẩn Nhật Bản, đạt chứng nhận ISO 22000 và
            HACCP. Việc hợp tác giữa hai bên nhằm mở rộng kênh tiêu thụ sản phẩm
            trứng an toàn, có thể truy xuất nguồn gốc rõ ràng. 
          </p>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content9
