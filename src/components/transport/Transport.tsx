'use client'

import { TransportItem } from '@/interface/cart';
import { formatPrice, getTransportIcon } from '@/lib/helper';
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image';

interface Props {
  isOpen: boolean
  onClose: () => void
  methods: TransportItem[];
  selectedMethod?: TransportItem | null;
  onSelect: (item: TransportItem) => void;
}
export default function Transport(props: Props) {
    const {isOpen, methods, selectedMethod, onSelect, onClose} = props;
    const activeMethods = methods.filter((item) => item.isActive && item.code === "XanhSM");
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className="bg-black/40 fixed inset-0 z-40 bg-[rgba(0,0,0,0.5)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <div className="relative w-[90%] rounded-[8px] bg-white border border-[#E5E5E5] p-6 md:w-[425px]">
                            <button
                                className="absolute right-4 top-4 h-4 w-4 text-gray-600"
                                onClick={onClose}
                            >
                                ✕
                            </button>
                            <h3 className='text-base font-bold text-[#0A0A0A] mt-1'>Chọn đơn vị vận chuyển</h3>
                            <div className='w-full flex flex-col gap-3 mt-3'>
                                {activeMethods.map((item) => {
                                    const isSelected = selectedMethod?.id === item.id;
                                    return (
                                        <div
                                            key={item.id}
                                            onClick={() => onSelect(item)}
                                            className={`w-full cursor-pointer rounded-[8px] border px-4 py-2 flex justify-between transition-all duration-200 ${
                                                isSelected
                                                ? 'border-[#EB5E25] bg-[#FFF8F5]'
                                                : 'border-[#E5E5E5] hover:border-[#EB5E25] hover:bg-[#FFF8F5]'
                                            }`}
                                        >
                                            <div className="flex gap-3">
                                                <Image
                                                    src={getTransportIcon(item.code)}
                                                    alt={item.name}
                                                    width={40}
                                                    height={40}
                                                    className="object-contain"
                                                />

                                                <div className="flex flex-col">
                                                    <h3 className="text-sm font-normal text-[#0A0A0A]">
                                                        {item.name} (Tiêu chuẩn)
                                                    </h3>
                                                    <p className="text-xs font-normal text-[#737373]">
                                                        Thời gian: <span>Dự kiến giao 1 ngày</span>
                                                    </p>
                                                </div>
                                            </div>
                                            {/* <p className="text-xs text-[#0A0A0A]">
                                                {formatPrice(30000)}
                                            </p> */}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
