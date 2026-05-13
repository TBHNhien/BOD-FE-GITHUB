"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

interface Props {
  isOpen: boolean;
  title?: string;
  description?: string;
  textConfirm?: string;
  textCancel?: string;
  placeholder?: string;
  onClose: () => void;
  onConfirm?: (reason: string) => void;
}

export default function ActionReasonModal({ 
  isOpen, 
  title, 
  description, 
  textConfirm, 
  textCancel, 
  placeholder = "Nhập lý do...", 
  onClose, 
  onConfirm 
}: Props) {
  const [reason, setReason] = useState("");

  const handleClose = () => {
    setReason("");
    onClose();
  };

  const handleConfirm = () => {
    if (onConfirm) {
      onConfirm(reason);
    }
    setReason("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="bg-white rounded-[12px] w-[512px] shadow-lg p-6 flex flex-col gap-6 mx-2 md:mx-0">
                <div className="flex flex-col gap-2">
                    <h2 className="text-lg font-semibold text-[#0A0A0A]">{title || "Xác nhận"}</h2>
                    {description && (
                        <p className="text-sm font-normal text-[#737373]">{description}</p>
                    )}
                </div>
                
                <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-[#0A0A0A]">Lý do <span className="text-red-500">*</span></p>
                    <Textarea 
                      placeholder={placeholder}
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="resize-none rounded-[8px] border-[#E5E5E5] text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-1 focus-visible:ring-[#EB5E25] focus-visible:ring-offset-0"
                      rows={2}
                    />
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={handleClose}
                        className="px-4 py-2 rounded-[8px] bg-[#F4F4F5] text-[#0A0A0A] text-sm hover:bg-[#e5e5e5]"
                    >
                        {textCancel || "Huỷ"}
                    </button>

                    <button
                        onClick={handleConfirm}
                        disabled={!reason.trim()}
                        className="px-4 py-2 rounded-[8px] bg-[#EB5E25] text-white text-sm hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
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
