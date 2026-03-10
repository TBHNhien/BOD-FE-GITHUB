'use client';

import { AnimatePresence, motion } from 'framer-motion';

interface ConfirmDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  cancelLabel?: string;
  confirmLabel?: string;
}

export function ConfirmDeleteDialog({
  open,
  onClose,
  onConfirm,
  title = 'Xác nhận xoá sản phẩm?',
  description = 'Bạn có chắc chắn muốn xoá sản phẩm này không?',
  cancelLabel = 'Huỷ',
  confirmLabel = 'Đồng ý',
}: ConfirmDeleteDialogProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="relative bg-white rounded-xl w-[90%] md:w-[512px] md:h-[156px] !p-6 md:!p-6 shadow-lg">
              <div className="space-y-2">
                <h2 className="text-[#0A0A0A] font-semibold font-sans text-lg">
                  {title}
                </h2>
                <p className="text-[#0A0A0A] pt-1 pb-2 font-sans text-sm">
                  {description}
                </p>
              </div>

              <div className="flex flex-row justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-[58px] h-[36px] rounded-[8px] bg-[#F4F4F5] !px-4 !py-2 text-sm font-medium text-[#0A0A0A]] hover:bg-gray-200"
                >
                  {cancelLabel}
                </button>
                <button
                  type="button"
                  onClick={onConfirm}
                  className="w-[78px] h-[36px] rounded-[8px] bg-[#EB5E25] !px-4 !py-2 text-sm font-medium text-[#FEF2F2] hover:bg-[#d4521f]"
                >
                  {confirmLabel}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
