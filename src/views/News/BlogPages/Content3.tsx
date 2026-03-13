'use client';
import NewsContainer from '@/components/news/NewsContainer';
import { appImages } from '@/constants/appInfo';
import Image from 'next/image';
import React from 'react'

const Content3 = () => {
    return (
        <NewsContainer
            bannerImage={appImages.newsBannerC3.src}
            bannerTitle='Làm Ra Thực Phẩm Sạch Là Bổn Phận Nhà Sản Xuất'
            bannerTime='Tháng 8 27, 2025'
            bannerRole='Admin'
        >

            <div className='w-full max-w-[921px] rounded-[8px] mx-auto'>
                <div className='flex flex-col gap-4 md:gap-[24px] p-4 pt-0 px-0 '>
                    <div className='w-full md:min-w-[889px] '>
                        <h1
                            className='text-[28px] md:text-[52px] font-black uppercase leading-[36px] md:leading-[60px] tracking-normal font-sans text-[#0A0A0A]'
                            // style={{ verticalAlign: 'middle' }}
                        >
                            LÀM RA THỰC PHẨM SẠCH LÀ BỔN PHẬN NHÀ SẢN XUẤT
                        </h1>
                        <div className='flex items-center gap-4 mt-3'>
                            <div className='flex items-center gap-2'>
                                <Image
                                    src={appImages.iconCalendarDays}
                                    alt='time'
                                    width={20}
                                    height={20}
                                />
                                <span className='text-sm text-[#737373]'>Tháng 8 27, 2025</span>
                            </div>
                            <div className='flex items-center gap-2'>
                                <Image
                                    src={appImages.iconUser}
                                    alt='role'
                                    width={20}
                                    height={20}
                                />
                                <span className='text-sm text-[#737373]'>Admin</span>
                            </div>
                        </div>
                    </div>

                    <div className='px-2 md:px-4'>

                        <div className='flex flex-col gap-4 md:gap-[32px] w-full'>

                            <div className='w-full !px-2 !pl-4 md:!pl-6 md:max-h-[196px] border-l-4 border-[#EB5E25] bg-[#FFF8F5]'>
                                <p className='text-[20px] md:text-[20px] font-bold leading-[22px] md:leading-[28px] text-[#0A0A0A]'>
                                    [Nguồn: Báo Chăn Nuôi Việt Nam] – Trong bối cảnh ngành chăn nuôi gia cầm Việt Nam
                                    chuyển dịch theo hướng hiện đại và bền vững, Mebi Farm đang nổi lên với những bước đi
                                    đột phá, khi đầu tư khu chăn nuôi gà đẻ trứng công nghệ cao hơn 1.000 tỷ đồng tại thôn
                                    Hiệp Hòa, xã Sơn Mỹ, tỉnh Lâm Đồng, được quy hoạch đồng bộ, ứng dụng năng lượng tái
                                    tạo và đáp ứng các tiêu chuẩn xanh, ESG (Môi trường – Xã hội – Quản trị); đồng thời
                                    doanh nghiệp cũng ra mắt dòng trứng gà ăn chay, tạo dấu ấn mới trên thị trường và thu
                                    hút sự quan tâm của người tiêu dùng.
                                </p>
                            </div>

                            <p className='text-[14px] md:text-[16px] text-[#0A0A0A]'>
                                Song song đó, <span className='font-bold'>Mebi Farm</span> ra mắt dòng trứng gà ăn chay Pinky Egg, thu hút sự quan tâm của thị trường.
                            </p>

                            <div className='flex flex-col md:flex-row gap-[12px] w-full'>
                                <div className='flex-1 flex flex-col gap-[12px]'>
                                    <h3 className='text-[16px] md:text-[18px] font-bold text-[#0A0A0A]'>
                                        Thị trường đón nhận trứng Pinky ra sao?
                                    </h3>
                                    <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                        Ông Nguyễn Văn Ngà: Một trong những quyền chính đáng của con người là được ăn thực phẩm sạch và an toàn cho sức khỏe. Theo đó, ở góc độ nhà sản xuất, việc tạo ra thực phẩm an toàn cho khách hàng được Mebi Farm xem là bổn phận. Với dòng trứng gà ăn chay Pinky Egg, Mebi Farm muốn gửi thông điệp mạnh mẽ tới ngành chăn nuôi nói riêng và người tiêu dùng nói chung rằng: &quot;Được ăn thực phẩm sạch là quyền của con người, làm ra thực phẩm sạch là bổn phận của nhà sản xuất&quot;. Điều này góp phần định hình lại ngành chăn nuôi theo hướng sản xuất xanh, minh bạch, tử tế và phát triển bền vững.
                                    </p>
                                    <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                        Mặt khác, chúng ta cần phối hợp với các Hiệp hội ngành hàng và các đơn vị truyền thông để tuyên truyền giúp người tiêu dùng nâng cao nhận thức và hưởng ứng xu hướng tiêu dùng xanh, có trách nhiệm bằng cách lựa chọn các sản phẩm chăn nuôi tử tế và thân thiện môi trường. Khi mọi người cùng chung tay, thực hiện được những điều đó, chúng ta sẽ góp phần đưa ngành chăn nuôi trở thành ngành sản xuất xanh và phát triển bền vững.
                                    </p>
                                </div>

                                <div className='w-full md:w-[427px] md:pt-5 shrink-0 relative rounded-[5px] overflow-hidden'>
                                    <Image
                                        src={appImages.mrThanhNga}
                                        alt='Ông Nguyễn Văn Ngà'
                                        width={427}
                                        height={461}
                                        className='w-full h-auto object-cover'
                                    />

                                </div>
                            </div>

                        </div>

                        <div className='flex flex-col pt-6 gap-[12px] w-full'>
                            <div className='w-full md:w-[850px] rounded-[5px] overflow-hidden'>
                                <Image
                                    src={appImages.newsBannerC32}
                                    alt='Sản phẩm thực phẩm sạch'
                                    width={850}
                                    height={506}
                                    className='w-full h-auto object-cover rounded-[5px]'
                                />
                            </div>
                        </div>

                        <div className='flex flex-col gap-[12px] pt-4 md:pt-6 pb-6 md:pb-10 w-full'>
                            <h3 className='text-[16px] md:text-[18px] font-bold text-[#0A0A0A]'>
                                PV: Thưa Ông, dòng trứng gia cầm này đã được cộng đồng đón nhận ra sao?
                            </h3>
                            <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Ông Nguyễn Văn Ngà: Mebi Farm đã đầu tư hệ thống sản xuất gần như khép kín, từ công đoạn chăn nuôi với hệ thống chuồng lạnh tự động điều tiết môi trường, thức ăn pha chế theo công thức riêng, nước uống siêu lọc, hệ thống thiết bị compost xử lý phân hữu cơ, hệ thống điện mặt trời áp mái và nhà máy xử lý đóng gói trứng tại khuôn viên nông trại. Nhờ vậy, mỗi quả trứng Pinky được đưa đến tay người tiêu dùng không chỉ đạt phẩm chất tươi nhất mà còn đáp ứng được nhu cầu của phân khúc khách hàng theo xu hướng tiêu dùng xanh, sống khỏe và trách nhiệm bảo tồn môi trường.
                            </p>
                        </div>

                        <div
                            className='w-full flex flex-col items-center gap-[12px]'
                            style={{
                                borderTop: '2px solid #EB5E25',
                                borderBottom: '2px solid #EB5E25',
                            }}
                        >
                            <p className='text-[14px] md:text-[18px] leading-[22px] md:leading-[28px] text-[#EB5E25] text-center font-medium italic px-4 py-6 md:px-[36px] md:py-[40px]'>
                                &ldquo;Song song đó, Mebi Farm áp dụng hệ thống quản lý ISO 9001:2015 và ISO 22000:2018 từ khu chăn nuôi đến nhà máy đóng gói trứng. Nhờ vậy, doanh nghiệp vinh dự nằm trong Top 155 &ldquo;Doanh nghiệp xanh năm 2025&rdquo; do UBND TP. Hồ Chí Minh trao tặng.&rdquo;
                            </p>
                        </div>

                        <div className='flex flex-col pt-6 md:pt-10 gap-3 md:gap-[16px] w-full'>
                            <h3 className='text-[16px] md:text-[18px] font-bold text-[#0A0A0A]'>
                                PV: Ông có thể chia sẻ những quy chuẩn kỹ thuật đặc thù trong các khâu chuồng trại, con giống, thức ăn, chăm sóc và xử lý sau thu hoạch đã được áp dụng nhằm tạo nên sự khác biệt của trứng Pinky so với các dòng trứng khác trên thị trường hiện nay? Rộng tìm lối &ldquo;xanh&rdquo;
                            </h3>
                            <p className='text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Theo ông Nguyễn Văn Ngà, trong quá trình đưa trứng Pinky ra thị trường, Mebi Farm phải đối mặt với nhiều thách thức. Trước hết là việc triển khai mô hình chăn nuôi quy mô lớn, tự động hóa và khép kín tại cùng một địa điểm – điều còn khá mới tại Việt Nam. Do chưa có mô hình tương tự để tham khảo, doanh nghiệp phải vừa triển khai vừa phối hợp với các chuyên gia quốc tế để xây dựng giải pháp phù hợp.
                            </p>
                            <p className='text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Bên cạnh đó, bài toán tài chính cũng là thách thức lớn khi dự án chăn nuôi công nghệ cao đòi hỏi vốn đầu tư rất lớn, trong khi giá trị mỗi quả trứng không cao. Để giải quyết vấn đề này, Mebi Farm đã phối hợp cùng các chuyên gia về công nghệ, chăn nuôi và tài chính nhằm tối ưu quy trình sản xuất và kiểm soát chi phí.
                            </p>
                        </div>

                        <div className='flex flex-col gap-[12px] w-full pt-4'>
                            <div className='w-full  rounded-[5px] overflow-hidden'>
                                <Image
                                    src={appImages.newsBannerC33}
                                    alt='Mebi Farm - Doanh nghiệp xanh'
                                    width={850}
                                    height={551}
                                    className='w-full md:!max-w-[850px] h-auto object-cover rounded-[8px]'
                                />
                            </div>
                        </div>

                        <div className='flex flex-col gap-[12px] w-full pt-4'>
                            <p className='text-[14px] md:text-[16px] leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Một thách thức khác là xây dựng niềm tin với người tiêu dùng trong bối cảnh thị trường thực phẩm còn nhiều sản phẩm kém chất lượng. Vì vậy, doanh nghiệp đầu tư mạnh vào hệ thống truy xuất nguồn gốc và áp dụng các tiêu chuẩn quản lý như ISO 9001:2015 và ISO 22000:2018. Nhờ đó, Mebi Farm đã được vinh danh trong Top 155 doanh nghiệp tiêu biểu nhận danh hiệu &ldquo;Doanh nghiệp xanh năm 2025&rdquo; do UBND TP.HCM trao tặng.
                            </p>
                        </div>

                        <div className='flex flex-col gap-[12px] w-full pt-6 md:pt-10'>
                            <h3 className='text-[16px] md:text-[18px] font-bold text-[#0A0A0A]'>
                                Định hướng phát triển của Mebi Farmpa
                            </h3>
                            <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Trong thời gian tới, <span className='font-bold'>Mebi Farm</span> sẽ tiếp tục cải tiến quy trình công nghệ nhằm nâng cao hiệu quả sản xuất. Đồng thời, doanh nghiệp cũng nghiên cứu phát triển các dòng trứng giá trị gia tăng, hướng tới những phân khúc khách hàng cao cấp.
                            </p>
                            <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Về thị trường, sản phẩm trứng của Mebi Farm hiện đã đạt các tiêu chuẩn ISO 9001:2015 và ISO 22000:2018, tạo nền tảng để doanh nghiệp sẵn sàng tiếp cận các thị trường xuất khẩu trong tương lai.
                            </p>
                        </div>

                        <div className='flex flex-col gap-[12px] w-full pt-4'>
                            <div className='w-full rounded-[5px] overflow-hidden'>
                                <Image
                                    src={appImages.newsBannerC34}
                                    alt='Pinky Egg - Cam kết với cộng đồng'
                                    width={850}
                                    height={588}
                                    className='w-full h-auto md:max-w-[850px] object-cover rounded-[8px]'
                                />
                            </div>
                        </div>

                        <div className='flex flex-col gap-[12px] w-full pt-6 md:pt-10'>
                            <h3 className='text-[16px] md:text-[18px] font-bold text-[#0A0A0A]'>
                                Xu hướng thị trường trứng Việt Nam
                            </h3>
                            <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Theo ông Nguyễn Văn Ngà, thị trường trứng Việt Nam thời gian qua có nhiều biến động, tuy nhiên xu hướng tiêu dùng xanh và thực phẩm an toàn đang ngày càng rõ rệt. Người tiêu dùng, đặc biệt là thế hệ trẻ, ngày càng quan tâm đến nguồn gốc sản phẩm và tính minh bạch trong sản xuất.
                            </p>
                            <p className='text-[14px] md:text-[16px] font-normal leading-[22px] md:leading-[24px] text-[#0A0A0A]'>
                                Trong bối cảnh đó, các doanh nghiệp cần xây dựng thương hiệu uy tín, đảm bảo chất lượng và minh bạch thông tin để tạo niềm tin với người tiêu dùng.
                            </p>
                        </div>

                        <div className='flex flex-col gap-[12px] w-full pt-4'>
                            <div className='w-full rounded-[5px] overflow-hidden'>
                                <Image
                                    src={appImages.newsBannerC35}
                                    alt='Mebi Farm tại sự kiện'
                                    width={850}
                                    height={485}
                                    className='w-full md:max-w-[850px] h-auto object-cover rounded-[8px]'
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </NewsContainer>
    )
}

export default Content3