import React from 'react'

const PaymentPolicy = () => {
    return (
        <div className='flex flex-col w-full max-w-[800px] bg-white p-4 md:p-8 mx-auto rounded-[8px] shadow-sm'>
            <h1 className="text-[26px] md:text-4xl font-bold text-[#000000] leading-tight text-center mb-4">
                CHÍNH SÁCH THANH TOÁN <span className='whitespace-nowrap'>HOA HỒNG</span>
            </h1>

            <div>
                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    1. Mục đích
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Chính sách này nhằm thiết lập một quy trình rõ ràng, minh bạch và hiệu quả cho việc thanh toán hoa hồng nhằm đảm bảo quyền lợi tài chính của Cộng tác viên theo đúng quy định của MebiFarm.
                </p>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    2. Điều kiện rút hoa hồng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    Cộng tác viên có thể gửi yêu cầu rút hoa hồng khi đáp ứng đầy đủ các điều kiện sau:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Tài khoản Cộng tác viên đang hoạt động bình thường và không bị vô hiệu hóa.</li>
                    <li>Có số dư hoa hồng khả dụng trong tài khoản.</li>
                    <li>Số tiền yêu cầu rút đạt hoặc vượt mức rút tối thiểu được quy định.</li>
                </ul>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    3. Mức rút tối thiểu và tối đa
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    <strong>Mức rút tối thiểu:</strong> 10.000 VNĐ (Mười nghìn đồng).
                </p>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    <strong>Mức rút tối đa:</strong> Bằng số dư hoa hồng khả dụng hiện có trong tài khoản của Cộng tác viên.
                </p>
                <p className="text-[13px] md:text-[15px] italic text-[#EB5E25] mb-4">
                    Lưu ý: Mức rút tối thiểu có thể được MebiFarm điều chỉnh theo từng thời kỳ và sẽ được thông báo đến Cộng tác viên.
                </p>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    4. Hoa hồng khả dụng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    Hoa hồng khả dụng là số tiền hoa hồng mà Cộng tác viên có thể yêu cầu rút. Số dư này được xác định dựa trên công thức sau:
                </p>
                <div className="bg-[#FFF8F5] p-4 rounded-[8px] mb-4 border border-[#F5E6E0]">
                    <code className="text-xs md:text-sm text-[#EB5E25] font-bold font-mono">
                        Hoa hồng khả dụng = Hoa hồng đã xác nhận - Hoa hồng đang chờ rút - Hoa hồng đã thanh toán
                    </code>
                </div>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    5. Quy trình rút hoa hồng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Quy trình xử lý yêu cầu rút hoa hồng được thực hiện theo các bước sau:
                </p>
                <ul className="list-disc space-y-2 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li><strong>CTV tạo yêu cầu rút hoa hồng:</strong> Cộng tác viên truy cập vào hệ thống và tạo yêu cầu rút số tiền hoa hồng mong muốn.</li>
                    <li><strong>MebiFarm tiếp nhận và kiểm tra:</strong> MebiFarm sẽ tiếp nhận yêu cầu và tiến hành kiểm tra tính hợp lệ của số dư hoa hồng cũng như các thông tin liên quan.</li>
                    <li><strong>Duyệt hoặc từ chối yêu cầu:</strong> Dựa trên kết quả kiểm tra, MebiFarm sẽ duyệt hoặc từ chối yêu cầu rút hoa hồng. Trong trường hợp từ chối, lý do sẽ được thông báo đến Cộng tác viên.</li>
                    <li><strong>Chuyển khoản ngân hàng:</strong> Nếu yêu cầu được duyệt, MebiFarm sẽ thực hiện chuyển khoản số tiền hoa hồng vào tài khoản ngân hàng mà Cộng tác viên đã cung cấp.</li>
                    <li><strong>Hoàn thành:</strong> Giao dịch hoàn tất khi Cộng tác viên nhận được tiền vào tài khoản ngân hàng của mình.</li>
                </ul>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    6. Phương thức thanh toán
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    MebiFarm sẽ thực hiện thanh toán hoa hồng cho Cộng tác viên thông qua phương thức chuyển khoản ngân hàng. Để đảm bảo quá trình thanh toán diễn ra thuận lợi, Cộng tác viên cần cung cấp đầy đủ và chính xác các thông tin sau:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Tên Ngân hàng.</li>
                    <li>Số tài khoản ngân hàng.</li>
                    <li>Tên chủ tài khoản.</li>
                </ul>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    7. Từ chối thanh toán
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    MebiFarm có quyền từ chối thực hiện thanh toán hoa hồng trong các trường hợp sau:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Thông tin tài khoản ngân hàng do Cộng tác viên cung cấp không chính xác hoặc không hợp lệ.</li>
                    <li>Hoa hồng phát sinh được xác định là do hành vi gian lận hoặc vi phạm các chính sách của MebiFarm.</li>
                    <li>Cộng tác viên vi phạm nghiêm trọng các điều khoản và điều kiện của chương trình.</li>
                </ul>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    8. Khiếu nại
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    Cộng tác viên có quyền gửi khiếu nại liên quan đến các vấn đề sau:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Doanh thu ghi nhận không chính xác.</li>
                    <li>Sai sót trong việc tính toán hoa hồng.</li>
                    <li>Các vấn đề phát sinh trong quá trình xử lý yêu cầu rút tiền.</li>
                </ul>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Mọi khiếu nại cần được gửi trong thời hạn quy định bởi MebiFarm và sẽ được xem xét theo quy trình giải quyết khiếu nại nội bộ.
                </p>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    9. Điều chỉnh chính sách
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2">
                    MebiFarm bảo lưu quyền điều chỉnh, bổ sung hoặc thay đổi các nội dung sau theo từng thời kỳ:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Mức rút tối thiểu.</li>
                    <li>Phương thức thanh toán.</li>
                    <li>Thời gian xử lý thanh toán.</li>
                </ul>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Mọi thay đổi sẽ được MebiFarm thông báo đến Cộng tác viên thông qua Website, Mobile App hoặc Email.
                </p>
            </div>
        </div>
    )
}

export default PaymentPolicy