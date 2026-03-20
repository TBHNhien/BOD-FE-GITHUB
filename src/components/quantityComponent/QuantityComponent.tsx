"use client"
import { Minus, Plus } from "lucide-react"
import "./style.css"

interface Props {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  onDecreaseAtMin?: () => void
}

export default function QuantitySelector({ value, min, max, onChange, onDecreaseAtMin }: Props) {

    const decrease = () => {
        if (value > 1) 
            onChange(value - 1)
        else if (value === 1) {
            onDecreaseAtMin && onDecreaseAtMin()
        }
    }

    const increase = () => {
        onChange(value + 1)
    }

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value
        if (val === "") {
            onChange(0)
            return
        }
        const num = Number(val)
        if (!Number.isNaN(num)) {
            onChange(num)
        }
    }

    const handleBlur = () => {
        if (!value || value < (min ?? 1)) {
            onChange(min ?? 1)
        }

        if (max && value > max) {
            onChange(max)
        }
    }

    return (
        <div className="flex items-center h-[40px] border border-gray-300 rounded-[8px] overflow-hidden bg-white">
            <button
                onClick={decrease}
                // disabled={value <= (min ?? 1)}
                className="w-[40px] h-full flex items-center justify-center text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Minus size={16} />
            </button>

            <input
                type="number"
                value={value === 0 ? "" : value}
                min={min}
                max={max}
                onChange={handleInput}
                onBlur={handleBlur}
                onFocus={(e) => e.target.select()}
                className="w-[40px] text-center outline-none border-none appearance-none text-sm font-medium leading-5"
            />

            <button
                onClick={increase}
                disabled={value >= (max ?? 99)}
                className="w-[40px] h-full flex items-center justify-center text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <Plus size={16} />
            </button>
        </div>
    )
}