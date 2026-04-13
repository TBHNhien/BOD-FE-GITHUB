"use client"
import { useRef, useEffect } from "react"

interface Props {
    length?: number
    value: string
    focus?: boolean
    error?: boolean
    onChange: (value: string) => void
    onComplete?: () => void
}

export default function OTPInput({
    length = 4,
    value,
    focus = false,
    error = false,
    onChange,
    onComplete
}: Props) {
    const inputs = useRef<(HTMLInputElement | null)[]>([])
    const hasTriggeredRef = useRef(false)
    
    useEffect(() => {
        const cleanValue = value.replace(/\s/g, "")
        

        if (cleanValue.length === length && !hasTriggeredRef.current && onComplete) {
            hasTriggeredRef.current = true
            onComplete()
        }
        
        if (cleanValue.length < length) {
            hasTriggeredRef.current = false
        }
    }, [value, length, onComplete])

    const handleChange = (index: number, val: string) => {
        if (!/^[0-9]*$/.test(val)) 
            return
        
        if (val === "") {
            const before = value.substring(0, index)
            const after = value.substring(index + 1)
            const newValue = (before + " " + after).padEnd(length, " ")
            onChange(newValue)
            return
        }
        
        const newValue = value.substring(0, index) + val + value.substring(index + 1)
        onChange(newValue)
        if (val && index < length - 1) {
            inputs.current[index + 1]?.focus()
        }
    }

    useEffect(() => {
        if(focus){
            inputs.current[0]?.focus()
        }
    }, [focus])

    const handleKeyDown = (
        index: number,
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === "ArrowLeft" && index > 0) {
            e.preventDefault()
            inputs.current[index - 1]?.focus()
            return
        }
        if (e.key === "ArrowRight" && index < length - 1) {
            e.preventDefault()
            inputs.current[index + 1]?.focus()
            return
        }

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
                    value={value[index] === " " ? "" : (value[index] ?? "")}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className={`w-9 h-9 text-center text-sm rounded-lg border focus:outline-none focus:border-[#EB5E25] focus:ring-4 focus:ring-[#FDDDC9] ${error ? 'border-[#DC2626]' : 'border-gray-300'}`}
                />
            ))}
        </div>
    )
}