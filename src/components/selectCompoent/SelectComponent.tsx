"use client"
import './style.css'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select"

interface Option {
  label: string
  value: string
}

interface CustomSelectProps {
  placeholder?: string
  options: Option[]
  value?: string
  width?: number
  style?: string
  onChange?: (val: string) => void
}

export const SelectComponent = ({
  placeholder = "Select",
  options,
  value,
  width,
  style,
  onChange
}: CustomSelectProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={`w-[${width}px] ${style} h-11 rounded-lg border border-[#E2E2E2] bg-white px-3 text-sm lg:text-sm text-[#666] shadow-sm focus:outline-none focus:ring-0`}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="rounded-lg border border-[#E2E2E2] bg-white text-xs lg:text-sm text-[#666]">
        {options.map((opt) => (
          <SelectItem
            key={opt.value}
            value={opt.value}
            className="cursor-pointer px-10 py-2 flex hover:bg-[#F5EEE8] focus:bg-[#F5EEE8] focus:text-[#333]"
          >
            {opt.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
