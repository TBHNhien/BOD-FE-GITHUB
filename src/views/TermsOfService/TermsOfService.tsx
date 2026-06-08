"use client";
import Breadcrumb from '@/components/layout/breadcrumb';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Link from 'next/link';
import React, { useEffect } from 'react'

const TermsOfService = () => {
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: "Điều khoản dịch vụ",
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
                    <h1 className="text-[28px] md:text-4xl font-bold text-[#000000] leading-tight text-center ">
                        ĐIỀU KHOẢN DỊCH VỤ
                    </h1>
                    <div>
                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            Chào mừng Quý khách đến với <span className='text-nowrap'>MEBI FARM!</span> 
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Xin vui lòng đọc kỹ các Điều khoản dịch vụ dưới đây trước khi đăng ký tài khoản, sử dụng ứng dụng/website hoặc thực hiện bất kỳ giao dịch mua bán nào trên nền tảng thương mại điện tử MEBIFARM. Việc bạn truy cập và sử dụng dịch vụ đồng nghĩa với việc bạn đồng ý tuân thủ và chịu ràng buộc bởi các Điều khoản này. 
                        </p>
                    </div>
                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-4 mb-4 uppercase">
                            A. Định nghĩa
                        </h2>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className="font-bold">MEBIFARM:</span> Bao gồm ứng dụng di động, trang web và các nền tảng liên kết thuộc sở hữu và vận hành bởi Công ty cổ phần Mebi Farm. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className="font-bold">Người dùng/Khách hàng:</span> Bất kỳ cá nhân hoặc tổ chức nào truy cập, đăng ký tài khoản và sử dụng dịch vụ trên MEBIFARM. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className="font-bold">Sản phẩm:</span> Các mặt hàng được kinh doanh trên MEBIFARM, bao gồm nhưng không giới hạn ở các loại thực phẩm, trứng gia cầm, nông sản và các dịch vụ đi kèm. 
                        </p>

                    </div>
                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-6 mb-4 uppercase">
                            B. CHÍNH SÁCH MUA HÀNG, VẬN CHUYỂN, GIAO HÀNG VÀ THANH TOÁN
                        </h2>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            1. Hình thức mua hàng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className="font-bold">Kênh mua hàng:</span> MEBIFARM cung cấp nền tảng thương mại điện tử để Khách hàng có thể đặt mua sản phẩm qua Website chính thức 
                            {" "}
                            <Link href="https://mebifarm.vn" target="_blank" className="underline hover:text-[#E85D33]">mebifarm.vn</Link> 
                            {" "}
                            và Ứng dụng di động (App) MEBIFARM và nhận hàng tại địa chỉ khách hàng yêu cầu. 
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            2. Giá bán sản phẩm
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Giá sản phẩm:</span> Giá bán hiển thị trên MEBIFARM là giá đã bao gồm thuế Giá trị gia tăng (VAT) theo quy định hiện hành, nhưng chưa bao gồm phí vận chuyển (trừ khi có ghi chú khác). Giá có thể thay đổi tùy từng thời điểm mà không cần báo trước.  
                        </p>
                        
                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            3. Hình thức thanh toán
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className="font-bold">Thanh toán:</span> MEBIFARM hỗ trợ phương thức chuyển khoản ngân hàng trên website và ứng dụng MEBIFARM. 
                        </p>


                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            4. Hình thức và Phạm vi giao hàng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className="font-bold">Phạm vi phục vụ:</span> Hiện tại MEBIFARM
                            {" "} 
                            <span className="font-bold">chỉ tiếp nhận và giao hàng</span> đối với các đơn hàng trong 
                            {" "}
                            <span className='font-bold'>khu vực Thành phố Hồ Chí Minh.</span>
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            5. Chính sách Hủy đơn hàng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Thời điểm hủy đơn:</span> Khách hàng chỉ được phép hủy đơn hàng khi trạng thái trên hệ thống hiển thị là &quot;Chờ xác nhận&quot; hoặc &quot;Đang xử lý&quot;. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Đơn hàng đang giao:</span> Do đặc thù mặt hàng thực phẩm, nông sản và trứng gia cầm có thời hạn bảo quản ngắn và dễ hỏng, Khách hàng không được phép hủy đơn khi trạng thái đã chuyển sang &quot;Đang giao hàng&quot;. Trong trường hợp từ chối nhận hàng không có lý do chính đáng ở giai đoạn này, Khách hàng có thể phải chịu toàn bộ phí vận chuyển và phí hoàn hàng. 
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            6. Giao nhận và Kiểm tra hàng hóa
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Thời gian giao hàng:</span> MEBIFARM cam kết giao hàng theo đúng khung giờ dự kiến hoặc chu kỳ đã thỏa thuận. Thời gian giao hàng có thể xê dịch do các yếu tố bất khả kháng (thời tiết, thiên tai, giao thông). 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Đặc thù sản phẩm:</span> Do tính chất dễ vỡ và yêu cầu bảo quản khắt khe của thực phẩm, Khách hàng vui lòng sắp xếp nhận hàng ngay khi đối tác vận chuyển liên hệ. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Kiểm hàng (Đồng kiểm):</span> Khách hàng được quyền kiểm tra ngoại quan (số lượng, tình trạng đóng gói, tình trạng vỡ/hỏng bề mặt) cùng nhân viên giao hàng trước khi nhận. Khách hàng vui lòng quay video/chụp ảnh lúc mở hộp để làm cơ sở giải quyết khiếu nại. 
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            7. Chính sách Đổi trả và Hoàn tiền
                        </h3>

                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Điều kiện đổi trả:</span> MEBIFARM hỗ trợ đổi trả hoặc hoàn tiền đối với các trường hợp:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000]">
                            <li>Giao sai sản phẩm, thiếu số lượng.</li>
                            <li>Sản phẩm bị dập nát, nứt vỡ hoặc biến chất do lỗi trong quá trình vận chuyển của MEBIFARM.</li>
                        </ul>

                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Thời gian khiếu nại:</span> Khách hàng cần thông báo cho bộ phận Chăm sóc khách hàng kèm theo bằng chứng (hình ảnh/video) trong vòng <span className='font-bold'>24 giờ</span> kể từ khi nhận hàng. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Hình thức hoàn tiền:</span> Tiến trình hoàn tiền hoặc giao hàng thay thế sẽ được xử lý trong vòng 14 ngày làm việc qua phương thức thỏa thuận với Khách hàng. 
                        </p>

                    </div>
                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-6 mb-4 uppercase">
                            C. CHÍNH SÁCH THÀNH VIÊN MEBIFARM
                        </h2>

                        <div className="overflow-x-auto my-6">
                            <table className="w-full border-collapse border border-gray-200 text-center text-sm md:text-base">
                                <thead>
                                    <tr>
                                        <th className="bg-[#E85D33] text-white p-3 border border-gray-200 w-[20%] uppercase text-left">Hạng</th>
                                        <th className="text-[#E85D33] p-3 border border-gray-200 w-[20%] uppercase font-bold text-center">Bạc</th>
                                        <th className="text-[#E85D33] p-3 border border-gray-200 w-[20%] uppercase font-bold text-center">Vàng</th>
                                        <th className="text-[#E85D33] p-3 border border-gray-200 w-[20%] uppercase font-bold text-center">Kim cương</th>
                                        <th className="text-[#E85D33] p-3 border border-gray-200 w-[20%] uppercase font-bold text-center">Bạch kim</th>
                                    </tr>
                                </thead>
                                <tbody className="text-[#000000]">
                                    <tr>
                                        <td className="bg-[#E85D33] text-white p-3 border border-gray-200 uppercase text-left">
                                            Điều kiện nâng hạng<br />
                                            <span className='font-bold'>(*) Tổng điểm sau khi quy đổi</span>
                                        </td>
                                        <td className="p-3 border border-gray-200 font-bold">Đăng ký miễn phí</td>
                                        <td className="p-3 border border-gray-200 font-bold">≥ 2,000 điểm</td>
                                        <td className="p-3 border border-gray-200 font-bold">≥ 5,000 điểm</td>
                                        <td className="p-3 border border-gray-200 font-bold">≥ 10,000 điểm</td>
                                    </tr>
                                    <tr>
                                        <td rowSpan={2} className="bg-[#E85D33] text-white p-3 border border-gray-200 uppercase text-left">
                                            Tỷ lệ điểm thưởng cộng thêm ở từng hạng thành viên
                                        </td>
                                        <td className="p-3 border border-gray-200 font-bold">1</td>
                                        <td className="p-3 border border-gray-200 font-bold">1.1</td>
                                        <td className="p-3 border border-gray-200 font-bold">1.2</td>
                                        <td className="p-3 border border-gray-200 font-bold">1.3</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border border-gray-200 font-bold">1,000đ = 1 điểm</td>
                                        <td className="p-3 border border-gray-200 font-bold">1,000đ = 1.1 điểm</td>
                                        <td className="p-3 border border-gray-200 font-bold">1,000đ = 1.15 điểm</td>
                                        <td className="p-3 border border-gray-200 font-bold">1,000đ = 1.2 điểm</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div> 


                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            1. Quy định nâng/ giảm hạng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Hệ thống gồm 4 hạng: Bạc, Vàng, Bạch Kim, Kim Cương. Mọi khách hàng mới mặc định được xếp vào hạng Bạc. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Xét hạng thàng viên:</span> Cuối mỗi chu kỳ 12 tháng, hệ thống sẽ xét lại tổng điểm tích lũy của khách hàng trong kỳ vừa qua: 
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000]">
                            <li>Nếu khách{" "}<span className='font-bold'>đạt đủ</span> mốc điểm yêu cầu của hạng hiện tại → giữ nguyên hạng. Nếu khách{" "}
                            <span className='font-bold'>không đạt</span> mốc điểm yêu cầu → hạ xuống hạng thấp hơn liền kề (ví dụ: Kim Cương → Bạch Kim). Việc tiêu điểm đổi voucher{" "}
                            <span className='font-bold'>không</span> ảnh hưởng đến tổng điểm tích lũy dùng để xét hạng. </li>
                        </ul>

                        <p className="text-sm md:text-base text-[#000000]">
                            <span className='font-bold'>Hạng thành viên được tăng lên</span> ngay lập tức khi khách có điểm tích luỹ đạt đủ mốc điểm. Chu kỳ xét lại hạng: 12 tháng. 
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            2. Cơ Chế Hết Hạn Điểm
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Điểm tích lũy{" "}<span className='font-bold'>không</span> tồn tại vĩnh viễn. Kỳ tích lũy kéo dài{" "}<span className='font-bold'>1 năm</span> (từ tháng 1đến tháng 12). Toàn bộ điểm chưa sử dụng sẽ{" "}
                            <span className='font-bold'>hết hạn vào đầu tháng 1 của năm tiếp theo.</span>
                        </p>
                        <p className="text-sm md:text-base text-[#000000] italic">
                            Ví dụ: Điểm kiếm được trong bất kỳ thời điểm nào từ tháng 1/2026 đến tháng 12/2026 đều sẽ hết hạn vào hết tháng 1/2027 nếu chưa được sử dụng. 
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            3. Quy định tích điểm
                        </h3>

                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000]">
                            <li>Điểm tích lũy chỉ được tích dựa trên giá trị đơn hàng thực trả (sau khuyến mãi, không bao gồm phí vận chuyển)</li>
                            <li>Điểm tích lũy sẽ được tích vào tài khoản Khách hàng ngay khi giao hàng thành công.</li>
                            <li>Tích lũy điểm dựa trên tổng chi tiêu: <span className='font-bold'>1,000đ = 1 điểm</span> (kèm chính sách Tỷ lệ điểm thưởng cộng thêm ở từng hạng thành viên).</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-6 mb-4 uppercase">
                            D. CHÍNH SÁCH BẢO MẬT
                        </h2>

                        <p className="text-sm md:text-base text-[#000000]">
                            MEBIFARM công nhận và tôn trọng thông tin bảo mật của các cá nhân đăng nhập vào Website & Ứng dụng của MEBIFARM. MEBIFARM cam kết sẽ bảo mật những thông tin mang tính riêng tư của khách hàng. Quý khách hàng vui lòng đọc bản
                            {" "}
                            <Link href="https://mebifarm.vn/privacy" target="_blank" className="underline hover:text-[#E85D33] italic">Chính sách bảo mật</Link>{" "}
                            dưới đây để hiểu hơn những cam kết mà chúng tôi thực hiện. 
                        </p>
                        <p className="text-sm md:text-base text-[#000000]">
                            MEBIFARM có thể điều chỉnh chính sách bảo mật này bất cứ khi nào chúng tôi thấy cần thiết, vì vậy vui lòng đăng nhập vào Website & Ứng dụng của MEBIFARM thường xuyên để cập nhật thông tin mới.                         
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mt-6 mb-4 uppercase">
                            E. ĐIỀU KHOẢN, ĐIỀU KIỆN SỬ DỤNG WEBSITE & ỨNG DỤNG
                        </h2>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            1. Tài khoản người dùng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000] pl-2 md:pl-4">
                            1.1 Khi đăng ký tài khoản, Người dùng cam kết cung cấp thông tin đầy đủ, chính xác và cập nhật khi có thay đổi.
                        </p>
                        <p className="text-sm md:text-base text-[#000000] mt-2 pl-2 md:pl-4">
                            1.2 Người dùng có trách nhiệm:
                        </p>
                        <ul className="list-disc space-y-1 text-sm md:text-base text-[#000000] mt-1 pl-8 md:pl-12">
                            <li>Bảo mật thông tin đăng nhập;</li>
                            <li>Hạn chế việc truy cập trái phép vào tài khoản;</li>
                            <li>Chịu trách nhiệm đối với toàn bộ hoạt động phát sinh từ tài khoản của mình.</li>
                        </ul>
                        <p className="text-sm md:text-base text-[#000000] mt-2 pl-2 md:pl-4">
                            1.3 Người dùng không được phép:
                        </p>
                        <ul className="list-disc space-y-1 text-sm md:text-base text-[#000000] mt-1 pl-8 md:pl-12">
                            <li>Sử dụng tài khoản của người khác khi chưa có sự cho phép;</li>
                            <li>Thực hiện các hành vi gian lận, giả mạo hoặc gây nhầm lẫn.</li>
                        </ul>
                        <p className="text-sm md:text-base text-[#000000] mt-2 pl-2 md:pl-4">
                            1.4 Người dùng phải thông báo ngay cho MEBIFARM khi phát hiện bất kỳ hành vi truy cập trái phép hoặc rủi ro bảo mật liên quan đến tài khoản.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            2. Quyền truy cập và sử dụng nền tảng
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            MEBIFARM cho phép Người dùng sử dụng Nền tảng cho mục đích cá nhân và hợp pháp theo quy định của pháp luật.
                        </p>
                        <p className="text-sm md:text-base text-[#000000] mt-2">
                            Người dùng không được thực hiện các hành vi sau:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mt-1">
                            <li>Sao chép, phân phối hoặc khai thác nội dung trái phép;</li>
                            <li>Can thiệp, gây gián đoạn hoặc phá hoại hệ thống;</li>
                            <li>Sử dụng công cụ tự động (bot, script...) gây quá tải hệ thống;</li>
                            <li>Thu thập, khai thác dữ liệu trái phép.</li>
                        </ul>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            3. Nội dung do người dùng cung cấp
                        </h3>
                        <p className="text-sm md:text-base text-[#000000] pl-2 md:pl-4">
                            3.1 Người dùng có thể cung cấp nội dung trên Nền tảng, bao gồm nhưng không giới hạn:
                        </p>
                        <ul className="list-disc space-y-1 text-sm md:text-base text-[#000000] mt-1 pl-8 md:pl-12">
                            <li>Hình ảnh khiếu nại sản phẩm;</li>
                            <li>Ảnh đại diện (profile);</li>
                            <li>Đánh giá, nhận xét hoặc phản hồi.</li>
                        </ul>
                        <p className="text-sm md:text-base text-[#000000] mt-2 pl-2 md:pl-4">
                            3.2 Người dùng cam kết:
                        </p>
                        <ul className="list-disc space-y-1 text-sm md:text-base text-[#000000] mt-1 pl-8 md:pl-12">
                            <li>Có đầy đủ quyền sở hữu hoặc quyền sử dụng hợp pháp đối với nội dung đã cung cấp;</li>
                            <li>Nội dung không vi phạm quy định pháp luật hoặc quyền, lợi ích hợp pháp của bên thứ ba.</li>
                        </ul>
                        <p className="text-sm md:text-base text-[#000000] mt-2 pl-2 md:pl-4">
                            3.3 Người dùng đồng ý cho MEBIFARM quyền:
                        </p>
                        <ul className="list-disc space-y-1 text-sm md:text-base text-[#000000] mt-1 pl-8 md:pl-12">
                            <li>Lưu trữ, xử lý và sử dụng nội dung;</li>
                            <li>Khai thác nội dung cho mục đích vận hành hệ thống, cải thiện chất lượng dịch vụ và chăm sóc khách hàng.</li>
                        </ul>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            4. Quyền sở hữu trí tuệ
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Toàn bộ nội dung trên Nền tảng, bao gồm nhưng không giới hạn:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mt-1">
                            <li>Nhãn hiệu, logo;</li>
                            <li>Hình ảnh, nội dung sản phẩm;</li>
                            <li>Thiết kế, mã nguồn hệ thống;</li>
                        </ul>
                        <p className="text-sm md:text-base text-[#000000] mt-2">
                            đều thuộc quyền sở hữu của MEBIFARM hoặc bên cấp phép hợp pháp.
                        </p>
                        <p className="text-sm md:text-base text-[#000000] mt-2">
                            Nghiêm cấm mọi hành vi sao chép, sử dụng hoặc khai thác khi chưa có sự chấp thuận bằng văn bản.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            5. Thay đổi điều khoản
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            MEBIFARM có quyền sửa đổi, bổ sung hoặc cập nhật Điều khoản này tại bất kỳ thời điểm nào nhằm phù hợp với hoạt động kinh doanh và quy định pháp luật.
                        </p>
                        <p className="text-sm md:text-base text-[#000000] mt-2">
                            Các thay đổi sẽ có hiệu lực kể từ thời điểm được công bố trên Nền tảng. Người dùng có trách nhiệm chủ động theo dõi và cập nhật.
                        </p>

                        <h3 className="text-base md:text-lg font-bold text-[#000000] mt-4 mb-2">
                            6. Thông tin liên hệ
                        </h3>
                        <p className="text-sm md:text-base text-[#000000]">
                            Mọi thắc mắc, khiếu nại hoặc yêu cầu hỗ trợ, Khách hàng vui lòng liên hệ:
                        </p>
                        <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mt-2">
                            <li><strong>Đơn vị quản lý</strong>: Công ty Cổ phần Mebi Farm</li>
                            <li><strong>Hotline</strong>: 1900 588 874</li>
                            <li><strong>Email</strong>: <a href="mailto:info@mebifarm.vn" className="underline hover:text-[#E85D33]">info@mebifarm.vn</a></li>
                            <li><strong>Địa chỉ</strong>: Thôn Hiệp Hòa, Xã Sơn Mỹ, Tỉnh Lâm Đồng.</li>
                        </ul>
                    </div>

                </div>
            </div>  
        </div>
    );
};

export default TermsOfService;