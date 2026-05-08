'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content11 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 11);
    setSuggestedBlogs(randomData);
  }, []);  
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog11.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
        <h1 className="text-[20px] font-extrabold leading-7 text-[#0A0A0A] md:text-[36px] md:leading-10">
          Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn
        </h1>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={20}
              height={20}
              className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
            />
            <span className="text-xs md:text-sm text-[#737373]">Tháng 8 27, 2025</span>
          </div>
          <div className="flex items-center gap-1">
            <Image 
              src={appImages.iconUser} 
              alt="role"
              width={20}
              height={20}
              className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
            />
            <span className="text-xs md:text-sm text-[#737373]">Admin</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 text-justify shadow-sm md:gap-8 md:p-8">
        {/* content 1 */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-col gap-4">
            <Image
              src={appImages.image1Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 1"
              width={364}
              height={340}
              priority
            />
            <p className="whitespace-pre-line text-center text-xs italic leading-5 md:text-sm">
              {`Bà Lâm Thuý Ái\n Tổng Giám đốc Công ty CP Mebi Farm`}
            </p>
          </div>
        </div>

        {/* content 2 */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="relative rounded-lg border-2 border-dashed border-[#EB5E25] p-6">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-white text-[#EB5E25]">
              <Image
                src={appImages.iconQuote1Blog11}
                alt="Quote"
                width={34}
                height={23}
              />
            </div>

            <p className="text-center text-base font-bold italic leading-6 text-[#EB5E25] md:text-xl md:leading-7">
              Quy trình chăn nuôi công nghệ cao sẽ tạo ra một quả trứng khác
              biệt và an toàn
            </p>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white text-[#EB5E25]">
              <Image
                src={appImages.iconQuote2Blog11}
                alt="Quote"
                width={34}
                height={23}
              />
            </div>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Gặp lại chúng tôi với ánh mắt lấp lánh niềm vui và sự phấn khởi khó
            tả, bà Lâm Thúy Ái - Tổng Giám đốc Công ty CP Mebi Farm hào hứng
            &quot;khoe&quot; ngay:{' '}
            <span className="font-bold italic text-[#EB5E25]">
              “Mebi Farm “có trứng” phục vụ người tiêu dùng rồi”.
            </span>
            .
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Nếu biết bà Lâm Thúy Ái từng đau đáu khát vọng xây dựng một trang
            trại chăn nuôi tuần hoàn công nghệ cao từ hơn 5 năm trước, mới hiểu
            rằng đây không chỉ đơn thuần là niềm vui, mà còn là niềm tự hào mãnh
            liệt khi giấc mơ lớn đã trở thành hiện thực.
          </p>
        </div>

        {/* content 3 */}
        <div className="flex flex-col items-center gap-4">
          <Image
            src={appImages.image2Blog11}
            alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 2"
            width={576}
            height={500}
            priority
          />
          <p className="text-center text-xs italic leading-5 md:text-sm">
            Trò chuyện cùng bà Lâm Thuý Ái
          </p>
        </div>

        {/* content 4 */}
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Tháng trước, khi bàn về vấn nạn thực phẩm bẩn và không rõ nguồn gốc
            - vấn đề đang gây nhức nhối trong dư luận, bà Ái tâm sự:
          </p>
          <div className="border-y border-[#EB5E25] p-6 text-base font-bold italic leading-6 text-[#EB5E25] md:text-xl md:leading-7">
            <p className="text-center">
              Khi kinh tế phát triển, ý thức người dân ngày càng cao. Nhà sản
              xuất giờ đây không chỉ cần tạo ra sản phẩm ngon mà còn phải
              ‘lành’, nghĩa là vừa đảm bảo an toàn, vừa tối ưu hóa giá trị dinh
              dưỡng cho sức khỏe. Nhận thức rõ điều này, từ gần mười năm trước,
              tôi đã ấp ủ giấc mơ về một dòng sản phẩm thực sự sạch và lành.
            </p>
          </div>
        </div>

        {/* content 5 */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              Riêng về trứng, đây là món khoái khẩu mà chồng con tôi có thể ăn
              mỗi ngày. Thế nhưng, lo ngại trước những lời cảnh báo rằng ăn
              nhiều trứng có hại cho gan và gây vàng da, tôi thường xuyên ‘càu
              nhàu’ ngăn cản họ.
            </p>
            <p>
              Khi không thuyết phục được gia đình, tôi bắt đầu tự đặt câu hỏi:
              ‘Tại sao ở nước ngoài, trứng được xem là thực phẩm thiết yếu, giàu
              dinh dưỡng và có thể ăn hằng ngày? Tại sao một người phương Tây
              tiêu thụ hàng trăm quả trứng mỗi năm, trong khi người Việt chỉ
              dùng vài chục quả?’.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image3Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 3"
              width={576}
              height={384}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Hành trình chinh phục ước mơ
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              Chưa kể, khái niệm trứng sạch, an toàn thực chất còn sâu xa hơn
              nhiều so với quan niệm trứng gà đẻ tự nhiên là đảm bảo.
            </p>
            <p>
              Để giải đáp những thắc mắc đó, năm 2016, tôi đã thực hiện chuyến
              hành trình qua Mỹ và các quốc gia châu Âu như{' '}
              <span className="font-bold text-[#EB5E25]">
                Ý, Bỉ, Hà Lan, Pháp, Đức, Đan Mạch, cùng Nhật Bản, Đài Loan,
                Thái Lan, Singapore...
              </span>{' '}
              Chuyến đi giúp tôi tìm hiểu vì sao họ tiêu thụ trứng nhiều đến thế
              và cách họ làm nông nghiệp để tạo ra những quả trứng vừa dồi dào
              dinh dưỡng, vừa tuyệt đối an toàn.”
            </p>
          </div>
        </div>

        {/* content 6 */}
        <div className="flex flex-col items-center gap-4">
          <Image
            src={appImages.image4Blog11}
            alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 4"
            width={576}
            height={300}
            priority
          />
          <p className="text-center text-xs italic leading-5 md:text-sm">
            Bà Lâm Thuý Ái có hơn 20 năm kinh nghiệm quản trị Doanh nghiệp
          </p>
        </div>

        {/* content 7 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Bà đã học hỏi được gì và triển khai ra sao từ những chuyến đi đó?
          </h3>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            Dù đi nhiều nơi,{' '}
            <span className="font-bold text-[#EB5E25]">
              không phải mô hình nào cũng khiến tôi tâm đắc.
            </span>{' '}
            Tại Ý, họ sấy khô phân gà, nén lại rồi xuất khẩu sang các nước đang
            phát triển làm phân bón, nhưng cách làm này không làm tôi thấy
            thuyết phục. Sang Hà Lan, tôi tiếp cận với mô hình nông nghiệp tuần
            hoàn rất hiện đại, song quy mô đàn gà quá nhỏ nên chưa thực sự phù
            hợp để học tập.
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Phải đến khi đặt chân tới Nhật Bản, tôi mới thực sự ngỡ ngàng trước
            một trang trại 2 triệu con nằm ngay giữa lòng thành phố. Họ vận hành
            theo{' '}
            <span className="font-bold text-[#EB5E25]">
              quy trình khép kín, kiểm soát dịch bệnh nghiêm ngặt
            </span>
            . Phân gà được xử lý triệt để để bón lúa và rau sạch, sau đó toàn bộ
            gạo, rau, trứng cùng các sản phẩm chế biến từ trứng được phân phối
            trực tiếp qua hệ thống cửa hàng riêng. Chứng kiến cảnh họ xay lúa và
            làm bánh ngay tại trang trại, tôi đã phải thốt lên: “Wow! Đây chính
            là mô hình tôi hằng tìm kiếm!”
          </p>
        </div>

        {/* content 8 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Mọi kế hoạch sau đó có diễn ra suôn sẻ không, thưa bà?
          </h3>
          <div className="flex flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              Trở về nước, tôi quyết tâm xây dựng quy trình chăn nuôi tuần hoàn
              theo chuẩn Nhật Bản:{' '}
              <span className="font-bold text-[#EB5E25]">
                thiết kế xanh, đáp ứng tiêu chuẩn ESG (Môi trường - Xã hội -
                Quản trị), vận hành bằng công nghệ quản lý thông minh và khép
                kín
              </span>
              . Tôi mong muốn biến Mebi Farm thành một hình mẫu của ngành chăn
              nuôi gà đẻ an toàn, có truy xuất nguồn gốc, nơi vật nuôi được
              hưởng phúc lợi và sống hạnh phúc trong một hệ sinh thái bền vững.
            </p>
            <p>
              Tất nhiên, thách thức là không nhỏ. Việc vận hành trang trại công
              nghệ cao{' '}
              <span className="font-bold text-[#EB5E25]">
                đòi hỏi sự đầu tư bài bản
              </span>{' '}
              từ gốc, kiến thức sâu rộng về chăn nuôi, thực phẩm và trên hết là
              sự kiên định, dám tiên phong đối mặt với rủi ro.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image5Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 5"
              priority
              width={576}
              height={384}
            />
            <p className="text-center text-xs italic md:text-sm">
              Bà Lâm Thuý Ái tìm hiểu về thiết bị hiện đại
            </p>
          </div>

          <div className="flex flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              Khâu đầu tiên là tìm quỹ đất. Tôi may mắn mua được khu đất 72 ha
              tại Bình Thuận khá nhanh chóng, nhưng thủ tục pháp lý mới là bài
              toán nan giải. Nếu đứng tên cá nhân thì rất nhanh, nhưng vì muốn
              xây dựng theo mô hình công ty chăn nuôi chuyên nghiệp của Nhật
              Bản, tôi phải{' '}
              <span className="font-bold text-[#EB5E25]">
                kiên trì ròng rã suốt 3 năm
              </span>{' '}
              để hoàn tất thủ tục thành lập Công ty CP Mebi Farm và xin cấp phép
              dự án.
            </p>
            <p>
              Tiếp đến là thủ tục xây dựng. Dù khó khăn hơn nhiều so với quy mô
              hộ gia đình, nhưng chính{' '}
              <span className="font-bold text-[#EB5E25]">
                sự kiên trì và tâm huyết
              </span>{' '}
              của tôi đã thuyết phục được các cấp quản lý tại địa phương.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image6Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 6"
              priority
              width={576}
              height={324}
            />
            <p className="text-center text-xs italic md:text-sm">
              Đích thân bà đứng ra giới thiệu về sản phẩm cho khách hàng
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            Họ đã tận tình hướng dẫn tôi hoàn thiện pháp lý, thậm chí cấp phép
            quy hoạch 1/500 tương đương một khu công nghiệp. Nhờ đó, Mebi Farm
            hiện nay{' '}
            <span className="font-bold text-[#EB5E25]">
              có đầy đủ các phân khu chức năng
            </span>{' '}
            của một trang trại chăn nuôi đạt chuẩn quốc tế.
          </p>
        </div>

        {/* content 9 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Bà vừa nhắc đến &quot;phúc lợi sống hạnh phúc&quot; cho vật nuôi -
            một khái niệm nghe khá mới mẻ trong ngành chăn nuôi tại Việt Nam,
            thưa bà?
          </h3>
          <div className="flex flex-col items-center gap-4 ">
            <Image
              src={appImages.image7Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 7"
              width={576}
              height={343}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng <br /> công nghệ
              cao
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>
              Thực tế, đây không phải khái niệm mới mà đã được các quốc gia tiên
              tiến áp dụng từ lâu. Tại Mebi Farm, chúng tôi{' '}
              <span className="font-bold text-[#EB5E25]">
                thiết lập riêng một trạm sản xuất thức ăn hoàn chỉnh
              </span>{' '}
              để kiểm soát tuyệt đối chất lượng đầu vào, từ đó đảm bảo hàm lượng
              dinh dưỡng cao nhất cho từng quả trứng.
            </p>
            <p>
              Trên diện tích 70 ha, hệ thống nông trại của chúng tôi{' '}
              <span className="font-bold text-[#EB5E25]">
                nuôi dưỡng 1,2 triệu con gà đẻ và 400.000 con gà hậu bị.
              </span>{' '}
              oàn bộ hạ tầng từ chuồng trại, hệ thống đóng gói đến xử lý chất
              thải đều được đầu tư bài bản, đồng bộ với thiết bị từ các tập đoàn
              hàng đầu thế giới như Hytem, Nabel (Nhật Bản), Big Herdsman (Trung
              Quốc) và vận hành hoàn toàn bằng công nghệ AI.
            </p>
            <p>
              Đàn gà tại đây được sống trong{' '}
              <span className="font-bold text-[#EB5E25]">
                môi trường trong lành, mát mẻ và tận hưởng nguồn dinh dưỡng cao
                cấp
              </span>{' '}
              : cám tươi sản xuất trong ngày, bắp, đậu nành, cám gạo, cà rốt,
              hoa vạn thọ, hoa hướng dương và uống nước lọc UF giữ khoáng. Nhờ
              chế độ ăn giàu axit amin này, lòng đỏ trứng không chỉ có màu vàng
              ươm đẹp mắt mà còn thơm ngon với chất lượng đồng nhất.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image8Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 8"
              width={576}
              height={383}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Thăm quan nông trại Mebi Farm
            </p>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Đặc biệt, mỗi dãy chuồng đều có khẩu phần dinh dưỡng riêng biệt để
            tạo ra các dòng sản phẩm chuyên biệt như: trứng Omega, trứng DHA,
            trứng thảo dược, hay trứng dành riêng cho người tập gym, người tiểu
            đường... Toàn bộ trứng đều qua{' '}
            <span className="font-bold text-[#EB5E25]">
              hệ thống soi quét tự động để kiểm định chất lượng
            </span>
            . Chúng tôi cam kết tuyệt đối không sử dụng đạm động vật như bột
            xương, bột cá hay bột thịt trong chăn nuôi.
          </p>
        </div>

        {/* content 10 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Tâm lý người dùng hiện nay thường ít quan tâm đến quy trình mà chủ
            yếu so sánh về giá thành. Với mức giá cao, bà có lo ngại về đầu ra
            cho sản phẩm không?
          </h3>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Đó chính là{' '}
            <span className="font-bold text-[#EB5E25]">
              thách thức lớn nhất của những người làm thực phẩm sạch
            </span>
            . Hiện tại, trứng Mebi Farm có giá khoảng 7.000 đồng/quả, gần gấp
            đôi thị trường. Nhiều người khuyên tôi nên hạ giá để dễ bán, nhưng
            tôi từ chối vì chất lượng không thể đánh đồng qua giá cả.
          </p>

          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image9Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 9"
              priority
              width={576}
              height={345}
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Trứng gà Pinky Egg
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            Khi chưa hiểu hết quy trình khắt khe để{' '}
            <span className="font-bold text-[#EB5E25]">
              tạo ra một sản phẩm ngon, bổ và an toàn,
            </span>{' '}
            người tiêu dùng thường ưu tiên giá rẻ. Nhưng tôi tin khi đã hiểu rõ
            những giá trị dinh dưỡng và chi phí khổng lồ để “nuôi” ra một quả
            trứng sạch đúng nghĩa, khách hàng sẽ thay đổi lựa chọn. Thật mâu
            thuẫn khi một thùng bia hơn 200 ngàn đồng dù không tốt cho sức khỏe
            vẫn có người sẵn lòng mua, trong khi một chục trứng gà 70 ngàn đồng
            đầy bổ dưỡng lại khiến nhiều người đắn đo. Một người tiêu dùng thông
            minh chắc chắn sẽ biết đâu là khoản đầu tư xứng đáng.
          </p>
        </div>

        {/* content 11 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Nếu gói gọn về ưu điểm và sự khác biệt lớn nhất giữa trứng gà Mebi
            Farm với các dòng trứng sạch khác hiện nay, bà sẽ nói gì?
          </h3>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Ưu điểm vượt trội nhất chính là{' '}
            <span className="font-bold text-[#EB5E25]">
              độ an toàn tuyệt đối
            </span>
            : khách hàng có thể đập ngay quả trứng sống trộn vào cơm ăn trực
            tiếp mà không cần nấu chín, vẫn hoàn toàn yên tâm về vệ sinh. Nếu
            chế biến ốp la, bạn sẽ cảm nhận rõ hương vị thơm bùi đặc trưng, khác
            biệt hoàn toàn so với trứng thông thường.
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Sau cùng, đó là sự minh bạch. Việc{' '}
            <span className="font-bold text-[#EB5E25]">
              truy xuất nguồn gốc và kiểm soát chất lượng rõ ràng
            </span>{' '}
            giúp người tiêu dùng làm chủ bữa ăn, biết chính xác mình đang nạp gì
            vào cơ thể để điều chỉnh khẩu phần một cách khoa học nhất.
          </p>
        </div>

        {/* content 12 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Nghe tin vui là trứng gà Mebi Farm đã có đơn hàng xuất khẩu nhưng
            nghe nói bà vẫn muốn ưu tiên cho người dùng trong nước, vì sao?
          </h3>
          <div className="flex flex-col items-center gap-4 md:flex-row">
            <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
              <p>
                Đúng là hiện tại, tôi đã có hai đơn hàng xuất khẩu trứng sang
                Singapore nhưng mong muốn của tôi làm ra quả trứng ngon nhất
                phải{' '}
                <span className="font-bold text-[#EB5E25]">
                  dành cho người Việt, cho người dân tiêu dùng trong nước
                </span>{' '}
                trước mới tính đến xuất khẩu.
              </p>
              <p>
                Tư duy này được tôi ý thức từ khi bắt đầu kinh doanh sản xuất
                thuốc thú y. Khi làm ra sản phẩm tốt Đúng là hiện tại, tôi đã có
                hai đơn hàng xuất khẩu trứng sang Singapore nhưng mong muốn của
                tôi làm ra{' '}
                <span className="font-bold text-[#EB5E25]">
                  quả trứng ngon nhất phải dành cho người Việt, cho người dân
                  tiêu dùng trong nước
                </span>{' '}
                trước mới tính đến xuất khẩu, điều đầu tiên tôi nghĩ đến là phải
                phân phối và bán cho người dùng  trong nước. Vì không có lý do
                gì, sản phẩm mình làm tốt nhất, tâm huyết nhất, an toàn nhất mà
                lại xuất khẩu, trong khi người dân trong nước không được dùng mà
                phải mua sản phẩm nhập khẩu từ nước ngoài.
              </p>
              <p>
                Tư duy này xuất phát từ câu chuyện của chồng tôi. Hồi nhỏ, mỗi
                khi trong vườn có trái cây nào ngon nhất, mẹ chồng tôi đều cất
                dể dành bán.
              </p>
            </div>
            <div className="flex flex-1 flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
              <div className="flex flex-col items-center gap-4">
                <Image
                  src={appImages.image10Blog11}
                  width={280}
                  height={382}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 10"
                  priority
                />
                <p className="text-center text-xs italic leading-5 md:text-sm">
                  Doanh nhân Lâm Thuý Ái
                </p>
              </div>

              <p>
                Biết vậy, ông xã tôi luôn “lén” lấy trái ngon ăn trước. Mẹ chồng
                hỏi tại sao, chồng tôi nói:{' '}
                <span className="font-bold italic text-[#EB5E25]">
                  “Mình trồng trọt khổ cực lắm mới có trái ngon, sao mẹ không để
                  cho con cái gia đình ăn mà lại cho ăn những trái dở?”.
                </span>
              </p>
              <p>
                Liên tưởng đến người Nhật, họ cũng có quan niệm cái gì ngon
                nhất, tốt nhất sẽ ưu tiên người tiêu dùng trong nội địa chứ
                không đem đi xuất khẩu.
              </p>
            </div>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Trong khi tư duy của người Việt hễ hàng hóa, sản phẩm tốt thì sẽ
            phải xuất khẩu. Đó là lý do tôi{' '}
            <span className="font-bold text-[#EB5E25]">
              luôn chọn cái gì ngon nhất thì dành cho gia đình, nhân viên và
              người dùng nội địa dùng trước.
            </span>
          </p>

          <div className="flex flex-1 flex-col items-center gap-4">
            <Image
              src={appImages.image11Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 11"
              width={340}
              height={392}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Doanh nhân Lâm Thuý Ái
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            Như rau sạch trong trang trại, nhiều người hỏi sao không bán mà lại
            cho nhân viên ăn, tôi nói :{' '}
            <span className="italic">
              “Các bạn trẻ bây giờ hay mua hàng ngoại vì tin hàng ngoại tốt
              hơn”. Khi hỏi nhân viên tại sao thích mau thực phẩm ngoại, các em
              nói: “Tụi con mua vì nghĩ nó an toàn chất lượng, đảm bảo vệ sinh”.
            </span>
          </p>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            Vì thế, tôi muốn nhân viên của tôi phải là người dùng trước, từ đó
            các em mới cảm nhận và hiểu được{' '}
            <span className="font-bold text-[#EB5E25]">
              một sản phẩm ngon, sạch và lành
            </span>{' '}
            là như thế nào. Từ cảm nhận, an tâm, các em sẽ thấy giá trị của sản
            phẩm công ty làm ra và cũng sẽ tâm huyết cùng làm với mình. Đây cũng
            là cách tôi muốn thay đổi tư duy cho thế hệ trẻ “quen mua hàng nội
            địa và an tâm với hàng nội địa bởi các em chính là{' '}
            <span className="font-bold text-[#EB5E25]">
              những người tiêu dùng trẻ thông minh của tương lai.
            </span>{' '}
          </p>
        </div>

        {/* content 13 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Bà muốn gửi thông điệp gì đến người tiêu dùng thông qua sản phẩm đầy
            tâm huyết của mình?
          </h3>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image12Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 12"
              width={576}
              height={384}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Khách hàng hào hứng với dòng sản phẩm Pinky Egg
            </p>
          </div>

          <p className="text-sm leading-5 md:text-base md:leading-6">
            Hiện nay, mô hình trang trại Mebi Farm rất ít người làm và làm được
            vì tốn rất nhiều chi phí lại thu hồi vốn lâu và không ít rủi ro. Chỉ
            riêng việc “dùng” miếng đất 72 ha tại Bình Thuận tại vị trí đắc địa
            để làm nông nghiệp đã là không ai làm vì nếu làm du lịch nghỉ dưỡng
            sẽ có lợi nhuận nhanh, an toàn và ít rủi ro hơn nhiều. Nhưng giấc mơ
            của tôi là làm{' '}
            <span className="font-bold text-[#EB5E25]">
              thực phẩm sạch cho người dân
            </span>{' '}
            và điều lớn hơn nữa là tôi muốn việc kinh doanh mang lại niềm tự hào
            cho các con.
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Tôi muốn các con tôi hoặc các bạn trẻ kế thừa trong công ty cảm thấy
            tự hào vì công việc công ty đang làm mang lại giá trị thật và ý
            nghĩa. Vì thế, ngoài việc làm đúng pháp luật, pháp lý,{' '}
            <span className="font-bold text-[#EB5E25]">
              trang trại Mebi Farm còn đáp ứng nghiêm ngặt các tiêu chuẩn, quy
              định về bảo vệ môi trường, ESG, năng lượng tái tạo và phát triển
              theo quy trình kinh tế tuần hoàn…
            </span>
          </p>
          <div className="flex flex-col items-center gap-4">
            <Image
              src={appImages.image13Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 13"
              height={418}
              width={276}
              priority
            />
            <p className="text-center text-xs italic leading-5 md:text-sm">
              Doanh nhân Lâm Thuý Ái
            </p>
          </div>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Hiện, các bạn trẻ trong công ty đều rất happy và yêu thích công việc
            của mình. Các em được làm, được xem tận mắt con gà để trứng, nuôi ra
            sao và hệ thống, quy trình vận hành như thế nào và tôi cũng mong
            muốn dự án này chạy trơn tru đúng kế hoạch  đặt ra để khẳng định với
            tất cả mọi người: Làm nông nghiệp, nhất là sản phẩm nông nghiệp phải
            nhất định như thế.
          </p>
          <p className="text-sm leading-5 md:text-base md:leading-6">
            Đúng câu slogan của tôi:{' '}
            <span className="font-bold italic text-[#EB5E25]">
              “Real farm, real foods - Chỉ có Farm thật thì mới có sản phẩm
              thật”
            </span>{' '}
            và khi chúng tôi đã tâm huyết đầu tư để làm ra một quả trứng đầy
            trách nhiệm với người dùng thì cũng mong người tiêu dùng đồng cảm,
            hiểu được giá trị mà chúng tôi mang đến. Hiểu được, đằng sau mỗi quả
            trứng gà thật và lành là chặng đường rất khó, đầy tâm huyết mà chúng
            tôi phải kiên trì vượt qua thách thức và hoàn thiện mỗi ngày.
          </p>
        </div>

        {/* content 14 */}
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
            Hỏi thật, bà có cảm thấy vất vả khi lấn sân sang làm nông nghiệp -
            lĩnh vực mà ai làm cũng nói “rất khổ”?
          </h3>

          <div className="flex flex-col items-center bg-[#FEFCE8] pb-10">
            <div className="w-full">
              <Image
                src={appImages.image14Blog11}
                height={467}
                alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 14"
                className="w-full object-cover"
                priority
              />
            </div>

            <div className="shadow-2xs relative z-10 mx-auto -mt-14 max-w-[280px] overflow-y-auto rounded-[10px] rounded-tr-[100px] bg-white/90 p-6 md:max-w-[360px]">
              <div className="flex flex-col gap-4 text-sm font-bold italic leading-5 text-[#EB5E25] md:text-xl md:leading-7">
                <Image
                  src={appImages.iconQuote3Blog11}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 11"
                  width={82}
                  height={55}
                  className="h-auto w-[30px] object-cover md:h-[55px] md:w-[82px]"
                  priority
                />
                <p>
                  Làm nông nghiệp rất vất vả nhưng nếu tìm ra được mô hình và
                  giá trị mang lại cho cộng đồng, tôi cảm thấy rất vui và cuộc
                  sống rất trọn vẹn, ý nghĩa. Sắp tới, tôi còn mong muốn phát
                  triển trang trại thành điểm tham quan du lịch.
                </p>
                <p>
                  Ở đó, du khách được tham quan trang trại, dạo thăm các vườn
                  cây và rau sạch theo quy trình trang trại khép kín, được xem
                  gà đẻ trứng, được làm bánh và các món ăn từ trứng, rau sạch và
                  thưởng thức sản phẩm tại chỗ. Qua đó, du khách không chỉ được
                  trải nghiệm mà còn hiểu hơn về mô hình làm nông nghiệp trang
                  trại, hiểu hơn về giá trị sản phẩm mình làm ra và mang lại cho
                  cộng đồng.
                </p>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-[270px] md:max-w-full">
            <p className="text-center text-sm font-bold leading-5 md:text-base md:leading-6">
              Xin cảm ơn bà và chúc dự án phát triển và nhân rộng!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content11
