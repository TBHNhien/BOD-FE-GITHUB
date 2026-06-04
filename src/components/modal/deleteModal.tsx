"use client";
import { AnimatePresence, motion } from "framer-motion";

interface Props {
  isOpen: boolean;
  title?: string;
  description?: string;
  textConfirm?: string;
  textCancel?: string;
  onClose: () => void;
  onConfirm?: () => void;
}

export default function DeleteModal({ isOpen, title, description, textConfirm, textCancel, onClose, onConfirm }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 bg-[rgba(0,0,0,0.2)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.1)]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-white rounded-[12px] w-[512px] shadow-lg p-6 flex flex-col gap-6 mx-2 md:mx-0">
                <div className="flex flex-col gap-2">
                    <h2 className="text-lg font-semibold text-[#0A0A0A]">{title || "Xác nhận xoá sản phẩm?"}</h2>
                    <p className="whitespace-pre-line text-sm font-normal text-[#737373]">{description || "Bạn có chắc chắn muốn xoá sản phẩm này không?"}</p>
                </div>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-[8px] bg-[#F4F4F5] text-[#0A0A0A] text-sm hover:bg-[#e5e5e5]"
                    >
                        {textCancel || "Huỷ"}
                    </button>

                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 rounded-[8px] bg-[#EB5E25] text-white text-sm hover:opacity-90"
                    >
                        {textConfirm || "Đồng ý"}
                    </button>
                </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}