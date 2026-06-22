"use client"

interface VerifyPhoneWarningStepProps {
  warningType: "provider" | "no_provider"
  phone: string
  onUseOtherPhone: () => void
  onConfirmLink: () => void
  onSwitchLogin: (phone: string) => void
}

export default function VerifyPhoneWarningStep({
  warningType,
  phone,
  onUseOtherPhone,
  onConfirmLink,
  onSwitchLogin,
}: VerifyPhoneWarningStepProps) {
  
  return (
    <div className="flex flex-col items-center text-center p-4">
      <h3 className="text-lg font-bold text-[#0A0A0A] mb-3">
        Số điện thoại đã tồn tại
      </h3>
      
      <p className="text-sm text-[#737373] leading-5 mb-6">
        {warningType === "provider" ? (
          <>
            Số điện thoại <strong className="font-bold text-[#0A0A0A]">{phone}</strong>{" "}
            đã được sử dụng bởi một tài khoản khác. Bạn có muốn dùng số điện thoại khác hoặc đăng nhập bằng tài khoản liên kết với số điện thoại này?
          </>
        ) : (
          <>
            Số điện thoại <strong className="font-bold text-[#0A0A0A]">{phone}</strong>{" "}
            đã được sử dụng bởi một tài khoản khác. Bạn có muốn đăng nhập bằng tài khoản này hoặc liên kết nó với tài khoản hiện tại của bạn?
          </>
        )}
      </p>

      <div className="flex flex-col gap-3 w-full">
        {warningType === "provider" ? (
          <button
            onClick={onUseOtherPhone}
            className="w-full h-10 border border-[#EB5E25] text-[#EB5E25] font-medium rounded-[8px] text-sm hover:bg-[#FFF8F5]"
          >
            Dùng số điện thoại khác
          </button>
        ) : (
          <button
            onClick={onConfirmLink}
            className="w-full h-10 border border-[#EB5E25] text-[#EB5E25] font-medium rounded-[8px] text-sm hover:bg-[#FFF8F5]"
          >
            Liên kết với tài khoản này
          </button>
        )}

        <button
          onClick={() => onSwitchLogin(phone)}
          className="w-full h-10 bg-[#EB5E25] text-white font-medium rounded-[8px] text-sm hover:opacity-90"
        >
          Đăng nhập với số điện thoại này
        </button>
      </div>
    </div>
  )
}
