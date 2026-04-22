'use client'

import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { Calendar } from 'lucide-react'
import { PromotionDetail } from '@/interface/promotion'
import { formatDate } from '@/lib/helper'
import PromotionDescription from './PromotionDescription'
interface Props{
  data: PromotionDetail
}

const ProductDetail = (props: Props) => {
  const { data } = props;
  return (
    <div className="bg-[#FFFFFF] rounded-[8px] p-4 md:p-6 shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)]">
      <div className="flex flex-col lg:flex-row gap-8">
        <img
          src={data.images.destopUrl[0]}
          alt="img-product"
          className="w-full lg:w-[500px] lg:h-[500px] rounded-[8px] object-cover"  
        />
        <div className="flex flex-col gap-3 md:gap-4 rounded-lg flex-1">
          <h3 className="text-lg leading-7 font-bold text-[#030712]">
            {data.name}
          </h3>

          <div className="flex h-7 w-fit items-center gap-1 rounded-sm bg-[#EEFCF3] px-[10px] text-[#028037]">
            <Calendar width={12} height={12} />
            <span className="text-sm leading-7 font-medium">
              {formatDate(data.from)} - {formatDate(data.to)}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="font-nunito text-md font-bold leading-6 text-[#0A0A0A]">
              Chi tiết chương trình
            </h3>
            {/* <div className="flex flex-col gap-1">
              <p className="text-sm text-[#737373] leading-5">
                Chào Tết Nguyên Đán 2026 <br/> 
                Nhân dịp Tết đến Xuân về, Pinky Egg gửi đến quý khách hàng chương trình ưu đãi đặc biệt với giá cực hời
                cho toàn bộ sản phẩm trứng gà tươi ngon.
              </p>
              <div className="flex flex-col gap-2 text-sm text-[#737373]">
                <h4 className="font-nunito leading-5">Ưu đãi bao gồm</h4>
                <ul className="list-disc space-y-1 pl-6 leading-5">
                  <li>Giảm giá đến 20% các sản phẩm được chọn</li>
                  <li>Freeship cho đơn hàng từ 200.000đ</li>
                  <li>Tặng kèm voucher cho đơn hàng tiếp theo</li>
                </ul>
              </div>
              <div className="flex flex-col gap-2 text-sm text-[#737373]">
                <h4 className="font-nunito leading-5">
                  Điều kiện áp dụng
                </h4>
                <ul className="list-disc space-y-1 pl-6 leading-5">
                  <li>Áp dụng cho tất cả khách hàng</li>
                  <li>Không giới hạn số lần mua</li>
                  <li>Không áp dụng cùng các chương trình khuyến mãi khác</li>
                </ul>
              </div>
            </div> */}
            <PromotionDescription content={data.description} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
