import { SquarePen, Trash2 } from 'lucide-react'
import { Tag } from '../types'

interface AddressCardProps {
  id: number
  name: string
  phone: string
  address: string
  tags: Tag[]
  onEdit?: (id: number) => void
  onDelete?: (id: number) => void
}

const AddressCard = ({
  id,
  name,
  phone,
  address,
  tags,
  onEdit,
  onDelete,
}: AddressCardProps) => {
  return (
    <div className="flex cursor-pointer flex-col gap-2 rounded-md border border-[#E5E5E5] p-4 transition-colors hover:bg-[#FFF8F5] md:gap-4">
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
        {tags.map((tag, index) => (
          <span
            key={index}
            className={`rounded-md px-2 py-[2px] font-nunito text-xs font-semibold
              ${tag.variant === 'success' ? 'border border-[#0CA74D] bg-[#EEFCF3] text-[#0CA74D]' : ''}
              ${tag.variant === 'danger' ? 'bg-[#EB5E25] text-white' : ''}
              ${tag.variant === 'info' ? 'border border-[#60A5FA] bg-[#EFF6FF] text-[#3B82F6]' : ''}
            `}
          >
            {tag.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export default AddressCard
