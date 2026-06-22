'use client'
import { Check } from "lucide-react"

interface Props {
  password: string
}

export default function PasswordRules({ password }: Props) {

    const rules = {
        length: password.length > 6,
            uppercase: /[A-Z]/.test(password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    }

    const Item = ({ ok, text }: { ok: boolean; text: string }) => (
        <div className={`flex items-center gap-2 text-sm leading-5 ${
            ok ? "text-[#16A34A]" : "text-[#737373]"
        }`}>
            <Check size={15} />
            {text}
        </div>
    )

    return (
        <div className="mt-2 p-2 rounded-[8px] bg-[#FAFAFA] border space-y-2 shadow-sm h-[92px]">
            <Item ok={rules.length} text="Nhiều hơn 6 ký tự" />
            <Item ok={rules.uppercase} text="Ít nhất 1 ký tự viết hoa" />
            <Item ok={rules.special} text="Ít nhất 1 ký tự đặc biệt" />
        </div>
    )
}