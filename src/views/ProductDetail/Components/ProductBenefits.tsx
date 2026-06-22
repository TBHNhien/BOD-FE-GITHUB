"use client"

import { useMemo } from "react"

interface Props {
    title: string
    content?: string | string[]
}

export default function ProductBenefits({ title, content }: Props) {
    const items = useMemo(() => {
        if (!content) return []

        if (Array.isArray(content)) {
            return content.map(item => item.trim()).filter(Boolean)
        }

        return content
            .split("\n")
            .map(item => item.trim())
            .filter(Boolean)
    }, [content])

    if (!items.length) return null

    return (
        <div className="flex flex-col gap-1">
            <p className="font-bold text-[#0A0A0A] font-nunito text-sm leading-5">
                {title}
            </p>

            <ul className="text-[#737373] text-sm font-nunito space-y-1 leading-5">
                {items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 pl-2">
                        <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-[#737373]"></span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}