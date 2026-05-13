import { SquarePen, Trash2 } from 'lucide-react'


interface AddressCardProps {
  id: number
  name: string
  phone: string
  address: string
  addressType?: string
  isDefault?: boolean
  variant?: 'default' | 'compact'
  checked?: boolean
  onSelect?: (id: number) => void
  onEdit?: (id: number) => void
  onDelete?: (id: number) => void
  onSetDefault?: (id: number) => void
}

const addressTypeMap = {
  home: { class: 'border border-[#0CA74D] bg-[#EEFCF3] text-[#0CA74D]', label: 'Nhà riêng' },
  company: { class: 'border border-[#60A5FA] bg-[#EFF6FF] text-[#3B82F6]', label: 'Công ty' }
}

const AddressCard = ({
  id,
  name,
  phone,
  address,
  addressType,
  isDefault = false,
  variant = 'default',
  onSelect,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) => {
  const isCompact = variant === 'compact'
  return (
    <div className="flex cursor-pointer items-start gap-4 rounded-md border border-[#E5E5E5] p-4 transition-colors hover:bg-[#FFF8F5] md:gap-4">
      <input
        type="radio"
        // name="address-select"
        checked={isDefault}
        onChange={() => onSetDefault?.(id)}
        className={`w-4 h-4 mt-1 cursor-pointer ${isCompact ? '' : 'hidden'}`}
        style={{ accentColor: '#EB5E25' }}
      />
      <div className="flex-1 flex cursor-pointer flex-col gap-2  transition-colors hover:bg-[#FFF8F5] md:gap-4">
        <div className="flex h-fit justify-between gap-4">
          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <span className="font-nunito text-base font-bold leading-6 text-[#0A0A0A] md:text-base">
              {name}
            </span>
            <span className="hidden text-[#E5E5E5] md:inline">|</span>
            <span className="font-nunito text-sm leading-5 text-[#737373]">
              {phone}
            </span>
          </div>

          <div className="flex items-start gap-2 md:items-center md:gap-4">
            <button
              className="rounded-lg transition-colors hover:bg-gray-100"
              onClick={() => onEdit?.(id)}
            >
              <SquarePen size={20} className="text-[#0A0A0A]" />
            </button>
            <button
              className="rounded-lg transition-colors hover:bg-gray-100"
              onClick={() => onDelete?.(id)}
            >
              <Trash2 size={20} className="text-[#EF4444]" />
            </button>
          </div>
        </div>

        <div>
          <p className="font-nunito text-sm leading-5 text-[#737373] break-all">
            {address}
          </p>
        </div>

        <div className="flex h-7 items-center gap-2">
            {addressType && (
                <span className={`inline-block rounded-[8px] h-5 px-2 py-[2px] leading-4 text-xs font-semibold ${addressTypeMap[addressType.toLowerCase()]?.class}`}>
                {addressTypeMap[addressType.toLowerCase()]?.label}
                </span>
            )}
          {isDefault && (
            <span className="inline-block rounded-[8px] bg-[#EB5E25] h-5 px-2 py-[2px] leading-4 text-xs font-medium text-white">
              Mặc định
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default AddressCard
