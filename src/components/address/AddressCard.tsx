import { is } from 'date-fns/locale'
import { SquarePen, Trash2 } from 'lucide-react'

export interface Tag {
  label: string
  variant: 'success' | 'danger' | 'info'
}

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

const AddressCard = ({
  id,
  name,
  phone,
  address,
  addressType,
  isDefault = false,
  variant,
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
        name="address-select"
        checked={isDefault}
        onChange={() => onSetDefault?.(id)}
        className={`mt-1 cursor-pointer ${isCompact ? '' : 'hidden'}`}
        style={{ accentColor: '#EB5E25' }}
      />
      <div className="flex cursor-pointer flex-col gap-2  transition-colors hover:bg-[#FFF8F5] md:gap-4">
        <div className="flex h-fit justify-between">
          <div className="flex flex-col gap-2 md:flex-row">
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
          <p className="font-nunito text-sm leading-5 text-[#737373]">
            {address}
          </p>
        </div>

        <div className="flex h-7 items-center gap-2">
          {addressType && (
            <span className="inline-block rounded-full bg-[#F3F4F6] px-2 py-1 text-xs font-medium text-[#6B7280]">
              {addressType === 'Home'
                ? 'Nhà riêng'
                : addressType === 'Work'
                  ? 'Công ty'
                  : addressType}
            </span>
          )}
          {isDefault && (
            <span className="inline-block rounded-full bg-[#EB5E25] px-2 py-1 text-xs font-medium text-white">
              Mặc định
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default AddressCard
