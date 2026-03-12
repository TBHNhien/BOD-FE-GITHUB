"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { motion } from "framer-motion"
import type { ProductDetail } from "../types/types"

interface Props {
    nutritionInfo: ProductDetail["nutritionInfo"]
}

export default function ProductBenefits({ nutritionInfo }: Props) {
    const [expanded, setExpanded] = useState(false)

    const sections = [
        { label: "Công dụng", value: nutritionInfo?.uses },
        { label: "Cách Sử Dụng", value: nutritionInfo?.usageInstructions },
        { label: "Lưu ý", value: nutritionInfo?.notes },
        { label: "Cách bảo quản", value: nutritionInfo?.storageInstructions },
        { label: "Thông tin SX", value: nutritionInfo?.manufacturerInfo },
    ].filter((s) => s.value)

    return (
        <div className="flex flex-col gap-1">
            <div className="relative">
                <motion.div
                    initial={{ height: 120 }}
                    animate={{ height: expanded ? "auto" : 120 }}
                    transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
                    className="overflow-hidden"
                >
                    <div className="flex flex-col gap-3">
                        {sections.map((section, index) => (
                            <div key={index} className="flex flex-col gap-1">
                                <p className="font-bold text-[#0A0A0A] font-nunito text-sm leading-5">
                                    {section.label}
                                </p>
                                <ul className="list-disc pl-4">
                                    <li className="text-[#737373] text-sm font-normal font-nunito leading-5">
                                        {section.value}
                                    </li>
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.div>
                {!expanded && (
                    <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white via-white/70 to-transparent" />
                )}
            </div>

            {!expanded && (
                <div className="h-6 -mt-6 bg-gradient-to-t from-white to-transparent" />
            )}

            <div className="flex justify-center mt-2">
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex items-center gap-1 text-[#EB5E25] text-sm font-medium hover:opacity-80"
                >
                    {expanded ? "Thu gọn" : "Xem thêm"}
                    <ChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
                    />
                </button>
            </div>
        </div>
    )
}
