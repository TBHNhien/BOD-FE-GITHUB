'use client';
import NewsContainer from '@/components/news/NewsContainer';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import React from 'react'

const Content2 = () => {
    return (
        <NewsContainer
            bannerImage={appImages.bannerBlog2.src}
            bannerTitle=''
            bannerTime=''
            bannerRole=''
        >
            <div className='flex flex-col gap-6 p-4 md:p-8'>
                <h1
                    className='text-[20px] font-black uppercase leading-[28px] text-[#0A0A0A] md:text-[36px] md:leading-[40px]'
                >
                    DOANH NGHIỆP TRƯỚC BÀI TOÁN CHUYỂN ĐỔI XANH TRONG KỶ NGUYÊN MỚI
                </h1>
                <div className='flex items-center gap-4 mb-4 md:mb-8'>
                    <div className='flex items-center gap-1'>
                        <Image
                            src={appImages.iconCalendarDays}
                            alt='time'
                            width={24}
                            height={24}
                        />
                        <span className='text-sm text-[#737373] leading-5'>Tháng 8 27, 2025</span>
                    </div>
                    <div className='flex items-center gap-1'>
                        <Image
                            src={appImages.iconUser}
                            alt='role'
                            width={24}
                            height={24}
                        />
                        <span className='text-sm text-[#737373] leading-5'>Admin</span>
                    </div>
                </div>
            </div>

            <div className="border-t border-[#EB5E25]"></div>

            <div className='mt-4 flex flex-col gap-[48px] p-4 md:p-8'>
                <div className='w-full pl-6  border-l-4 border-[#EB5E25]'>
                    <p className='text-[20px] font-bold leading-7 text-[#737373]'>
                        “Trong Bối Cảnh Các Tiêu Chuẩn Môi Trường, Phát Thải Và Phát Triển Bền Vững Ngày Càng Trở Thành “Giấy Thông Hành” Của Hàng Hóa Trên Thị Trường Quốc Tế, Câu Chuyện Xanh Hóa Sản Xuất Đã Vượt Ra Khỏi Phạm Vi Lựa Chọn Tự Nguyện Để Trở Thành Yêu Cầu Bắt Buộc.”
                    </p>
                </div>

                <p className='leading-6 font-normal'>Đây là nhận định của các diễn giả tại toạ đàm “Chuyển đổi xanh trong kỷ nguyên mới” trong khuôn khổ chương trình tọa đàm nghệ thuật với chủ đề “Vì một tương lai xanh” do Đài Phát thanh và Truyền hình TP.HCM (HTV) tổ chức sáng ngày 29/1.</p>

                <div className='flex flex-col gap-8'>
                    <div className='flex flex-col gap-3'>
                        <h3 className='text-lg font-bold leading-7'>“Giấy thông hành”, nhưng không dễ có</h3>
                        <p className='font-normal leading-6'>Theo bà Lâm Thúy Ái – Giám đốc Công ty CP Mebi Farm cho rằng thị trường và người tiêu dùng cũng đang thay đổi nhanh chóng. Người mua ngày càng kiểm tra kỹ thông tin sản phẩm, từ nguồn gốc, tiêu chuẩn, đến phản hồi thị trường trước khi đưa ra quyết định. Khi “màu xanh” đã trở thành một giá trị trong nhận thức xã hội, hành vi tiêu dùng tất yếu sẽ ưu tiên những sản phẩm minh bạch, bền vững, qua đó tạo áp lực buộc DN phải thay đổi.</p>
                    </div>
                    <div>
                        <Image
                            src={appImages.talkShowBlog2}
                            alt='Mebi Farm tại sự kiện'
                            className='w-full h-[506px] object-cover rounded-[8px]'
                        />
                    </div>
                    <div className='flex flex-col gap-3 font-normal leading-6'>
                        <p>Không chỉ dừng ở yêu cầu sản xuất sạch, DN còn phải tính toán sao cho giá thành sản phẩm đủ hợp lý để tiếp cận số đông người tiêu dùng. Để làm được điều đó, nhiều DN buộc phải tối ưu từng khâu trong chuỗi sản xuất, từ logistics, nguồn nguyên liệu đến việc đầu tư nhà máy sản xuất thức ăn tại chỗ nhằm giảm chi phí vận chuyển. Việc tận dụng phụ phẩm để tạo thêm nguồn thu cũng là cách giúp “kéo” giá thành xuống mức chấp nhận được, nhưng không phải DN nào cũng đủ nguồn lực và kiên nhẫn để theo đuổi</p>
                        <p>Trong khi đó, nghịch lý được bà Ái chỉ ra là tín dụng xanh hiện vẫn chưa đến đúng thời điểm với DN. Phần lớn phải tự đầu tư, tự hoàn tất các tiêu chuẩn, chứng nhận trước, rồi mới có cơ hội tiếp cận nguồn vốn “xanh” ưu đãi.</p>
                    </div>
                </div>

                <div className='px-[36px] py-[40px] text-[#EB5E25] border-y-2 border-[#EB5E25] text-[16px] leading-6 md:text-[24px] md:leading-8 font-bold text-center'>
                    <p>‘’Thực tế này được minh chứng rõ qua câu chuyện của Mebi Farm. Bà Lâm Thúy Ái cho biết, mô hình trang trại chăn nuôi và sản xuất trứng gia cầm công nghệ cao tại Lâm Đồng của DN xây dựng trên nền tảng kinh tế tuần hoàn, nhưng đòi hỏi chi phí đầu tư ban đầu rất lớn.’’</p>
                </div>

                <div className='flex flex-col gap-3 mb-[48px]'>
                    <h3 className='text-[18px] font-bold leading-7'>DN chủ động tìm lối “xanh”</h3>
                    <p className='leading-6 font-normal'>Trong bối cảnh đó, các diễn giả cho rằng DN không thể chờ đợi đủ điều kiện lý tưởng mới bắt đầu chuyển đổi xanh. Trước hết, chuyển đổi cần bắt đầu từ tư duy quản trị. Một hướng đi được nhiều DN lựa chọn là áp dụng kinh tế tuần hoàn ngay trong nội bộ. Theo bà Lâm Thúy Ái, thay vì coi phụ phẩm là chi phí xử lý, DN cần nhìn chúng như một nguồn tài nguyên thứ cấp. Việc biến đầu ra của công đoạn này thành đầu vào cho công đoạn khác không chỉ giúp giảm chất thải ra môi trường, mà còn tạo thêm nguồn thu, góp phần hạ giá thành sản phẩm.</p>
                    <p className='leading-6 font-normal'>Chương trình tọa đàm nghệ thuật với chủ đề “Vì một tương lai xanh” nằm trong chiến dịch cộng đồng “Cùng HTV hành động xanh”, đóng vai trò là nhịp cầu kết nối cộng đồng, doanh nghiệp và các chuyên gia trong hành trình bảo vệ môi trường và phát triển bền vững. Tại sự kiện, HTV cũng đã chính thức công bố và giới thiệu Hoa hậu Ngọc Châu trong vai trò “Đại sứ xanh HTV 2026”.</p>
                </div>
            </div>
        </NewsContainer>
    )
}

export default Content2