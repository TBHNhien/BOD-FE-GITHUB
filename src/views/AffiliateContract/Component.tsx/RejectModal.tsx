'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog'
import React from 'react'
interface RejectModalProps {
    openReject: boolean;
    setOpenReject: React.Dispatch<React.SetStateAction<boolean>>;
    rejectReason: string;
    setRejectReason: React.Dispatch<React.SetStateAction<string>>;
    loadingReject: boolean;
    handleRejectConfirm: () => void;
}
const RejectModal = ({
    openReject,
    setOpenReject,
    rejectReason,
    setRejectReason,
    loadingReject,
    handleRejectConfirm,
}: RejectModalProps) => {
    return (
        <Dialog open={openReject} onOpenChange={setOpenReject}>
            <DialogContent
                className="w-[calc(100%-32px)] sm:w-full max-w-md rounded-[12px] p-6 sm:p-8 pb-6 bg-white"
                onInteractOutside={(e) => e.preventDefault()}
                hideClose
            >
                <div className="flex flex-col gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                        Xác nhận không tiếp tục tham gia?
                    </h3>
                    <ul className="list-disc text-sm ml-6 ">
                        <li>Nếu xác nhận, hồ sơ đăng ký Cộng tác viên của bạn sẽ được đóng và tài khoản Cộng tác viên sẽ không được kích hoạt.</li>
                    </ul>
                    <div className="flex items-center gap-1">
                        <span className="text-base text-[#FF4D4F]">*</span>
                        <p className="text-base text-[#000000E0]">Nhập lí do từ chối</p>
                    </div>
                    <div>
                        <textarea
                            value={rejectReason}
                            maxLength={1000}
                            onChange={(e) => setRejectReason(e.target.value)}
                            placeholder="Nhập lý do tại đây..."
                            className="w-full h-24 p-3 border border-gray-300 rounded-lg outline-none focus:border-[#EB5E25] focus:ring-2 focus:ring-[#FDDDC9] text-sm resize-none"
                        />
                        <div className="text-right text-base text-[#00000073]">{rejectReason.length}/1000</div>
                    </div>
                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => setOpenReject(false)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 bg-white rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors"
                        >
                            Hủy
                        </button>
                        <button
                            type="button"
                            disabled={!rejectReason.trim() || loadingReject}
                            onClick={handleRejectConfirm}
                            className={`px-4 py-2 bg-[#EB5E25] hover:bg-[#d4521f] text-white rounded-lg text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${loadingReject ? 'cursor-not-allowed' : ''}`}
                        >
                            Xác nhận
                        </button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default RejectModal