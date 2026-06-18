import Image, { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { FormControl, FormItem, FormMessage } from "../ui/form";
import { Input } from "../ui/input";

interface Props {
  value?: string;
  onChange?: (...event: any[]) => void;
  onBlur?: () => void;
  name: string;
  placeholder: string;
  label: string;
  iconAlt: string;
  required?: boolean;
  iconSrc?: string | StaticImageData;
  maxLength?: number;
  rightElement?: ReactNode;
  disabled?: boolean;
  readOnly?: boolean;
};


export const InputCustom = (props: Props) => {
    const {
        value,
        onChange,
        onBlur,
        name,
        placeholder,
        label,
        iconAlt,
        required = false,
        iconSrc,
        maxLength,
        rightElement,
        disabled = false,
        readOnly = false,
    } = props;
    return (
        <FormItem>
            <label className="text-sm font-medium text-[#0A0A0A]">
                {label}
                {required && <span className="text-[#EF4444]">*</span>}
            </label>
            <FormControl>
                <div className="relative">
                    <Input
                        name={name}
                        value={value || ''}
                        onChange={onChange}
                        onBlur={onBlur}
                        disabled={disabled}
                        readOnly={readOnly}
                        placeholder={placeholder}
                        maxLength={maxLength}
                        className={`pl-10 ${rightElement ? 'pr-24' : ''} h-10 sm:h-12 rounded-[8px] border-[#D4D4D4] focus-visible:ring-[#EB5E25] focus-visible:border-[#EB5E25] ${disabled ? 'bg-[#F4F4F5] text-[#737373] cursor-not-allowed' : ''}`}
                    />
                    {iconSrc && (
                        <Image
                            src={iconSrc}
                            alt={iconAlt}
                            width={16}
                            height={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 opacity-60"
                        />
                    )}
                    {rightElement}
                </div>
            </FormControl>
            <FormMessage />
        </FormItem>
    );
};
