import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check } from "lucide-react";

export default function CustomCheckbox({ checked, ...props }: any) {
  return (
    <CheckboxPrimitive.Root
      checked={checked}
      className={`flex items-center justify-center 
      w-[16px] h-[16px] rounded-[4px] border 
      ${checked ? "bg-[#EB5E25] border-[#EB5E25]" : "bg-white border-[#E5E5E5]"}
      shadow-[0_1px_2px_rgba(0,0,0,0.1),0_1px_3px_rgba(0,0,0,0.1)]`}
      {...props}
    >
      {checked && (
        <Check className="w-[12px] h-[12px] text-white stroke-[3]" />
      )}
    </CheckboxPrimitive.Root>
  );
}