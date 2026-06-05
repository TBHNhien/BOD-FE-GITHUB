"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Link from 'next/link';
import React, { useEffect } from 'react'

const Privacy = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: "Chính sách bảo mật",
            pathname: '#',
        })
    }, [setCrumb])

    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-2'>
                <Breadcrumb />
                <div 
                    className='flex flex-col w-full max-w-[800px] bg-white p-4 md:p-8 mx-auto rounded-[8px] border shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]'
                >
                    <h1 className="text-[32px] md:text-4xl font-bold text-[#000000] leading-tight text-center ">
                        Chính Sách Bảo Mật
                    </h1>
                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-4 mb-4 uppercase">
                            A. Chính sách vận chuyển, giao hàng & thanh toán
                        </h2>
                        <p className="text-sm md:text-base text-[#000000]">
                            Tại Mebifarm, chúng tôi cam kết mang đến trải nghiệm mua sắm thuận tiện và dịch vụ giao hàng nhanh chóng, đáng tin cậy. Quý khách hàng có thể tham khảo thông tin chi tiết về các hình thức mua hàng, chính sách giao nhận và phương thức thanh toán dưới đây.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            1. Hình Thức Mua Hàng Đa Dạng
                        </h3>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8  text-sm md:text-base text-[#000000]">
                            <li>Mua trực tiếp ở cửa hàng hoặc đại lý phân phối chính thức của Mebifarm.</li>
                            <li>Hệ thống siêu thị và đối tác: hiện có mặt tại các siêu thị lớn và cửa hàng đối tác uy tín như Bách Hóa Xanh.</li>
                            <li>Đặt hàng qua Hotline: Liên hệ tổng đài chăm sóc khách hàng của chúng tôi để được tư vấn và đặt hàng nhanh chóng.</li>
                            <li>Đặt hàng trực tuyến: Dễ dàng mua sắm qua Website chính thức hoặc Ứng dụng di động của Mebifarm.</li>
                        </ul>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            2. Chính Sách Giao Hàng Tiện Lợi
                        </h3>
                        
                        <h4 className="text-[15px] md:text-[17px] font-bold text-[#000000] mb-2 pl-2 md:pl-4">
                            2.1. Khu Vực Giao Hàng
                        </h4>
                        <p className="text-sm md:text-base text-[#000000] pl-2 md:pl-4">
                            Mebifarm tự hào phục vụ quý khách hàng tại:
                        </p>
                        <ul className="list-disc space-y-1  text-sm md:text-base text-[#000000] pl-8 md:pl-12">
                            <li><strong>Thành phố Hồ Chí Minh</strong>: Giao hàng tận nơi trong khu vực nội thành và các quận/huyện lân cận.</li>
                            <li><strong>Các tỉnh/thành thuộc khu vực hỗ trợ vận chuyển</strong>: Vui lòng kiểm tra thông tin chi tiết trên Website/App khi đặt hàng.</li>
                        </ul>
                        <p className="text-[13px] md:text-[15px] italic text-[#EB5E25] pl-2 md:pl-4">
                            Lưu ý: Đối với một số khu vực đặc biệt, có thể phát sinh phụ phí hoặc thời gian giao hàng có thể lâu hơn dự kiến. Chúng tôi sẽ thông báo cụ thể đến quý khách trong quá trình xác nhận đơn hàng.
                        </p>

                        <h4 className="text-[15px] md:text-[17px] font-bold text-[#000000] mb-2 pl-2 md:pl-4">
                            2.2. Phí Giao Hàng
                        </h4>
                        <ul className="list-disc space-y-1  text-sm md:text-base text-[#000000] pl-8 md:pl-12">
                            <li><strong>Miễn phí giao hàng</strong>: Áp dụng theo các chương trình khuyến mãi đặc biệt tại thời điểm mua hàng. Quý khách vui lòng theo dõi thông báo trên Website/App để không bỏ lỡ ưu đãi.</li>
                            <li><strong>Phí giao hàng cụ thể</strong>: Sẽ được hiển thị rõ ràng trên Website/App ngay khi quý khách hoàn tất thông tin đặt hàng.</li>
                        </ul>

                        <h4 className="text-[15px] md:text-[17px] font-bold text-[#000000] mb-2 pl-2 md:pl-4">
                            2.3. Thời Gian Hoạt Động & Tiếp Nhận Đơn Hàng
                        </h4>
                        <ul className="list-disc space-y-1  text-sm md:text-base text-[#000000] pl-8 md:pl-12">
                            <li><strong>Thời gian hoạt động</strong>: Từ 08:00 đến 18:00 mỗi ngày.</li>
                            <li><strong>Thời gian tiếp nhận đơn hàng</strong>: Từ 08:00 đến 17:30 hàng ngày. Đơn hàng đặt sau 17:30 có thể được xử lý vào ngày làm việc tiếp theo.</li>
                        </ul>

                        <h4 className="text-[15px] md:text-[17px] font-bold text-[#000000] mb-2 pl-2 md:pl-4">
                            2.4. Kiểm Tra Hàng Hóa Khi Nhận
                        </h4>
                        <p className="text-sm md:text-base text-[#000000] pl-2 md:pl-4">
                            Để đảm bảo quyền lợi của quý khách, vui lòng thực hiện các bước kiểm tra sau khi nhận hàng:
                        </p>
                        <ul className="list-disc space-y-1  text-sm md:text-base text-[#000000] pl-8 md:pl-12">
                            <li><strong>Kiểm tra số lượng</strong>: Đảm bảo số lượng sản phẩm nhận được khớp với đơn hàng.</li>
                            <li><strong>Kiểm tra tình trạng</strong>: Kiểm tra tổng thể bao bì và sản phẩm.</li>
                            <li><strong>Kiểm tra hư hỏng</strong>: Đặc biệt đối với các sản phẩm dễ vỡ như Trứng Gà Mebifarm, quý khách vui lòng kiểm tra kỹ xem có dấu hiệu bể/vỡ trước khi xác nhận nhận hàng.</li>
                        </ul>
                        <p className="text-sm md:text-base text-[#000000] pl-2 md:pl-4">
                            Trong trường hợp sản phẩm có bất kỳ vấn đề hư hỏng nào do quá trình vận chuyển, quý khách vui lòng phản hồi ngay lập tức khi nhận hàng. Chúng tôi sẽ hỗ trợ xử lý theo quy định nếu thông báo được thực hiện trong thời gian cho phép.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            3. Phương Thức Thanh Toán
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Hiện tại, Mebifarm hỗ trợ duy nhất hình thức thanh toán chuyển khoản để đảm bảo tính bảo mật và tiện lợi cho quý khách.
                        </p>
                        <p className="text-sm md:text-base text-[#000000] font-semibold">
                            Quy trình thanh toán:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8  text-sm md:text-base text-[#000000]">
                            <li>Sau khi đơn hàng được xác nhận, hệ thống sẽ gửi email xác nhận đơn hàng kèm theo mã QR thanh toán.</li>
                            <li>Quý khách chỉ cần quét mã QR để thực hiện chuyển khoản thanh toán theo thông tin đơn hàng.</li>
                            <li>Đơn hàng của quý khách sẽ được xử lý và chuẩn bị giao ngay sau khi hệ thống xác nhận thanh toán thành công.</li>
                        </ul>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            4. Chính Sách Bảo Quản Sản Phẩm
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Để giữ Trứng Gà Mebifarm luôn tươi ngon và đảm bảo chất lượng, quý khách vui lòng lưu ý:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8  text-sm md:text-base text-[#000000]">
                            <li><strong>Bảo quản nơi khô ráo, thoáng mát</strong>: Tránh ánh nắng trực tiếp và nơi có nhiệt độ cao.</li>
                            <li><strong>Bảo quản lạnh</strong>: Nên đặt sản phẩm vào ngăn mát tủ lạnh ngay sau khi nhận hàng để kéo dài thời gian sử dụng.</li>
                            <li><strong>Không sử dụng</strong>: Tuyệt đối không sử dụng các sản phẩm có dấu hiệu hư hỏng, biến chất hoặc đã quá hạn sử dụng.</li>
                        </ul>
                        <p className="text-[13px] md:text-[15px] italic text-[#EB5E25]">
                            Mebifarm không chịu trách nhiệm đối với các trường hợp sản phẩm bị hư hỏng do quý khách bảo quản không đúng cách sau khi đã giao hàng thành công.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-6 mb-4 uppercase">
                            B. Chính sách bảo mật thông tin
                        </h2>
                        <p className="text-sm md:text-base text-[#000000]">
                            Tại Mebifarm, chúng tôi hiểu rằng bảo vệ thông tin cá nhân của quý khách hàng là trách nhiệm hàng đầu và là nền tảng xây dựng niềm tin vững chắc. Chính sách bảo mật này được xây dựng để minh bạch cách thức chúng tôi thu thập, sử dụng, lưu trữ và bảo vệ thông tin cá nhân của quý khách khi sử dụng Website và Ứng dụng mua sắm MEBIFARM. Chúng tôi khuyến nghị quý khách hàng đọc kỹ chính sách này để hiểu rõ quyền lợi của mình.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            1. Mục Đích và Phạm Vi Thu Thập Thông Tin Cá Nhân
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Để cung cấp dịch vụ tốt nhất và tối ưu hóa trải nghiệm mua sắm, Mebifarm có thể thu thập một số thông tin cá nhân cần thiết từ quý khách hàng. Các thông tin này bao gồm nhưng không giới hạn ở: họ và tên, số điện thoại liên lạc, địa chỉ email, địa chỉ giao hàng chi tiết, thông tin liên quan đến các giao dịch thanh toán, và thông tin tài khoản đăng nhập.
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            Việc thu thập thông tin này diễn ra khi quý khách thực hiện các hành động như:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8  text-sm md:text-base text-[#000000]">
                            <li>Đăng ký tài khoản trên Website hoặc Ứng dụng của chúng tôi.</li>
                            <li>Đặt hàng sản phẩm hoặc thanh toán.</li>
                            <li>Liên hệ với bộ phận hỗ trợ khách hàng để được tư vấn hoặc giải quyết vấn đề.</li>
                            <li>Tham gia các chương trình khuyến mãi.</li>
                            <li>Đăng ký thành viên.</li>
                            <li>Tham gia khảo sát ý kiến.</li>
                        </ul>
                        <p className="text-[13px] md:text-[15px] italic text-[#EB5E25]">
                            Mọi thông tin khách hàng khai báo/đăng ký phải đảm bảo tính chính xác và hợp pháp. MEBIFARM không chịu mọi trách nhiệm liên quan đến pháp luật của thông tin khách hàng khai báo.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            2. Phạm Vi Sử Dụng Thông Tin Cá Nhân
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Thông tin cá nhân của quý khách hàng được MEBIFARM thu thập và sử dụng với mục đích phù hợp và hoàn toàn tuân thủ nội dung của <strong> “Chính sách bảo mật”</strong> này. MEBIFARM có thể sử dụng những thông tin mà khách cung cấp cho bất kỳ mục đích nào như sau:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8  text-sm md:text-base text-[#000000]">
                            <li>Cung cấp cho khách hàng bất cứ thông tin gì về công ty mà khách hàng yêu cầu.</li>
                            <li>Cung cấp hàng hóa và dịch vụ cho Quý khách hàng.</li>
                            <li>Xác nhận đơn hàng và xử lý quá trình đặt hàng trên Website/Ứng dụng.</li>
                            <li>Gửi email xác nhận đơn hàng, thông báo về tình trạng thanh toán, giao hàng và các thông tin cần thiết khác liên quan đến giao dịch.</li>
                            <li>Hỗ trợ và chăm sóc khách hàng, giải đáp thắc mắc, xử lý khiếu nại và các vấn đề phát sinh.</li>
                            <li>Gửi thông tin về các chương trình khuyến mãi, ưu đãi đặc biệt, chương trình thành viên và các sự kiện liên quan đến MEBIFARM.</li>
                            <li>Thiết lập và xác nhận người sử dụng, mở, duy trì, quản trị và bảo quản tài khoản khách hàng/đăng nhập.</li>
                            <li>Xử lý, bảo quản và tôn trọng các thông tin liên lạc của Quý khách.</li>
                            <li>Xác định số lượng khách hàng truy cập vào Website & Ứng dụng của MEBIFARM.</li>
                            <li>Nâng cấp và tối ưu Website & Ứng dụng, bao gồm việc đáp ứng nhu cầu của người sử dụng.</li>
                            <li>Cung cấp cho khách hàng các thông tin cập nhật về sản phẩm, dịch vụ, chương trình khuyến mãi và các thông tin khác của MEBIFARM và các đối tác liên quan.</li>
                            <li>Duy trì tính bảo mật và độ an toàn của hệ thống, phòng chống gian lận và sử dụng trái phép dịch vụ.</li>
                        </ul>
                        <p className="text-[13px] md:text-[15px] italic text-[#EB5E25]">
                            MEBIFARM cam kết không tiết lộ thông tin cá nhân của Quý khách hàng cũng như không sử dụng các thông tin này vào những mục đích không hợp pháp.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            3. Chính Sách Chia Sẻ Thông Tin
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Mebifarm đặt sự tin cậy của khách hàng lên hàng đầu, do đó chúng tôi cam kết tuyệt đối không bán, cho thuê hoặc chia sẻ thông tin cá nhân của khách cho bất kỳ bên thứ ba không liên quan nào vì mục đích thương mại. Thông tin cá nhân chỉ được chia sẻ trong những trường hợp thực sự cần thiết và có giới hạn, nhằm hoàn thành các dịch vụ mà Quý khách yêu cầu hoặc tuân thủ đúng quy định của pháp luật.
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            Các thông tin cá nhân mà khách hàng đã đăng ký trên Website & Ứng dụng của MEBIFARM có thể được chia sẻ cho bên thứ ba trong các trường hợp sau:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000]">
                            <li>Những nhà cung cấp do chúng tôi thuê để cung cấp một số dịch vụ như gửi thư, tin nhắn, email… đến cho khách hàng.</li>
                            <li>Để đáp ứng mục đích của khách hàng khi đăng ký thông tin cá nhân.</li>
                            <li>Khi khách hàng đồng ý chia sẻ những thông tin cá nhân này.</li>
                            <li>Khi cơ quan nhà nước/chính quyền yêu cầu chia sẻ những thông tin cá nhân này theo đúng quy định pháp luật.</li>
                            <li>Nếu thông tin cá nhân của khách hàng do đơn vị tiếp thị thu thập thì sẽ được cung cấp cho đơn vị tiếp thị này với mục đích nghiên cứu và tiếp thị.</li>
                        </ul>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            4. Thời Gian Lưu Trữ Thông Tin
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Thông tin cá nhân của Quý khách sẽ được MEBIFARM lưu trữ an toàn trong thời gian tài khoản còn hoạt động. Khi Quý khách yêu cầu xóa thông tin, chúng tôi sẽ tiến hành xóa dữ liệu theo đúng quy định và đảm bảo bảo mật trong suốt quá trình xử lý.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            5. Cam Kết Bảo Mật Thông Tin Khách Hàng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            MEBIFARM luôn coi trọng việc bảo mật thông tin cá nhân của khách hàng và áp dụng các biện pháp bảo mật công nghệ tiên tiến phù hợp tiêu chuẩn ngành để ngăn chặn truy cập trái phép, mất mát, rò rỉ hoặc sử dụng sai mục đích.
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            Chúng tôi thường xuyên kiểm tra và nâng cấp hệ thống để thích ứng với các mối đe dọa mới. Trong trường hợp xảy ra sự cố kỹ thuật hoặc bị tấn công ảnh hưởng đến dữ liệu khách hàng, MEBIFARM cam kết phối hợp với cơ quan chức năng để xử lý, khắc phục kịp thời và thông báo đến khách hàng khi cần thiết.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            6. Quyền Chỉnh Sửa hoặc Yêu Cầu Xóa Thông Tin Cá Nhân
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Khách hàng cũng có quyền yêu cầu hủy bỏ hoàn toàn thông tin cá nhân của mình khỏi hệ thống của MEBIFARM. Khách hàng vui lòng liên hệ trực tiếp với chúng tôi để thực hiện các yêu cầu này.
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            MEBIFARM sẽ thực hiện các biện pháp cần thiết để bảo vệ thông tin cá nhân của khách hàng, tránh bị sử dụng sai mục đích, mất mát, truy cập trái phép, chỉnh sửa không được phép hoặc chia sẻ thông tin không hợp lệ.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-6 mb-4 uppercase">
                            C. Điều khoản và điều kiện sử dụng dịch vụ
                        </h2>
                        <p className="text-sm md:text-base text-[#000000]">
                            Các điều khoản và điều kiện sử dụng dịch vụ này là những quy định áp dụng cho tất cả khách hàng khi truy cập, sử dụng Website và Ứng dụng mua sắm Mebifarm. Bằng việc tiếp tục sử dụng hệ thống của chúng tôi, Quý khách được xem là đã đọc, hiểu rõ và đồng ý tuân thủ các điều khoản và điều kiện được nêu dưới đây.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            1. Trách Nhiệm và Quyền Lợi của Tài Khoản Người Dùng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Khi đăng ký và sử dụng tài khoản trên hệ thống Mebifarm, quý khách có trách nhiệm bảo mật thông tin tài khoản và mật khẩu cá nhân của mình. Quý khách cần đảm bảo rằng các thông tin cung cấp khi đăng ký là chính xác, đầy đủ và cập nhật. Mọi hoạt động phát sinh từ tài khoản của quý khách đều thuộc trách nhiệm của quý khách. Trong trường hợp phát hiện hoạt động đáng ngờ, Quý khách vui lòng thông báo ngay cho chúng tôi để được hỗ trợ kịp thời.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            2. Quyền của Hệ Thống Mebifarm
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Mebifarm có quyền thực hiện các biện pháp cần thiết để duy trì sự ổn định, an toàn và công bằng của hệ thống. Chúng tôi có quyền từ chối hoặc hủy bỏ các đơn hàng có dấu hiệu bất thường, không hợp lệ hoặc nghi ngờ gian lận. Mebifarm cũng có quyền tạm khóa hoặc chấm dứt tài khoản của người dùng nếu phát hiện vi phạm điều khoản sử dụng, chính sách của chúng tôi hoặc có dấu hiệu gian lận. Ngoài ra, chúng tôi có quyền điều chỉnh nội dung, chính sách, chương trình khuyến mãi và các tính năng trên Website/Ứng dụng bất kỳ lúc nào, và mọi thay đổi sẽ có hiệu lực ngay khi được công bố trên hệ thống.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            3. Giới Hạn Trách Nhiệm của Mebifarm
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Mebifarm luôn nỗ lực để cung cấp dịch vụ liên tục và ổn định. Tuy nhiên, chúng tôi không chịu trách nhiệm đối với các sự cố nằm ngoài tầm kiểm soát hợp lý của mình, bao gồm lỗi kỹ thuật, sự cố máy chủ, hạ tầng mạng, lỗi đường truyền internet hoặc lỗi phát sinh từ thiết bị của người dùng. Trong các trường hợp bất khả kháng như thiên tai, dịch bệnh, chiến tranh hoặc sự kiện tương tự, Mebifarm được miễn trừ trách nhiệm đối với các chậm trễ hoặc không thực hiện được nghĩa vụ phát sinh từ các nguyên nhân này.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            4. Quyền Sở Hữu Trí Tuệ
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Toàn bộ nội dung và tài sản trí tuệ trên Website và Ứng dụng của Mebifarm đều thuộc quyền sở hữu hợp pháp của chúng tôi, bao gồm nhưng không giới hạn ở logo, hình ảnh sản phẩm, video quảng cáo, nội dung mô tả sản phẩm, bài viết, thiết kế giao diện người dùng, mã nguồn phần mềm và thương hiệu Trứng Gà Mebifarm. Mọi hành vi sao chép, tái bản, phân phối, sửa đổi hoặc sử dụng các nội dung này cho mục đích thương mại hoặc mục đích khác khi chưa có sự đồng ý bằng văn bản từ Mebifarm đều là hành vi vi phạm pháp luật.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            5. Quản lý thông tin xấu
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Khách hàng có trách nhiệm bảo mật tài khoản, tên đăng ký và mật khẩu của mình. Khi phát hiện hành vi sử dụng trái phép hoặc vi phạm bảo mật, khách hàng cần thông báo ngay cho MEBIFARM để được xử lý kịp thời.
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            Khách hàng không được sao chép, chỉnh sửa, phân phối hoặc tạo công cụ tương tự từ dịch vụ của MEBIFARM nếu chưa có sự đồng ý của MEBIFARM. Khách hàng cũng không được thực hiện bất kỳ hành vi nào gây ảnh hưởng đến uy tín của Website/Ứng dụng MEBIFARM.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            6. Liên Hệ Hỗ Trợ và Giải Đáp Thắc Mắc
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Nếu Quý khách có bất kỳ thắc mắc nào liên quan đến sản phẩm, dịch vụ, chính sách của chúng tôi hoặc cần hỗ trợ kỹ thuật, vui lòng liên hệ bộ phận chăm sóc khách hàng để được tư vấn và hỗ trợ. Chúng tôi cam kết phản hồi và giải quyết yêu cầu của Quý khách trong thời gian sớm nhất.
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8  text-sm md:text-base text-[#000000]">
                            <li><strong>Địa chỉ</strong>: Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng</li>
                            <li><strong>Hotline</strong>: 1900 588 874</li>
                            <li><strong>Email</strong>: <a href="mailto:info@mebifarm.vn" className="underline hover:text-[#E85D33]">info@mebifarm.vn</a></li>
                            <li><strong>Website</strong>: <Link href="https://mebifarm.vn" target="_blank" className="underline hover:text-[#E85D33]">mebifarm.vn</Link></li>
                        </ul>
                    </div>

                </div>
            </div>  
        </div>
    );
};

export default Privacy;