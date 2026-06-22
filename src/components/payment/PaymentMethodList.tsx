"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getPaymentIcon } from "@/lib/helper";
import { PaymentMethodItem } from "@/interface/cart";

interface PaymentMethodListProps {
  methods: PaymentMethodItem[];
  value: string;
  onChange: (value: string) => void;
}

const PaymentMethodList = ({
  methods,
  value,
  onChange,
}: PaymentMethodListProps) => {
  const activeMethods = useMemo(() => {
    return methods.filter((item) => item.isActive && item.code === "BankTransfer");
  }, [methods]);

  useEffect(() => {
    if (activeMethods.length === 1) {
      const defaultValue = activeMethods[0].code.toLowerCase();

      if (value !== defaultValue) {
        onChange(defaultValue);
      }
    }
  }, [activeMethods, value, onChange]);

  if (!activeMethods.length) 
    return null;

  return (
    <RadioGroup value={value} onValueChange={onChange}>
      {activeMethods.map((item) => {
        const radioValue = item.code.toLowerCase();

        return (
          <Label
            key={item.id}
            htmlFor={`payment-${item.id}`}
            className="flex items-center gap-2 rounded-[12px] py-[8px] cursor-pointer transition-all duration-200"
          >
            <RadioGroupItem
              value={radioValue}
              id={`payment-${item.id}`}
              className="border-[#D9D9D9] text-[#EB5E25] w-4 h-4 hidden"
            />

            <div className="p-2 rounded-[12px] border border-[#E5E5E5] flex items-center justify-center shrink-0">
              <Image
                src={getPaymentIcon(item.code)}
                alt={item.name}
                width={24}
                height={24}
                className="object-contain"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-normal leading-none text-[#0A0A0A]">
                {item.name}
              </span>
            </div>
          </Label>
        );
      })}
    </RadioGroup>
  );
};

export default PaymentMethodList;