'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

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
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-md rounded-xl border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-[#0A0A0A] font-semibold font-sans">
            {title}
          </DialogTitle>
          <DialogDescription className="text-[#0A0A0A] pt-2 font-sans">
            {description}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex flex-row justify-end gap-2 pt-6 sm:pt-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-red-500 bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600"
          >
            {confirmLabel}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
