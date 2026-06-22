'use client'

import { appImages } from '@/constants/appInfo'
import Image from 'next/image'
import React from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'
import { ContractInfo } from '@/interface/auth'
import { companyInfo } from '../constants'

interface ContractProps {
    data: ContractInfo
    agreed: boolean;
    setAgreed: React.Dispatch<React.SetStateAction<boolean>>;
    loadingAccept: boolean;
    handleAcceptConfirm: () => void;
    setOpenReject: React.Dispatch<React.SetStateAction<boolean>>;
}

const Contract = ({
    data,
    agreed,
    setAgreed,
    loadingAccept,
    handleAcceptConfirm,
    setOpenReject,
}: ContractProps) => {

    return (
        <div className="w-full bg-[#FFFFFF] flex flex-col rounded-md overflow-hidden">
            <div className="px-6 py-4 items-center flex-shrink-0 w-full border-b border-[#E5E5E5]">
                <h1 className="text-base font-bold text-[#0A0A0A]">Thông tin hợp đồng</h1>
            </div>

            <div className="w-full flex flex-col md:flex-row gap-[18px] px-4 py-[22px] items-start md:items-center justify-between">
                <div className='flex items-center justify-center'>
                    <h3 className="text-base font-bold text-[#0A0A0A]">HỢP ĐỒNG CỘNG TÁC VIÊN </h3>
                </div>
                <div className='flex flex-col gap-1'>
                    <p className='text-sm font-light text-[#0A0A0A]'>Số hợp đồng: <span className='font-medium'>{data?.contractNumber || '--'}</span></p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Ngày ký: <span className='font-medium'>{data?.signedDate || '--'}</span> </p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Hợp đồng này được lập và có hiệu lực kể từ ngày ký giữa:</p>
                </div>
            </div>

            <div className='flex flex-col p-4 gap-[18px]'>
                <div className='flex gap-3 p-4 rounded-md border border-[#E5E5E5] bg-[#FFFFFF] items-start'>
                    <Image
                        src={appImages.userAff}
                        alt="userAff"
                        width={32}
                        height={32}
                    />
                    <div className='flex flex-col gap-1'>
                        <p className='text-sm font-light text-[#0A0A0A]'>BÊN A – DOANH NGHIỆP </p>
                        <p className='text-sm font-medium text-[#0A0A0A]'>{companyInfo.name}</p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Tên quốc tế: <span className='font-medium'>{companyInfo.nameInternational}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Tên viết tắt: <span className='font-medium'>{companyInfo.nameAbbreviated}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Mã số thuế: <span className='font-medium'>{companyInfo.taxCode}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Địa chỉ: <span className='font-medium'>{companyInfo.address}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Người đại diện: <span className='font-medium'>{companyInfo.representative}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Điện thoại: <span className='font-medium'>{companyInfo.phone}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Ngành nghề kinh doanh chính: <span className='font-medium'>{companyInfo.businessLicense}</span></p>
                    </div>

                </div>
                <div className='flex gap-3 items-start p-4 rounded-md border border-[#E5E5E5] bg-[#FFFFFF]'>
                    <Image
                        src={appImages.userAff}
                        alt="userAff"
                        width={32}
                        height={32}
                    />
                    <div className='flex flex-col gap-1'>
                        <p className='text-sm font-light text-[#0A0A0A]'>BÊN B - CỘNG TÁC VIÊN</p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Họ và tên: <span className='font-medium'>{data?.fullName || '--'}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Số điện thoại: <span className='font-medium'>{data?.phoneNumber || '--'}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Email: <span className='font-medium'>{data?.email || '--'}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Mã cộng tác viên: <span className='font-medium'>{data?.referralCode || '--'}</span></p>
                        <p className='text-sm font-light text-[#0A0A0A]'>Mã giới thiệu: <span className='font-medium'>{data?.referralCode || '--'}</span></p>
                    </div>
                </div>
            </div>
            <div className='p-4 flex flex-col gap-4'>
                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 1. MỤC ĐÍCH HỢP TÁC</h3>
                    <p className='text-sm font-medium text-[#000000]'>Bên A đồng ý cho Bên B tham gia chương trình Cộng tác viên Affiliate nhằm:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Giới thiệu sản phẩm của Mebi Farm tới khách hàng</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Chia sẻ link/mã giới thiệu sản phẩm</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Nhận hoa hồng từ các đơn hàng hợp lệ phát sinh từ hoạt động giới thiệu</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tham gia các chương trình ưu đãi và hỗ trợ dành cho cộng tác viên của bên A</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tuân thủ các quy định của chương trình Cộng tác viên Affiliate của bên A</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 2. PHẠM VI HỢP TÁC</h3>
                    <p className='text-sm font-medium text-[#000000]'>2.1. Hình thức hoạt động</p>
                    <p className='text-sm font-medium text-[#0A0A0A]'>Bên B được phép giới thiệu và quảng bá sản phẩm của Bên A thông qua:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Link giới thiệu (Referral Link);</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Mã giới thiệu (Referral Code);</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Các nền tảng mạng xã hội;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Website cá nhân;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Các kênh online/offline hợp pháp khác.</li>
                    </ul>

                    <p className='text-sm font-medium text-[#000000] mt-2'>2.2. Quy định đối với cộng tác viên</p>
                    <p className='text-sm font-medium text-[#0A0A0A]'>Bên B cam kết:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không mạo danh thương hiệu Mebi Farm;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không đăng tải thông tin sai sự thật;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không spam quảng cáo trái phép;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không sử dụng hình ảnh hoặc nội dung gây ảnh hưởng đến uy tín thương hiệu;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không tự ý thay đổi giá bán sản phẩm;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không thực hiện hành vi gian lận đơn hàng hoặc lợi dụng chính sách khuyến mãi.</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 3. CHÍNH SÁCH HOA HỒNG, RÚT HOA HỒNG VÀ THANH TOÁN</h3>
                    <p className='text-sm font-medium text-[#000000]'>3.1 Điều kiện ghi nhận hoa hồng</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B được ghi nhận hoa hồng đối với các đơn hàng phát sinh từ Referral Link hoặc Referral Code của Bên B.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hoa hồng được hệ thống ghi nhận khi đơn hàng được thanh toán thành công và chuyển sang trạng thái Đang soạn hàng hoặc trạng thái tương đương theo quy định của hệ thống.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Đối với các đơn hàng ở trạng thái Chờ thanh toán, hoa hồng chỉ được xem là tạm tính và Bên B chưa được quyền rút khoản hoa hồng này.</li>
                    </ul>

                    <p className='text-sm font-medium text-[#000000] mt-2'>3.2 Chính sách thanh toán</p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Hoa hồng của Bên B trên hệ thống có thể bao gồm:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hoa hồng chờ xác nhận: hoa hồng tạm tính từ đơn hàng chưa thanh toán thành công.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hoa hồng khả dụng: hoa hồng đã được ghi nhận sau khi đơn hàng thanh toán thành công và đủ điều kiện rút.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hoa hồng đang chờ rút: hoa hồng đã được Bên B gửi yêu cầu rút và đang chờ Bên A xử lý.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hoa hồng đã thanh toán: hoa hồng đã được Bên A thanh toán thành công cho Bên B.</li>
                    </ul>

                    <p className='text-sm font-medium text-[#000000] mt-2'>3.3 Điều chỉnh hoa hồng</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B được gửi yêu cầu rút hoa hồng khi có số dư hoa hồng khả dụng trên hệ thống.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Số tiền yêu cầu rút không được vượt quá số dư hoa hồng khả dụng tại thời điểm gửi yêu cầu và phải đáp ứng ngưỡng rút tối thiểu nếu Bên A có quy định.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Sau khi Bên B gửi yêu cầu rút hoa hồng, hệ thống sẽ tạm giữ số tiền tương ứng cho đến khi yêu cầu được Bên A xử lý.</li>
                    </ul>

                    <p className='text-sm font-medium text-[#000000] mt-2'>3.4. Phương thức thanh toán</p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Bên A thực hiện thanh toán hoa hồng cho Bên B thông qua hình thức chuyển khoản ngân hàng hoặc phương thức thanh toán khác do Bên A hỗ trợ.</p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Bên B có trách nhiệm cung cấp đầy đủ và chính xác thông tin tài khoản nhận thanh toán, bao gồm:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tên ngân hàng;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Số tài khoản;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tên chủ tài khoản.</li>
                    </ul>
                    <p className='text-sm font-light text-[#0A0A0A] mt-1'>Trường hợp thông tin thanh toán do Bên B cung cấp không chính xác hoặc không hợp lệ, Bên A có quyền tạm hoãn hoặc từ chối xử lý yêu cầu rút cho đến khi Bên B cập nhật thông tin hợp lệ.</p>

                    <p className='text-sm font-medium text-[#000000] mt-2'>3.5. Xử lý yêu cầu rút hoa hồng</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên A sẽ tiếp nhận, kiểm tra và xử lý yêu cầu rút hoa hồng của Bên B trên hệ thống quản trị.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Việc thanh toán hoa hồng được thực hiện thủ công bởi Bên A. Sau khi thanh toán thành công, Bên A sẽ cập nhật trạng thái yêu cầu rút sang Đã thanh toán và ghi nhận vào lịch sử rút hoa hồng của Bên B.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Trường hợp yêu cầu rút không hợp lệ, Bên A có quyền từ chối yêu cầu và hoàn lại số tiền đang chờ rút vào số dư hoa hồng khả dụng của Bên B, trừ trường hợp khoản hoa hồng bị thu hồi do vi phạm chính sách.</li>
                    </ul>

                    <p className='text-sm font-medium text-[#000000] mt-2'>3.6. Điều chỉnh, từ chối hoặc thu hồi hoa hồng</p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Bên A có quyền điều chỉnh, từ chối hoặc thu hồi hoa hồng trong các trường hợp sau:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Đơn hàng chưa thanh toán thành công;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Đơn hàng bị hủy trước khi hoàn tất thanh toán;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Đơn hàng phát sinh từ hành vi gian lận;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B tự tạo đơn hàng ảo;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B spam Referral Link hoặc Referral Code;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B lợi dụng chương trình khuyến mãi;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B vi phạm chính sách Cộng tác viên;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Các hành vi gây thiệt hại đến hệ thống, khách hàng hoặc thương hiệu Mebi Farm.</li>
                    </ul>
                    <p className='text-sm font-light text-[#0A0A0A] mt-1'>Trường hợp hoa hồng đã được thanh toán nhưng sau đó phát hiện sai lệch hoặc gian lận, Bên A có quyền yêu cầu Bên B hoàn trả khoản tiền đã nhận hoặc khấu trừ vào các kỳ thanh toán tiếp theo.</p>

                    <p className='text-sm font-medium text-[#000000] mt-2'>3.7. Thay đổi chính sách hoa hồng và thanh toán</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên A có quyền điều chỉnh chính sách hoa hồng, điều kiện ghi nhận hoa hồng, ngưỡng rút tối thiểu, chu kỳ thanh toán và phương thức thanh toán theo từng thời kỳ.</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Các thay đổi sẽ được thông báo cho Bên B thông qua hệ thống, email hoặc các kênh thông báo chính thức khác của Bên A.</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 4. QUYỀN VÀ NGHĨA VỤ CỦA BÊN A</h3>
                    <p className='text-sm font-medium text-[#000000]'>Bên A có trách nhiệm:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Cung cấp hệ thống Affiliate cho Bên B sử dụng;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Ghi nhận đơn hàng hợp lệ;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Cung cấp báo cáo doanh thu và hoa hồng;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Thanh toán hoa hồng theo chính sách hiện hành;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hỗ trợ xử lý các vấn đề liên quan đến chương trình Affiliate.</li>
                    </ul>
                    <p className='text-sm font-medium text-[#000000] mt-2'>Bên A có quyền:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Kiểm tra hoạt động của Bên B;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tạm khóa hoặc chấm dứt tài khoản cộng tác viên vi phạm;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Điều chỉnh chính sách Affiliate theo từng thời kỳ;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Từ chối ghi nhận các đơn hàng không hợp lệ.</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 5. QUYỀN VÀ NGHĨA VỤ CỦA BÊN B</h3>
                    <p className='text-sm font-medium text-[#000000]'>Bên B cam kết:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Cung cấp thông tin chính xác khi đăng ký;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tuân thủ chính sách Affiliate của Bên A;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không thực hiện hành vi gian lận hoặc ảnh hưởng đến hệ thống;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không gây ảnh hưởng đến hình ảnh và thương hiệu của Bên A.</li>
                    </ul>
                    <p className='text-sm font-medium text-[#000000] mt-2'>Bên B được quyền:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Theo dõi doanh thu và hoa hồng trên hệ thống;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Nhận thanh toán hoa hồng theo chính sách;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Được hỗ trợ từ Bên A trong quá trình hợp tác.</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 6. BẢO MẬT THÔNG TIN</h3>
                    <p className='text-sm font-medium text-[#000000]'>Bên B cam kết:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không tiết lộ dữ liệu khách hàng;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không chia sẻ thông tin nội bộ hệ thống;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Không sử dụng dữ liệu vào mục đích trái phép.</li>
                    </ul>
                    <ul className='list-disc list-inside ml-4 mt-2'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Mọi dữ liệu khách hàng, thông tin hệ thống và tài nguyên thuộc quyền sở hữu của bên A;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Nghĩa vụ bảo mật vẫn có hiệu lực kể cả sau khi chấm dứt hợp tác.</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 7. CHẤM DỨT HỢP TÁC</h3>
                    <p className='text-sm font-medium text-[#000000]'>7.1. Thời hạn hợp tác</p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Hợp đồng có hiệu lực kể từ ngày Bên A xác nhận đồng ý điện tử trên hệ thống và kéo dài cho đến khi bị chấm dứt theo quy định của Hợp đồng này.</p>

                    <p className='text-sm font-medium text-[#000000] mt-2'>7.2. Các trường hợp chấm dứt</p>
                    <p className='text-sm font-light text-[#0A0A0A]'>Hợp đồng chấm dứt khi:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Một trong hai bên yêu cầu chấm dứt hợp tác;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên B vi phạm chính sách Affiliate;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Tài khoản cộng tác viên bị vô hiệu hóa;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Bên A ngừng triển khai chương trình Affiliate.</li>
                    </ul>
                    <p className='text-sm font-light text-[#0A0A0A] mt-1'>Sau khi chấm dứt:</p>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Referral Link có thể bị vô hiệu hóa;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Các khoản hoa hồng chưa đủ điều kiện có thể không được thanh toán.</li>
                    </ul>
                </div>

                <div>
                    <h3 className='text-base font-bold text-[#000000]'>ĐIỀU 8. ĐIỀU KHOẢN CHUNG</h3>
                    <ul className='list-disc list-inside ml-4'>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hợp đồng điện tử này có giá trị pháp lý tương đương hợp đồng giấy theo quy định pháp luật Việt Nam;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Thông tin trên hợp đồng được lấy từ dữ liệu tài khoản của Bên B tại thời điểm hợp đồng được tạo;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Trong trường hợp Bên B cập nhật thông tin tài khoản sau khi ký hợp đồng, hợp đồng đã ký sẽ không tự động thay đổi;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Hai bên cam kết thực hiện đúng các điều khoản đã thỏa thuận trong hợp đồng này;</li>
                        <li className='text-sm font-light text-[#0A0A0A]'>Mọi tranh chấp phát sinh sẽ được ưu tiên giải quyết bằng thương lượng. Trường hợp không đạt được thỏa thuận, tranh chấp sẽ được giải quyết theo đúng quy định pháp luật Việt Nam.</li>
                    </ul>
                </div>
            </div>
            <div className="px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4 flex-shrink-0">
                <label className="flex items-center gap-2 select-none text-sm text-gray-800 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="hidden"
                    />
                    <div className={`w-5 h-5 flex items-center justify-center rounded border transition-colors flex-shrink-0 ${agreed
                        ? 'bg-[#EB5E25] border-[#EB5E25]'
                        : 'border-gray-300 bg-white hover:border-[#EB5E25]'
                        }`}>
                        {agreed && (
                            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                        )}
                    </div>
                    <span className="text-sm font-medium text-[#0A0A0A]">
                        Tôi đã đọc, hiểu và đồng ý với nội dung hợp đồng điện tử.
                    </span>
                </label>

                <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    <button
                        type="button"
                        onClick={() => setOpenReject(true)}
                        className="px-4 py-2 w-full md:w-auto border border-[#EB5E25] text-[#EB5E25] bg-white rounded-lg hover:bg-[#FFF8F5] transition-colors text-sm font-semibold whitespace-nowrap"
                    >
                        Không tham gia
                    </button>
                    <button
                        type="button"
                        disabled={!agreed || loadingAccept}
                        onClick={handleAcceptConfirm}
                        className="px-5 py-2 w-full md:w-auto bg-[#EB5E25] hover:bg-[#d4521f] text-white rounded-lg transition-colors text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap flex items-center justify-center min-w-[150px]"
                    >
                        {loadingAccept ? 'Đang xác nhận...' : 'Xác nhận hợp đồng'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Contract