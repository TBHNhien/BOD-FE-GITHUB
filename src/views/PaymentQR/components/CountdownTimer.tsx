'use client'

interface CountdownTimerProps {
  minutes: number
  seconds: number
  isExpired: boolean
}

export default function CountdownTimer({ minutes, seconds, isExpired }: CountdownTimerProps) {
  const containerClass = isExpired ? 'border-[#D4D4D4]' : 'border-[#18CD64]'; 
  const timeBoxClass = isExpired
    ? 'bg-[#F5F5F5] text-[#A3A3A3]'
    : 'bg-[#EEFCF3] text-[#028037]';

  const separatorClass = isExpired ? 'text-[#A3A3A3]' : 'text-[#0A0A0A]';
  const labelClass = isExpired ? 'text-[#A3A3A3]' : 'text-[#028037]';

  return (
    <div className={`rounded-[8px] border bg-white p-4 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] ${containerClass}`}>
      <p className="mb-2 text-center text-sm text-[#0A0A0A]">
        {isExpired ? 'Đơn hàng đã hết hạn' : 'Đơn hàng sẽ hết hạn sau'}
      </p>

      <div className="flex items-center justify-center gap-2">
        <div className={`flex flex-col items-center px-10 py-4 rounded-[8px] ${timeBoxClass}`}>
          <span className="text-2xl font-bold">
            {String(minutes).padStart(2, '0')}
          </span>
          <span className={`mt-1 text-base ${labelClass}`}>phút</span>
        </div>

        <span className={`mb-4 text-xl font-bold ${separatorClass}`}>
          :
        </span>

        <div className={`flex flex-col items-center px-10 py-4 rounded-[8px] ${timeBoxClass}`}>
          <span className="text-2xl font-bold">
            {String(seconds).padStart(2, '0')}
          </span>
          <span className={`mt-1 text-base ${labelClass}`}>giây</span>
        </div>
      </div>
    </div>
  )
}
