"use client"

import { useMemo, useState } from "react"
import { ChevronDown } from "lucide-react"
import { motion } from "framer-motion"

const benefits = [
  "Cung cấp protein chất lượng cao cho cơ thể",
  "Bổ sung vitamin D, B12, và các khoáng chất thiết yếu",
  "Hỗ trợ phát triển cơ bắp và xương",
  "Tốt cho não bộ và sức khỏe tim mạch",
  "Tăng cường hệ miễn dịch",
  "Hỗ trợ phát triển thị lực",
  "Hỗ trợ phát triển thị lực",
  "Hỗ trợ phát triển thị lực",
  "Hỗ trợ phát triển thị lực",
  "Hỗ trợ phát triển thị lực",
  "Hỗ trợ phát triển thị lực",
]

interface Props{
    uses: string | string[]
}

export default function ProductBenefits(props: Props) {
    const { uses } = props;
    const [expanded, setExpanded] = useState(false)
    const benefits = useMemo(() => {
        if (!uses) 
            return []

        if (Array.isArray(uses)) 
            return uses

        return uses.split("\n").filter(Boolean)
    }, [uses])

    return (
        <div className="flex flex-col gap-1">
            <p className="font-bold text-[#0A0A0A] font-nunito text-sm leading-5">Công dụng</p>

            <div className="relative">

                <motion.div
                    initial={{ height: benefits.length > 4 ? 120 : 'auto' }}
                    animate={{ height: expanded ? "auto" : benefits.length > 4 ? 120 : 'auto' }}
                    transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
                    className="overflow-hidden"
                >
                    <ul className="list-disc pl-6 text-[#737373] text-sm font-nunito space-y-1 leading-5">
                        {benefits.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </motion.div>
                {!expanded && benefits.length > 4 && (
                    <div className="pointer-events-none absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-white via-white/70 to-transparent" />
                )}
            </div>

            {!expanded && (
                <div className="h-6 -mt-6 bg-gradient-to-t from-white to-transparent" />
            )}

            {benefits.length > 4 && (
                <div className="flex justify-center mt-2">
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="flex items-center gap-1 text-[#EB5E25] text-sm font-medium hover:opacity-80"
                    >
                        {expanded ? "Thu gọn" : "Xem thêm"}

                        <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${
                                expanded ? "rotate-180" : ""
                            }`}
                        />
                    </button>
                </div>
            )}
        </div>
    )
}