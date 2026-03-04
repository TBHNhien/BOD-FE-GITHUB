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
            pathname: '/',
        })
    }, [setCrumb])
    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-2'>
                <Breadcrumb />
                <div 
                    className='flex flex-col w-full max-w-[700px] bg-white p-9 mx-auto rounded-[8px] border shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]'
                >
                    <h3 className='font-bold font-nunito text-4xl text-[#000000]'>Chính sách bảo mật</h3>

                    <div className='flex flex-col gap-1 font-nunito mt-4'>
                        <p className='text-base'><strong>Cập nhật lần cuối:</strong> 1/1/2026</p>
                        <p className='text-base'>
                            Mebifarm (“chúng tôi”) cam kết bảo vệ quyền riêng tư và dữ liệu cá nhân của người dùng khi sử dụng website, ứng dụng và các giải pháp công nghệ thuộc 
                            hệ sinh thái Mebifarm (bao gồm AIoT, thiết bị NFC, phần mềm quản lý).Chính sách này mô tả cách chúng tôi <strong>thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu</strong> của bạn.
                        </p>
                    </div>
                    <div className='flex flex-col gap-2 font-nunito mt-3'>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">1. Thông tin chúng tôi thu thập</h4>
                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Họ và tên</li>
                                <li>Email</li>
                                <li>Số điện thoại</li>
                                <li>Thông tin tài khoản người dùng</li>
                                <li>Thông tin doanh nghiệp (nếu có)</li>
                            </ul>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                1.2. Thông tin thu thập tự động
                            </h4>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Loại thiết bị, hệ điều hành</li>
                                <li>Phiên bản ứng dụng</li>
                                <li>Địa chỉ IP</li>
                                <li>Nhật ký truy cập và tương tác</li>
                            </ul>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                1.3. Dữ liệu thiết bị & phần cứng (nếu được cho phép)
                            </h4>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>NFC (để định danh thiết bị Mebifarm)</li>
                                <li>Vị trí gần đúng (không sử dụng GPS chính xác)</li>
                                <li>Camera (chỉ khi người dùng chủ động cấp quyền)</li>
                            </ul>

                            <p className="mt-3 pl-5 text-base">
                                Chúng tôi không thu thập dữ liệu nhạy cảm nếu không có sự đồng ý của người dùng.
                            </p>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                2. Mục đích sử dụng dữ liệu
                            </h4>

                            <p className="mt-2 pl-5 text-base">
                                Dữ liệu được sử dụng để:
                            </p>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Tạo và quản lý tài khoản người dùng.</li>
                                <li>Định danh, quản lý thiết bị trong hệ sinh thái Mebieco.</li>
                                <li>Cung cấp và vận hành dịch vụ.</li>
                                <li>Cải thiện hiệu suất và trải nghiệm người dùng.</li>
                                <li>Hỗ trợ kỹ thuật và chăm sóc khách hàng.</li>
                                <li>Phân tích và thống kê nội bộ.</li>
                            </ul>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                3. Chia sẻ dữ liệu với bên thứ ba
                            </h4>

                            <p className="mt-2 text-base pl-5">
                                Mebifarm <strong>không bán dữ liệu cá nhân.</strong>
                            </p>

                            <p className="mt-2 text-base pl-5">
                                Dữ liệu có thể được chia sẻ với:
                            </p>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Dịch vụ phân tích (ví dụ: Firebase Analytics).</li>
                                <li>Dịch vụ hạ tầng và lưu trữ đám mây.</li>
                                <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp.</li>
                            </ul>

                            <p className="mt-3 text-base pl-5">
                                Các bên thứ ba chỉ được phép xử lý dữ liệu theo phạm vi cần thiết.
                            </p>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                4. Lưu trữ & bảo mật dữ liệu
                            </h4>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Dữ liệu được lưu trữ trên hệ thống bảo mật.</li>
                                <li>Áp dụng các biện pháp mã hóa và kiểm soát truy cập.</li>
                                <li>Chỉ nhân sự được ủy quyền mới có quyền tiếp cận dữ liệu.</li>
                            </ul>
                        </div>
                        <div className="font-nunito">
                            <h4 className="text-2xl font-bold">
                                5. Quyền của người dùng
                            </h4>

                            <p className="mt-2 text-base pl-5">
                                Người dùng có quyền:
                            </p>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Truy cập dữ liệu cá nhân.</li>
                                <li>Yêu cầu chỉnh sửa hoặc cập nhật dữ liệu.</li>
                                <li>Yêu cầu xóa tài khoản và dữ liệu.</li>
                                <li>Rút lại sự đồng ý xử lý dữ liệu.</li>
                            </ul>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                6. Thời gian lưu trữ dữ liệu
                            </h4>

                            <ul className="list-disc pl-10 mt-2 space-y-2 text-base">
                                <li>Trong thời gian tài khoản còn hoạt động.</li>
                                <li>Hoặc theo yêu cầu pháp luật.</li>
                                <li>
                                    Sau khi xóa tài khoản, dữ liệu sẽ được xóa trong vòng{" "}
                                    <strong>tối đa 30 ngày</strong>.
                                </li>
                            </ul>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                7. Trẻ em
                            </h4>

                            <p className="mt-2 text-base pl-5">
                                Dịch vụ của Mebieco không dành cho người dưới 13 tuổi.
                            </p>
                        </div>
                        <div className='font-nunito'>
                            <h4 className="text-2xl font-bold">
                                9. Thông tin liên hệ
                            </h4>

                            <p className="mt-2 text-base pl-5">
                                Website:{" "}
                                <Link
                                    href="https://mebifarm.vn/"
                                    target="_blank"
                                    className="underline hover:text-blue-700"
                                >
                                    https://mebifarm.vn/
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
    )
}

export default Privacy