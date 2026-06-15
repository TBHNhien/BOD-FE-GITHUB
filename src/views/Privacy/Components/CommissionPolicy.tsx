import React from 'react'

const CommissionPolicy = () => {
    return (
        <div className='flex flex-col w-full max-w-[800px] bg-white p-4 md:p-8 mx-auto rounded-[8px] shadow-sm'>
            <h1 className="text-[26px] md:text-4xl font-bold text-[#000000] leading-tight text-center mb-4">
                CHÍNH SÁCH HOA HỒNG CTV
            </h1>

            <div>
                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    1. Mục đích
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-2 font-semibold">
                    Chính sách này nhằm mục đích thiết lập một cơ chế rõ ràng và minh bạch trong việc ghi nhận doanh thu và tính toán hoa hồng cho các Cộng tác viên, đảm bảo quyền lợi và nghĩa vụ của các bên liên quan.
                </p>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    2. Điều kiện ghi nhận hoa hồng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Hoa hồng sẽ được MebiFarm ghi nhận cho Cộng tác viên khi tất cả các điều kiện sau được đáp ứng:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Khách hàng truy cập và thực hiện mua hàng thông qua Referral Link và Referral Code riêng biệt của Cộng tác viên.</li>
                    <li>Đơn hàng được hệ thống xác định thuộc về Cộng tác viên đó.</li>
                    <li>Đơn hàng đã được khách hàng thanh toán thành công.</li>
                    <li>Đơn hàng đã chuyển sang trạng thái "Đang soạn hàng" trên hệ thống của Mebi Farm.</li>
                </ul>
                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    3. Trường hợp không ghi nhận hoa hồng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Mebi Farm sẽ từ chối ghi nhận hoa hồng đối với các đơn hàng thuộc một trong các trường hợp sau:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Đơn hàng bị hủy bởi khách hàng hoặc hệ thống.</li>
                    <li>Đơn hàng chưa hoàn tất quá trình thanh toán.</li>
                    <li>Người mua hàng chính là Cộng tác viên (tự mua hàng qua link của mình).</li>
                    <li>Email sử dụng để đặt hàng trùng khớp với Email đăng ký của Cộng tác viên.</li>
                    <li>Số điện thoại sử dụng để đặt hàng trùng khớp với số điện thoại đăng ký của Cộng tác viên.</li>
                    <li>Đơn hàng có dấu hiệu vi phạm các chính sách và quy định của chương trình Cộng tác viên.</li>
                </ul>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    4. Giá trị thanh toán thực tế
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Giá trị thanh toán thực tế là cơ sở để tính toán hoa hồng, xét hạng Cộng tác viên và đánh giá KPI. Giá trị này được xác định theo công thức sau:
                </p>
                <p className="text-sm md:text-base text-[#000000] mb-4 font-semibold">
                    Giá trị thanh toán thực tế = Tổng giá trị đơn hàng - (Voucher + Khuyến mãi + Phí vận chuyển + Các khoản giảm giá khác)
                </p>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    5. Hệ thống xếp hạng Cộng tác viên
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Mebi Farm áp dụng hệ thống xếp hạng Cộng tác viên dựa trên doanh số đạt được, với các mức hoa hồng tương ứng như sau:
                </p>
                <div className="overflow-x-auto mb-6">
                    <table className="min-w-full divide-y divide-[#F5E6E0]/60 text-sm text-[#000000]">
                        <thead>
                            <tr className="bg-[#FFF8F5] text-[#E85D33]">
                                <th className="px-4 py-3 text-left font-bold border-b border-[#F5E6E0]">Hạng</th>
                                <th className="px-4 py-3 text-left font-bold border-b border-[#F5E6E0]">Điều kiện doanh số</th>
                                <th className="px-4 py-3 text-left font-bold border-b border-[#F5E6E0]">Tỷ Lệ Hoa Hồng</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F5E6E0]/60">
                            <tr>
                                <td className="px-4 py-3 font-semibold">Đồng</td>
                                <td className="px-4 py-3">Mặc định </td>
                                <td className="px-4 py-3 text-[#EB5E25] font-bold">5%</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-semibold">Bạc</td>
                                <td className="px-4 py-3">5.000.000 VNĐ </td>
                                <td className="px-4 py-3 text-[#EB5E25] font-bold">7%</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-semibold">Vàng</td>
                                <td className="px-4 py-3">15.000.000 VNĐ </td>
                                <td className="px-4 py-3 text-[#EB5E25] font-bold">9%</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-semibold">Bạch Kim</td>
                                <td className="px-4 py-3">30.000.000 VNĐ </td>
                                <td className="px-4 py-3 text-[#EB5E25] font-bold">12%</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3 font-semibold">Kim Cương</td>
                                <td className="px-4 py-3">50.000.000 VNĐ </td>
                                <td className="px-4 py-3 text-[#EB5E25] font-bold">15%</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    6. Công thức tính hoa hồng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Hoa hồng mà Cộng tác viên nhận được sẽ được tính toán dựa trên công thức sau:
                </p>
                <p className="text-sm md:text-base text-[#000000] mb-4 font-semibold">
                    Hoa hồng = Giá trị thanh toán thực tế × Tỷ lệ hoa hồng theo hạn
                </p>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    7. KPI và Campaign
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Trong quá trình hoạt động, MebiFarm có thể triển khai các chương trình bổ sung nhằm khuyến khích Cộng tác viên, bao gồm:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Chỉ tiêu KPI hàng tháng.</li>
                    <li>Chương trình thưởng doanh số.</li>
                    <li>Các chiến dịch khuyến mãi.</li>
                    <li>Chi tiết về từng chương trình sẽ được MebiFarm công bố riêng biệt đến các Cộng tác viên.</li>
                </ul>

                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    8. Từ chối ghi nhận hoa hồng
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    MebiFarm có quyền từ chối ghi nhận hoa hồng trong các trường hợp sau:
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Đơn hàng bị hủy sau khi đã được ghi nhận.</li>
                    <li>Phát hiện có hành vi gian lận trong quá trình giới thiệu hoặc đặt hàng.</li>
                    <li>Cộng tác viên vi phạm các chính sách và quy định của chương trình.</li>
                    <li>Có sai sót trong quá trình tính toán hoa hồng từ hệ thống.</li>
                </ul>
                <h2 className="text-lg md:text-2xl font-bold text-[#E85D33] border-b border-[#F5E6E0] pb-2 mb-4">
                    9. Điều chỉnh chính sách
                </h2>
                <p className="text-sm md:text-base text-[#000000] mb-4">
                    Mebi Farm bảo lưu quyền điều chỉnh các nội dung sau theo từng thời kỳ. Mọi thay đổi sẽ được Mebi Farm thông báo đến Cộng tác viên thông qua Website, Mobile App hoặc Email.
                </p>
                <ul className="list-disc space-y-1 pl-6 md:pl-8 text-sm md:text-base text-[#000000] mb-4">
                    <li>Hệ thống xếp hạng Cộng tác viên.</li>
                    <li>Tỷ lệ hoa hồng áp dụng cho từng hạng.</li>
                    <li>Các chỉ tiêu KPI.</li>
                    <li>Các chương trình Campaign.</li>
                </ul>
            </div>
        </div>
    )
}

export default CommissionPolicy