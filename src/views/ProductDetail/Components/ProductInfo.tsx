"use client";
import QuantitySelector from '@/components/quantityComponent/QuantityComponent';
import { formatPrice } from '@/lib/helper';
import React, { useState } from 'react'
import ProductBenefits from './ProductBenefits';

const ProductInfo = () => {
    const unitPrice = 887241;
    const unitOldPrice = 1083446;

    const [outOfStock, setOutOfStock] = useState(false);

    const [quantity, setQuantity] = useState(1);
    const price = unitPrice * quantity;
    const oldPrice = unitOldPrice * quantity;
    return (
        <div className='flex flex-col gap-5'>
            <div className='flex flex-col gap-1'>
                <h3 className='font-nunito text-lg font-bold text-[#0A0A0A]'>Hộp trứng gà Pinky Egg - Hộp 12 Quả</h3>
                <p className='text-xs font-nunito text-[#737373] font-normal'>341.7K đã bán</p>

                <div className='flex gap-3 items-center'>
                    <p className='font-nunito font-bold text-lg text-[#EB5E25]'>
                        {formatPrice(price)}
                    </p>
                    <span className='text-[#737373] text-xs line-through font-normal'>{formatPrice(oldPrice)}</span>
                    <span className='w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center'>
                        -50%
                    </span>
                </div>  

                {!outOfStock && (
                    <div className="h-[40px] w-full gap-5 mt-3 flex">
                        <div className="w-[22%]">
                            <QuantitySelector 
                                min={1}
                                max={99}
                                value={quantity}
                                onChange={setQuantity}
                            />
                        </div>

                        <div className="flex-1">
                            <button
                                className="w-full h-[40px] flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-85 text-[#EB5E25] font-nunito text-sm font-medium"
                                onClick={() => console.log("okee")}
                            >
                                Thêm vào giỏ hàng
                            </button>
                        </div>
                    </div>
                )}
                
                <hr className='bg-[#E5E5E5] w-full h-[1px] my-4'/>

                <div className='flex flex-col gap-1'>
                    <h4 className='font-nunito text-base font-bold text-[#0A0A0A] mb-2'>Mô tả sản phẩm</h4>

                    <div className='my-2'>
                        <p className='font-bold text-[#0A0A0A] font-nunito text-sm'>Nhà sản xuất:</p>
                        <p className='font-normal text-[#737373] font-nunito text-sm'>Trang trại Mebi Farm - Việt Nam</p>
                    </div>

                    <div className='my-2'>
                        <p className='font-bold text-[#0A0A0A] font-nunito text-sm'>Quy cách:</p>
                        <p className='font-normal text-[#737373] font-nunito text-sm'>12 quả/hộp</p>
                    </div>

                    <div>
                        <p className='font-bold text-[#0A0A0A] font-nunito text-sm'>Mô tả:</p>
                        <p className='font-normal text-[#737373] font-nunito text-sm'>
                            Khi cầm trên tay một quả trứng, nhiều người thường nghĩ đó là một “sản phẩm hoàn chỉnh”. 
                            Nhưng thực tế, trứng không phải là sản phẩm cơ học được tạo ra từ dây chuyền vô tri. Về bản chất, trứng là một sản phẩm sinh học – 
                            được hình thành mỗi ngày bên trong cơ thể gà mẹ. Vì vậy, mọi biến động về dinh dưỡng, môi trường sống hay trạng thái sinh 
                            lý của gà đều sẽ phản ánh trực tiếp lên chất lượng quả trứng.
                        </p>
                    </div>
                </div>

                <hr className='bg-[#E5E5E5] w-full h-[1px] my-4'/>

                <div className='flex flex-col gap-1'>
                    <h4 className='font-nunito text-base font-bold text-[#0A0A0A] mb-2'>Chi tiết sản phẩm</h4>

                    <div className='my-2'>
                        <p className='font-bold text-[#0A0A0A] font-nunito text-sm'>Thành phần</p>
                         <ul className="list-disc pl-2 mt-2 text-[#737373] text-sm font-nunito space-y-1">
                            <li>
                                100% trứng gà tươi. Không chứa chất bảo quản, không hormone tăng trưởng. 
                                Gà được nuôi bằng thức ăn tự nhiên, không GMO.
                            </li>
                            <li>
                                Thành phần dinh dưỡng trong mỗi quả trứng: 
                                Protein: 6.5g – Chất béo: 5g – Carbohydrate: 0.6g – Cholesterol: 186mg
                            </li>
                        </ul>
                    </div>
                    <div>
                        <ProductBenefits />
                    </div>
                </div>

            </div>
        </div>
    )
}

export default ProductInfo