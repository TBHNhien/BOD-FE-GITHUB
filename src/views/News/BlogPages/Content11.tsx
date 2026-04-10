"use client";
import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'

const Content11 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog11.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-4 md:gap-6 md:p-8">
        <h1 className="text-[20px] font-extrabold uppercase leading-7 text-[#0A0A0A] md:text-[36px] md:leading-10">
          trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={24}
              height={24}
            />
            <span className="text-sm leading-5 text-[#737373]">
              Tháng 8 27, 2025
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image src={appImages.iconUser} alt="role" width={24} height={24} />
            <span className="text-sm leading-5 text-[#737373]">Admin</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 text-justify shadow-sm md:gap-8 md:p-8 ">
        <div className="flex flex-col items-center gap-6 md:flex-row">
          <div className="flex w-[364px] flex-col gap-4">
            <Image
              src={appImages.image1Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 1"
              height={340}
            />
            <p className="whitespace-pre-line text-center text-sm italic leading-5">
              {`Hình 1. Bà Lâm Thuý Ái\n Tổng Giám đốc Công ty CP Mebi Farm`}
            </p>
          </div>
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

              <p className="text-xl font-bold italic leading-7 text-[#EB5E25]">
                Quy trình chăn nuôi công nghệ cao sẽ tạo ra một quả trứng khác
                biệt và an toàn
              </p>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-180 bg-white text-[#EB5E25]">
                <Image
                  src={appImages.iconQuote2Blog11}
                  alt="Quote"
                  width={34}
                  height={23}
                />
              </div>
            </div>
            <p>
              Vừa gặp nhau, trong ánh mắt lóe lên niềm vui khó tả và phấn khởi,
              bà Lâm Thúy Ái – Tổng Giám đốc Công ty CP Mebi Farm “khoe” ngay:{' '}
              <span className="font-bold italic text-[#EB5E25]">
                “Mebi Farm “có trứng” phục vụ người tiêu dùng rồi”
              </span>
              .
            </p>
            <p>
              Nếu biết hơn 5 năm trước, bà Lâm Thúy Ái  đã đau đáu khát vọng xây
              dựng một trang trại chăn nuôi tuần hoàn công nghệ cao như thế nào
              thì mới hiểu, đây không chỉ là niềm vui mà còn là niềm tự hào rất
              lớn của bà khi giấc mơ thành hiện thực. 
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Image
            src={appImages.image2Blog11}
            alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 2"
            height={500}
          />
          <p className="text-center text-sm italic leading-5">
            Hình 2. Trò chuyện cùng bà Lâm Thuý Ái
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <p>
            Hồi tháng trước, khi nói chuyện về vấn đề thực phẩm bẩn, không rõ
            xuất xứ nguồn gốc đang được dư luận và xã hội quan tâm, bà Ái chia
            sẻ:
          </p>
          <div className="border-y border-[#EB5E25] p-6 text-xl font-bold italic leading-7 text-[#EB5E25]">
            <p>
              “Khi nền kinh tế càng phát triển thì nhận thức, ý thức tiêu dùng
              của người dân cũng được nâng cao hơn, đòi hỏi những nhà sản xuất
              thực phẩm phải tạo ra những sản phẩm không chỉ ngon mà phải
              “lành”, nghĩa là không chỉ “đảm bảo” sức khỏe mà còn phải nâng cao
              dinh dưỡng chất lượng thực phẩm cho người tiêu dùng một cách tối
              đa.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 md:flex-row">
          <div className="flex flex-1 flex-col gap-4">
            <Image
              src={appImages.image3Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 3"
              height={516}
            />
            <p className="text-center text-sm italic leading-5">
              Hình 3. Hành trình chinh phục ước mơ
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-4 font-normal leading-6">
            <p>
              Ý thức điều này nên cách đây gần chục năm, tôi đã{' '}
              <span className="font-bold text-[#EB5E25]">ấp ủ</span> giấc mơ về
              một sản phẩm sạch và lành.
            </p>
            <p>
              Nói riêng về trứng thì đây là món ăn chồng con tôi rất thích, có
              thể ăn trứng mỗi ngày trong khi nhiều người lại khuyến cáo:
              <span className="italic">
                “Không nên ăn nhiều trứng vì có hại cho gan và bị vàng da”. Đó
                cũng là lý do tôi “càu nhàu” chồng con vì ăn quá trứng.
              </span>
            </p>
            <p>
              Khi không thuyết phục được họ, tôi quay sang tìm hiểu: “Tại sao ở
              nước ngoài, người ta xem trứng là{' '}
              <span className="font-bold text-[#EB5E25]">
                thực phẩm thiết yếu, hoàn thiện về dinh dưỡng
              </span>
              , có thể ăn mỗi ngày mà không thấy nói tác hại? Thậm chí, một
              người nước ngoài có thể ăn mấy trăm trứng gà/người/năm nhưng người
              Việt chỉ có mấy chục trứng/năm?”. Chưa kể khi nói về trứng gia
              cầm, người  ta còn có khái niệm trứng sạch, an toàn  chứ không đơn
              thuần cứ trứng gà đẻ tự nhiên là đảm bảo như nhiều người nghĩ.
            </p>
            <p>
              Thế nên năm 2016, tôi đã đi{' '}
              <span className="font-bold text-[#EB5E25]">
                Mỹ và châu Âu đến 8 nước Ý, Bỉ, Hà Lan, Pháp, Đức, Đan Mạch,
                Nhật Bản, Đài Loan, Thái Lan, Singgapore…
              </span>{' '}
              để tìm hiểu vì sao người ta dùng nhiều trứng và cách họ làm nông
              nghiệp thế nào để có quả trứng dinh dưỡng cao và đảm bảo an toàn
              thực phẩm.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <Image
              src={appImages.image4Blog11}
              alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 4"
              height={461}
            />
            <p className="text-center text-sm italic leading-5">
              Hình 4. Bà Lâm Thuý Ái có hơn 20 năm kinh nghiệm quản trị Doanh
              nghiệp
            </p>
          </div>
          <h3 className="text-xl font-bold leading-7">
            Và Bà đã học được gì và làm như thế nào?
          </h3>

          <p>
            Tôi đi nhiều nước nhưng{' '}
            <span className="font-bold text-[#EB5E25]">
              không phải học được tất cả
            </span>
            . Ví dụ như khi sang Ý, tôi thấy họ xử lý chất thải bằng cách cho
            phân gà sấy cho khô, sau đó nén lại và chuyển về các nước kém phát
            triển để làm phân bón. Tôi không “happy” với cách làm đó nên tiếp
            tục sang Hà Lan, ở đây họ có mô hình nông nghiệp tuần hoàn rất mới
            và hiện đại nhưng chỉ là mô hình vì số lượng gà không nhiều nên tôi
            cũng không học được gì.
          </p>
          <p>
            Chỉ đến khi qua Nhật Bản đi xem mô hình một trang trại đặt giữa
            thành phố nhưng vẫn nuôi được 2 triệu con gà. Đặc biệt, trang trại
            chăn nuôi của họ{' '}
            <span className="font-bold text-[#EB5E25]">
              theo quy trình khép kín, được kiểm soát dịch bệnh
            </span>
            . Phân gà được xử lý và dùng để trồng lúa, rau sạch phân phối cho
            những cửa hàng chuyên bán rau, trứng, gạo, trứng và các sản phẩm từ
            trứng…, của trang trại. Thú vị nhất là ngay tại trang trại còn có mô
            hình xay lúa và làm các loại bánh từ nguyên liệu trứng ngay tại
            trang trại…, tôi thật sự thích thú và thốt lên: “Wow! Đây chính là
            mô hình mà tôi cần tìm!”
          </p>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Mọi kế hoạch thực hiện suôn sẻ chứ?
            </h3>
            <div className="flex flex-1 flex-col items-center gap-6 md:flex-row">
              <div className="flex flex-1 flex-col gap-4">
                <p>
                  Về nước, tôi muốn xây dựng  một quy trình chăn nuôi tuần hoàn
                  theo các trang trại ở Nhật Bản, thiết kế theo{' '}
                  <span className="font-bold text-[#EB5E25]">
                    tiêu chuẩn xanh, tiêu chuẩn ESG
                  </span>{' '}
                  về môi trường, phục vụ xã hội, công nghệ quản lý thông minh
                  tuần hoàn và khép kín.
                </p>
                <p>
                  Ngoài ra, trang trại áp dụng công nghệ hiện đại để tối ưu hóa
                  quy trình sản xuất và quản lý, phát triển bền vững, giảm thiểu
                  tác động đến môi trường. Tôi mong muốn phát triển Mebi Farm
                  thành một hình mẫu, hướng đến{' '}
                  <span className="font-bold text-[#EB5E25]">
                    một ngành chăn nuôi gà đẻ trứng an toàn, có truy suất nguồn
                    gốc
                  </span>
                  , không chỉ tạo một môi trường sinh thái từ bên trong mà cả
                  bên ngoài để vật nuôi được đảm bảo các phúc lợi sống hạnh
                  phúc.
                </p>
                <p>
                  Với bước đi mới và vận hành một trang trại chăn nuôi công nghệ
                  cao,{' '}
                  <span className="font-bold text-[#EB5E25]">
                    không thể không có thách thức khó khăn
                  </span>
                  . Ngoài việc đòi hỏi đầu tư, phát triển phải đi từ gốc, nghĩa
                  là phải có kiến thức về chăn nuôi và hiểu về ngành thực phẩm,
                  còn phải{' '}
                  <span className="font-bold text-[#EB5E25]">
                    dám làm, dám tiên phong và dám đối mặt với thách thức, thậm
                    chí nếu lỡ thất bại.
                  </span>
                </p>
                <p>
                  Việc đầu tiên là tìm đất để làm trang trại. May mắn là khá
                  suôn sẻ, thuận lợi. Miếng đất 72 ha tại Bình Thuận được tôi
                  ngã giá mua nhanh chóng. Nhưng khâu thủ tục mới là khó. Nếu
                  đứng tên riêng cá nhân, sau đó xin phép thành lập trang trại
                  thì là hộ gia đình chăn nuôi nhưng tôi muốn xây dựng theo mô
                  hình của Nhật Bản, đó là công ty chăn nuôi nên tôi phải đi xin
                  phép thành lập Công ty CP Mebi Farm, sau đó mới thành lập
                  trang trại và quy trình này{' '}
                  <span className="font-bold text-[#EB5E25]">
                    mất…ba năm ròng rã về pháp lý.
                  </span>
                </p>
              </div>
              <div className="flex flex-1 flex-col gap-4">
                <Image
                  src={appImages.image5Blog11}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 5"
                />
                <p className="text-center text-sm italic">
                  Hình 5. Bà Lâm Thuý Ái tìm hiểu về thiết bị hiện đại
                </p>
                <Image
                  src={appImages.image6Blog11}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 6"
                />
                <p className="text-center text-sm italic">
                  Hình 6. Đích thân bà đứng ra giới thiệu về sản phẩm cho khách
                  hàng
                </p>
              </div>
            </div>

            <p>
              Tiếp theo là các thủ tục xây dựng chuồng trại. Nếu là hộ gia đình
              thì xin phép rất nhanh nhưng là công ty thì khó khăn hơn nhiều{' '}
              <span className="font-bold text-[#EB5E25]">
                nhưng tôi không bỏ cuộc.
              </span>{' '}
              Thấy tôi “lì” và tâm huyết với dự án nên nhiều anh chị quản lý ở
              tỉnh Bình Thuận (nay là tỉnh Lâm Đồng) đã hướng dẫn tận tình để
              hoàn thành các thủ tục pháp lý, thậm chí là cấp phép quy hoạch
              1.500 giống như khu công nghiệp và tôi đã có đầy đủ các quy định
              về các khu chức năng của một trang trại (Farm) chăn nuôi chuẩn
              quốc tế.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Bà vừa nói về phúc lợi sống hạnh phúc cho vật nuôi, nghe cũng lạ
              nhỉ. Đây là một khái niệm mới trong chăn nuôi có phải không?
            </h3>
            <div className="flex flex-col items-center gap-6 md:flex-row">
              <div className="flex flex-1 flex-col gap-4">
                <Image
                  src={appImages.image7Blog11}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 7"
                  height={258}
                />
                <p className="text-center text-sm italic leading-5">
                  Hình 7. Mebi Farm khánh thành khu chăn nuôi gà đẻ trứng công
                  nghệ cao
                </p>
              </div>
              <div className="flex flex-1 flex-col gap-4">
                <p>
                  Đây không phải là một khái niệm mới mà ở các nước tiên tiến họ
                  đã áp dụng.  Chúng tôi thiết lập{' '}
                  <span className="font-bold text-[#EB5E25]">
                    trạm sản xuất thức ăn hoàn chỉnh
                  </span>{' '}
                  cho đàn gà để kiểm soát chất lượng thức ăn đầu vào, đảm bảo
                  dinh dưỡng của quả trứng sản xuất ra.
                </p>
                <p>
                  Khu chăn nuôi gà đẻ trứng công nghệ của chúng tôi nằm trong
                  nông trại 70 ha, nuôi 1.200.000 con gà đẻ trứng, 400.000 con
                  gà hậu bị{' '}
                  <span className="font-bold text-[#EB5E25]">
                    được đầu tư bài bản, đồng bộ
                  </span>{' '}
                  với trang thiết bị chuồng trại, đóng gói trứng, xử lý chất
                  thải được sản xuất bởi các tập đoàn lớn của Nhật (Hytem,
                  Nabel), của Trung Quốc (Big Herdsman) và quản lý bởi công nghệ
                  AI.
                </p>
              </div>
            </div>

            <p>
              Những con gà đẻ trứng được sống trong{' '}
              <span className="font-bold text-[#EB5E25]">
                môi trường không khí trong lành, mát mẻ, được ăn cám tươi sản
                xuất trong ngày, ăn bắp, đậu nành, cám gạo, cà rốt, hoa vạn thọ,
                hoa hướng dương, uống nước UF giữ khoáng…
              </span>{' '}
              để quả trứng có đủ các axit amin và lòng đỏ trứng có màu vàng thơm
              ngon và chất lượng đồng bộ.
            </p>
            <p>
              Tất cả các chuồng gà đẻ đều{' '}
              <span className="font-bold text-[#EB5E25]">
                được nuôi theo một khẩu phần dinh dưỡng khác nhau
              </span>{' '}
              để có thể tạo ra nhiều loại trứng khác nhau như trứng Omega, trứng
              DHA, trứng thảo dược, trứng dành cho người tập gym, cho người bị
              bệnh tiểu đường …tất cả trứng sẽ{' '}
              <span className="font-bold text-[#EB5E25]">
                được hệ thống thiết bị tự động soi, kiểm tra đánh giá chất
                lượng…
              </span>{' '}
              Tuyệt đối chúng tôi không cho gà ăn đạm động vật, bột xương, bột
              cá, bột thịt…
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Tôi nghĩ tâm lý người dùng hiện nay ít quan tâm đến việc chăn nuôi
              theo quy trình nào và cũng như không thể hiểu được giá trị của một
              quả trứng mà chỉ so sánh về giá thành, điều đó có nghĩa đầu ra cho
              sản phẩm rất khó, bà có nghĩ vậy không?
            </h3>
            <p>
              Đó là{' '}
              <span className="font-bold text-[#EB5E25]">
                cái khó cho những người làm kinh doanh, nhất là nông nghiệp và
                thực phẩm sạch.
              </span>{' '}
              Hiện, giá một quả trứng của Mebi Farm là 7.000 đồng/quả (gần như
              gấp đôi giá một quả trứng bình thường). Cũng có người nói tôi hạ
              giá để người tiêu dùng dễ mua nhưng không thể vì không thể so sánh
              giá để nói về chất lượng.
            </p>
            <p>
              Khi người tiêu dùng không biết quá trình tạo ra một sản phẩm ngon,
              bổ dưỡng và  đảm bảo vệ sinh như thế nào thì họ mong muốn được mua
              sản phẩm giá rẻ nhất, nhưng nếu hiểu được để có{' '}
              <span className="font-bold text-[#EB5E25]">
                một quả trứng chất lượng dinh dưỡng
              </span>{' '}
              thì có rất nhiều chi phí để “nuôi” nó thì tôi tin, người dùng sẽ
              chọn mua. Không có lý gì một thùng bia giá hơn 200 ngàn đồng, có
              hại cho sức khỏe vẫn có người mua, trong khi  một chục trứng gà 70
              ngàn có lợi cho sức khỏe lại không phải chọn lựa của người tiêu
              dùng thông minh.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Nói một cách ngắn gọn về ưu điểm và khác biệt giữa trứng gà của
              Mebi Farm với trứng gà sản xuất theo quy trình sạch của nhiều công
              ty trong nước hiện nay như thế nào, thưa bà?
            </h3>
            <p>
              Ưu điểm lớn nhất của trứng gà Mebi Farm là người tiêu dùng có
              thể đập ngay một quả trứng sống trộn vào cơm ăn (không phải nấu
              chín) mà vẫn{' '}
              <span className="font-bold text-[#EB5E25]">
                yên tâm về vệ sinh và an toàn cho sức khỏe
              </span>
              . Đặc biệt, nếu làm trứng ốp la người dùng sẽ cảm nhận được hương
              vị thơm, ngon của trứng hoàn toàn khác biệt.
            </p>
            <p>
              Cuối cùng là{' '}
              <span className="font-bold text-[#EB5E25]">
                sự minh bạch về nguồn gốc, chất lượng
              </span>{' '}
              của quả trứng còn giúp người tiêu dùng kiểm soát  chất lượng bữa
              ăn, biết mình ăn cái gì và điều chỉnh khẩu phần ăn hợp lý.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Nghe tin vui là trứng gà Mebi Farm đã có đơn hàng xuất khẩu nhưng
              nghe nói bà vẫn muốn ưu tiên cho người dùng trong nước, vì sao?
            </h3>
            <div className="flex flex-col items-center gap-6 md:flex-row">
              <div className="flex flex-1 flex-col gap-4">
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
                  thuốc thú y. Khi làm ra sản phẩm tốt Đúng là hiện tại, tôi đã
                  có hai đơn hàng xuất khẩu trứng sang Singapore nhưng mong muốn
                  của tôi làm ra{' '}
                  <span className="font-bold text-[#EB5E25]">
                    quả trứng ngon nhất phải dành cho người Việt, cho người dân
                    tiêu dùng trong nước
                  </span>{' '}
                  trước mới tính đến xuất khẩu, điều đầu tiên tôi nghĩ đến là
                  phải phân phối và bán cho người dùng  trong nước. Vì không có
                  lý do gì, sản phẩm mình làm tốt nhất, tâm huyết nhất, an toàn
                  nhất mà lại xuất khẩu, trong khi người dân trong nước không
                  được dùng mà phải mua sản phẩm nhập khẩu từ nước ngoài.
                </p>
                <p>
                  Tư duy này xuất phát từ câu chuyện của chồng tôi. Hồi nhỏ, mỗi
                  khi trong vườn có trái cây nào ngon nhất, mẹ chồng tôi đều cất
                  dể dành bán. Biết vậy, ông xã tôi luôn “lén” lấy trái ngon ăn
                  trước. Mẹ chồng hỏi tại sao, chồng tôi nói:{' '}
                  <span className="font-bold italic text-[#EB5E25]">
                    “Mình trồng trọt khổ cực lắm mới có trái ngon, sao mẹ không
                    để cho con cái gia đình ăn mà lại cho ăn những trái dở?”.
                  </span>
                </p>
              </div>
              <div className="flex flex-1 flex-col gap-4">
                <Image
                  src={appImages.image8Blog11}
                  height={500}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 8"
                />
                <p className="text-center text-sm italic leading-5">
                  Hình 8. Khách hàng hào hứng với dòng sản phẩm Pinky Egg
                </p>
              </div>
            </div>
            <p>
              Liên tưởng đến người Nhật, họ cũng có quan niệm cái gì ngon nhất,
              tốt nhất sẽ ưu tiên người tiêu dùng trong nội địa chứ không đem đi
              xuất khẩu. Trong khi tư duy của người Việt hễ hàng hóa, sản phẩm
              tốt thì sẽ phải xuất khẩu. Đó là lý do tôi{' '}
              <span className="font-bold text-[#EB5E25]">
                luôn chọn cái gì ngon nhất thì dành cho gia đình, nhân viên và
                người dùng nội địa dùng trước.
              </span>
            </p>

            <p>
              Như rau sạch trong trang trại, nhiều người hỏi sao không bán mà
              lại cho nhân viên ăn, tôi nói :{' '}
              <span className="italic">
                “Các bạn trẻ bây giờ hay mua hàng ngoại vì tin hàng ngoại tốt
                hơn”
              </span>
              . Khi hỏi nhân viên tại sao thích mau thực phẩm ngoại, các em nói:{' '}
              <span className="italic">
                “Tụi con mua vì nghĩ nó an toàn chất lượng, đảm bảo vệ sinh”.
              </span>{' '}
              Vì thế, tôi muốn nhân viên của tôi phải là người dùng trước, từ đó
              các em mới cảm nhận và hiểu được{' '}
              <span className="font-bold text-[#EB5E25]">
                một sản phẩm ngon, sạch và lành
              </span>
              là như thế nào. Từ cảm nhận, an tâm, các em sẽ thấy giá trị của
              sản phẩm công ty làm ra và cũng sẽ tâm huyết cùng làm với mình.
              Đây cũng là cách tôi muốn thay đổi tư duy cho thế hệ trẻ “quen mua
              hàng nội địa và an tâm với hàng nội địa bởi các em chính là{' '}
              <span className="font-bold text-[#EB5E25]">
                những người tiêu dùng trẻ thông minh của tương lai.
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Bà muốn gửi thông điệp gì đến người tiêu dùng thông qua sản phẩm
              đầy tâm huyết của mình?
            </h3>
            <div className="flex flex-col gap-4">
              <Image
                src={appImages.image9Blog11}
                alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 9"
                height={593}
              />
              <p className="text-center text-sm italic leading-5">
                Hình 9. Khách hàng hào hứng với dòng sản phẩm Pinky Egg
              </p>
            </div>

            <p>
              Hiện nay, mô hình trang trại Mebi Farm rất ít người làm và làm
              được vì tốn rất nhiều chi phí lại thu hồi vốn lâu và không ít rủi
              ro. Chỉ riêng việc “dùng” miếng đất 72 ha tại Bình Thuận tại vị
              trí đắc địa để làm nông nghiệp đã là không ai làm vì nếu làm du
              lịch nghỉ dưỡng sẽ có lợi nhuận nhanh, an toàn và ít rủi ro hơn
              nhiều. Nhưng giấc mơ của tôi là làm{' '}
              <span className="font-bold text-[#EB5E25]">
                thực phẩm sạch cho người dân
              </span>
              và điều lớn hơn nữa là tôi muốn việc kinh doanh mang lại niềm tự
              hào cho các con. Tôi muốn các con tôi hoặc các bạn trẻ kế thừa
              trong công ty cảm thấy tự hào vì công việc công ty đang làm mang
              lại giá trị thật và ý nghĩa. Vì thế, ngoài việc làm đúng pháp
              luật, pháp lý,{' '}
              <span className="font-bold text-[#EB5E25]">
                trang trại Mebi Farm còn đáp ứng nghiêm ngặt các tiêu chuẩn, quy
                định về bảo vệ môi trường, ESG, năng lượng tái tạo và phát triển
                theo quy trình kinh tế tuần hoàn…
              </span>
            </p>
            <p>
              Hiện, các bạn trẻ trong công ty đều rất happy và yêu thích công
              việc của mình. Các em được làm, được xem tận mắt con gà để trứng,
              nuôi ra sao và hệ thống, quy trình vận hành như thế nào và tôi
              cũng mong muốn dự án này chạy trơn tru đúng kế hoạch  đặt ra để
              khẳng định với tất cả mọi người: Làm nông nghiệp, nhất là sản phẩm
              nông nghiệp phải nhất định như thế. Đúng câu slogan của tôi:{' '}
              <span className="font-bold italic text-[#EB5E25]">
                “Real farm, real foods – Chỉ có Farm thật thì mới có sản phẩm
                thật”
              </span>{' '}
              và khi chúng tôi đã tâm huyết đầu tư để làm ra một quả trứng đầy
              trách nhiệm với người dùng thì cũng mong người tiêu dùng đồng cảm,
              hiểu được giá trị mà chúng tôi mang đến. Hiểu được, đằng sau mỗi
              quả trứng gà thật và lành là chặng đường rất khó, đầy tâm huyết mà
              chúng tôi phải kiên trì vượt qua thách thức và hoàn thiện mỗi
              ngày.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-bold leading-7">
              Hỏi thật, bà có cảm thấy vất vả khi lấn sân sang làm nông nghiệp -
              lĩnh vực mà ai làm cũng nói “rất khổ”?
            </h3>

            <div className="flex flex-col items-center bg-[#FEFCE8] pb-10">
              <div className="w-full">
                <Image
                  src={appImages.image10Blog11}
                  height={467}
                  alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 10"
                  className="w-full object-cover"
                />
              </div>

              <div className="shadow-2xs relative  z-10 mx-4 mx-auto -mt-14 min-h-[520px] max-w-[546px] overflow-y-auto rounded-[10px] rounded-tr-[100px] bg-white/90 p-6">
                <div className="flex flex-col gap-6 text-xl font-bold italic leading-7 text-[#EB5E25]">
                  <Image
                    src={appImages.iconQuote3Blog11}
                    alt="Trứng gà chăn nuôi chất lượng cao, khác biệt và an toàn - Hình 11"
                    width={82}
                    height={55}
                    className="object-cover"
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
                    gà đẻ trứng, được làm bánh và các món ăn từ trứng, rau sạch
                    và thưởng thức sản phẩm tại chỗ. Qua đó, du khách không chỉ
                    được trải nghiệm mà còn hiểu hơn về mô hình làm nông nghiệp
                    trang trại, hiểu hơn về giá trị sản phẩm mình làm ra và mang
                    lại cho cộng đồng.
                  </p>
                </div>
              </div>
            </div>

            <p className="font-bold">
              Xin cảm ơn bà và chúc dự án phát triển và nhân rộng!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content11
