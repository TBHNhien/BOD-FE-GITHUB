import { formatPrice } from '@/lib/helper'
import { RecurringItemInterface } from '../type'
import RecurringProductItem from './RecurringProductItem'

interface RecurringConfirmProductListProps {
  selectedListItem: RecurringItemInterface[]
  totalPrice: number
  selectedTransport?: any;
  exceedLimitMessage?: string | null;
}

const RecurringConfirmProductList = ({
  selectedListItem,
  totalPrice,
  selectedTransport,
  exceedLimitMessage,
}: RecurringConfirmProductListProps) => {
  return (
    <div className="mt-2 flex flex-col rounded-[8px] bg-white shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1)]">
      <div className="grid items-center gap-4 border-b px-4 py-[15.5px] md:grid-cols-[1fr_130px_105px]">
        <h3 className="text-base font-bold text-black">
          Sản phẩm ({selectedListItem.length})
        </h3>
        <h3 className="hidden text-center text-base text-[#737373] md:block">
          Số lượng
        </h3>
        <h3 className="hidden text-right text-base text-[#737373] md:block">
          Thành tiền
        </h3>
      </div>

      <div className="px-4 pb-4">
        {selectedListItem.map((item: RecurringItemInterface) => (
          <RecurringProductItem key={item.id} item={item} />
        ))}
        <div className="flex items-center justify-between pt-4">
          <h3 className="text-base font-normal text-[#737373]">Tạm tính</h3>
          <span className="text-base font-normal text-[#0A0A0A]">{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex items-center justify-between pt-4">
          <h3 className="text-base font-normal text-[#737373]">Phí vận chuyển</h3>
          <span className={`text-base font-normal ${exceedLimitMessage ? 'shrink-0 text-[#EA580C] italic' : 'text-[#0A0A0A]'}`}>
            {exceedLimitMessage ? 'Thỏa thuận sau' : formatPrice(selectedTransport?.fee || 0)}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4">          
          <h3 className='text-base font-normal text-[#0A0A0A]'>Tổng tiền</h3>
          <span className='text-base font-bold text-[#EB5E25]'>
              {formatPrice(totalPrice + (exceedLimitMessage ? 0 : (selectedTransport?.fee || 0)))}
          </span>
        </div>
      </div>
    </div>
  )
}

export default RecurringConfirmProductList
