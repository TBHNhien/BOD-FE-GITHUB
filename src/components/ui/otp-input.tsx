"use client"
import { useRef } from "react"

interface Props {
    length?: number
    value: string
    onChange: (value: string) => void
}

export default function OTPInput({
    length = 4,
    value,
    onChange
}: Props) {
    const inputs = useRef<(HTMLInputElement | null)[]>([])
    const handleChange = (index: number, val: string) => {
        if (!/^[0-9]?$/.test(val)) 
            return
        const newValue = value.substring(0, index) + val + value.substring(index + 1)
        onChange(newValue)
        if (val && index < length - 1) {
            inputs.current[index + 1]?.focus()
        }
    }

    const handleKeyDown = (
        index: number,
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {

        if (e.key === "Backspace" && !value[index] && index > 0) {
            inputs.current[index - 1]?.focus()
        }
    }

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault()
        const pastedData = e.clipboardData.getData("text/plain").replace(/[^0-9]/g, "").slice(0, length)
        if (pastedData) {
            onChange(pastedData)
            const nextFocusIndex = Math.min(pastedData.length, length - 1)
            inputs.current[nextFocusIndex]?.focus()
        }
    }

    return (
        <div className="flex gap-3">
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => {
                        inputs.current[index] = el
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value[index] ?? ""}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="w-9 h-9 text-center text-lg rounded-lg border border-gray-300 bg-white focus:outline-none focus:border-[#EB5E25] focus:ring-4 focus:ring-[#FDDDC9]"
                />
            ))}
        </div>
    )
}