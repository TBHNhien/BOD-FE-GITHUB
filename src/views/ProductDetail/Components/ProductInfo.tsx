"use client";
import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import QuantitySelector from "@/components/quantityComponent/QuantityComponent";
import { Button } from "@/components/ui/button";
import { appImages } from "@/constants/appInfo";
import { ProductDetailInterface } from "@/interface/product";
import { formatPrice, formatSoldQuantity } from "@/lib/helper";
import ProductBenefits from "./ProductBenefits";
import { showCustomToast } from "@/components/toast/CustomToast";

interface Props {
    productDetail: ProductDetailInterface;
    isLoading: boolean;
    isBuyNow: boolean;
    onAddToCart: (id: number, quantity: number) => void;
    onBuyNow: (id: number, quantity: number) => void;
    onBack?: () => void;
    onAddToList?: (item: any, quantity: number) => void;
    urlDeclaration?: string;
    isRecurringMode?: boolean;
}

const ProductInfo = (props: Props) => {
    const {
        productDetail,
        isLoading,
        isBuyNow,
        urlDeclaration,
        onAddToCart,
        onBuyNow,
        onBack,
        onAddToList,
        isRecurringMode
    } = props;

    const [outOfStock, setOutOfStock] = useState(false);
    const [expandedAll, setExpandedAll] = useState(false);
    const [quantity, setQuantity] = useState(1);

    const {
        sellingPrice,
        discountPrice,
        promotion,
        stockQuantity = 0,
        soldQuantity
    } = productDetail.salesInfo;

    // const maxQuantity = useMemo(() => {
    //     return Math.min(stockQuantity, 50);
    // }, [stockQuantity]);
    const maxQuantity = stockQuantity;

    const finalPrice = useMemo(() => {
        if (promotion?.isEnabled && promotion.discountedPrice) {
            return promotion.discountedPrice;
        }

        if (discountPrice) {
            return sellingPrice - discountPrice;
        }

        return sellingPrice;
    }, [sellingPrice, discountPrice, promotion]);

    const totalPrice = useMemo(() => {
        if (quantity <= 0) return 0;
        return finalPrice * quantity;
    }, [finalPrice, quantity]);

    const discountPercent = useMemo(() => {
        if (promotion?.isEnabled && promotion.discountPercent) {
            return Math.floor(promotion.discountPercent);
        }

        if (discountPrice > 0 && sellingPrice > 0) {
            return Math.floor((discountPrice / sellingPrice) * 100);
        }

        return 0;
    }, [promotion, discountPrice, sellingPrice]);

    const shouldShowDiscount = useMemo(() => {
        return (
            (promotion?.isEnabled && !!promotion?.discountedPrice && discountPercent > 0) ||
            (!!discountPrice && discountPrice > 0 && discountPercent > 0)
        );
    }, [promotion, discountPrice, discountPercent]);

    const shouldShowNutritionToggle = useMemo(() => {
        const nutrition = productDetail.nutritionInfo;

        const fields = [
            nutrition?.ingredients,
            nutrition?.uses,
            nutrition?.usageInstructions,
            nutrition?.notes,
            nutrition?.storageInstructions,
            nutrition?.manufacturerInfo,
        ];

        const totalItems = fields.reduce((total, field) => {
            if (!field) 
                return total;
            const items = Array.isArray(field) ? field.filter(Boolean) : field.split("\n").map((item) => item.trim()).filter(Boolean);
            return total + items.length;
        }, 0);

        return totalItems > 8;
    }, [productDetail.nutritionInfo]);

    useEffect(() => {
        if (maxQuantity <= 0) {
            setOutOfStock(true);
            setQuantity(0);
            return;
        }

        setOutOfStock(false);

        setQuantity((prev) => {
            if (prev <= 0) return 1;
            if (prev > maxQuantity) return maxQuantity;
            return prev;
        });
    }, [maxQuantity]);

    const handleChangeQuantity = (val: number) => {
        if (maxQuantity <= 0) {
            setQuantity(0);
            return;
        }

        if (val === 0) {
            setQuantity(0);
            return;
        }

        if (val < 0) {
            setQuantity(1);
            return;
        }

        setQuantity(Math.min(val, maxQuantity));
    };

    const handleAddToCart = () => {
        if (maxQuantity <= 0) 
            return;

        const safeQuantity = Math.min(Math.max(quantity, 1), maxQuantity);
        onAddToCart(productDetail.id, safeQuantity);
    };

    const handleBuyNow = () => {
        if (maxQuantity <= 0) 
            return;

        const safeQuantity = Math.min(Math.max(quantity, 1), maxQuantity);
        onBuyNow(productDetail.id, safeQuantity);
    };

    const handleOpenDocument = () => {
        window.open(urlDeclaration, "_blank", "noopener,noreferrer");
    }

    return (
        <div className="flex flex-col gap-5">
            <div className="flex flex-col">
                <h3 className="font-nunito text-lg font-bold text-[#0A0A0A] leading-7">
                    {productDetail.basicInfo.name}
                </h3>

                <p className="text-xs font-nunito text-[#737373] font-normal leading-4">
                    {formatSoldQuantity(soldQuantity)} đã bán
                </p>

                <div className="flex gap-3 items-center">
                    <p className="font-nunito font-bold text-lg text-[#EB5E25] leading-7">
                        {formatPrice(finalPrice)}
                    </p>

                    {shouldShowDiscount && (
                        <>
                            <span className="text-[#737373] text-xs line-through font-normal">
                                {formatPrice(sellingPrice)}
                            </span>

                            <span className="w-[56px] h-[28px] text-sm font-medium text-[#DC2626] rounded-[8px] bg-[#FEE2E2] flex items-center justify-center">
                                -{discountPercent}%
                            </span>
                        </>
                    )}
                </div>

                {!outOfStock ? (
                    <div className="w-full mt-4 space-y-4">
                        <div className="w-[120px] h-[40px] md:w-[22%]">
                            <QuantitySelector
                                min={1}
                                max={stockQuantity}
                                value={quantity}
                                onChange={handleChangeQuantity}
                            />
                        </div>

                        <div className="flex justify-between items-center w-full shadow-sm bg-[#F0FDF4] rounded-[8px] p-3">
                            <p className="text-sm font-normal text-[#737373]">Tạm tính</p>
                            <span className="text-sm font-bold text-[#0A0A0A]">
                                {formatPrice(totalPrice)}
                            </span>
                        </div>
                        {isRecurringMode ? (
                            <div className="flex w-full flex-col-reverse gap-4 md:w-auto md:flex-row md:gap-4">
                                <Button
                                    loading={isLoading}
                                    disabled={isLoading || maxQuantity <= 0}
                                    className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-transparent hover:bg-transparent flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-85 text-[#EB5E25] text-sm font-medium"
                                    onClick={onBack}
                                >
                                    Quay lại
                                </Button>

                                <Button
                                    loading={isBuyNow}
                                    disabled={isBuyNow || maxQuantity <= 0}
                                    className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-[#EB5E25] hover:bg-[#EB5E25] flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-90 text-white text-sm font-medium"
                                    onClick={()=> onAddToList && onAddToList(productDetail, quantity)}
                                >
                                    Thêm vào giỏ hàng
                                </Button>
                            </div>   
                        ) : (
                        <div className="flex w-full flex-col-reverse gap-4 md:w-auto md:flex-row md:gap-4">
                            <Button
                                loading={isLoading}
                                disabled={isLoading || maxQuantity <= 0}
                                className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-transparent hover:bg-transparent flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-85 text-[#EB5E25] text-sm font-medium"
                                onClick={handleAddToCart}
                            >
                                Thêm vào giỏ hàng
                            </Button>

                            <Button
                                loading={isBuyNow}
                                disabled={isBuyNow || maxQuantity <= 0}
                                className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-[#EB5E25] hover:bg-[#EB5E25] flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-90 text-white text-sm font-medium"
                                onClick={handleBuyNow}
                            >
                                Mua ngay
                            </Button>
                        </div>
                        )}
                    </div>
                ) : (
                    <div className="w-full mt-4 space-y-4">
                        <div className="flex justify-between items-center w-full shadow-sm bg-[#FEF2F2] rounded-[8px] p-3">
                            <p className="text-sm font-normal text-[#737373]">Tình trạng</p>
                            <span className="text-sm font-bold text-[#DC2626]">Hết hàng</span>
                        </div>
                        {isRecurringMode ? (
                                <div className="flex w-full flex-col-reverse gap-4 md:w-auto md:flex-row md:gap-4">
                                    <Button
                                        loading={isLoading}
                                        className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-transparent hover:bg-transparent flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-85 text-[#EB5E25] text-sm font-medium"
                                        onClick={onBack}
                                    >
                                        Quay lại
                                    </Button>

                                    <Button
                                        loading={isBuyNow}
                                        disabled={isBuyNow || maxQuantity <= 0}
                                        className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-[#EB5E25] hover:bg-[#EB5E25] flex items-center font-nunito cursor-pointer justify-center border border-[#EB5E25] rounded-[8px] hover:opacity-90 text-white text-sm font-medium"
                                        onClick={()=> onAddToList && onAddToList(productDetail, quantity)}
                                    >
                                        Thêm vào giỏ hàng
                                    </Button>
                                </div>   
                            ) : (
                            <div className="flex w-full flex-col gap-4 md:w-auto md:flex-row md:gap-4">
                                <Button
                                    disabled
                                    className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-transparent hover:bg-transparent flex items-center font-nunito justify-center border border-[#D4D4D4] rounded-[8px] text-[#A3A3A3] text-sm font-medium cursor-not-allowed"
                                >
                                    Thêm vào giỏ hàng
                                </Button>

                                <Button
                                    disabled
                                    className="flex-[1_1_0%] min-w-[311px] md:min-w-0 min-h-[40px] bg-[#D4D4D4] hover:bg-[#D4D4D4] flex items-center font-nunito justify-center border border-[#D4D4D4] rounded-[8px] text-white text-sm font-medium cursor-not-allowed"
                                >
                                    Mua ngay
                                </Button>
                            </div>
                            )
                        }
                    </div>
                )}

                <hr className="bg-[#E5E5E5] w-full h-[1px] my-4" />

                <div className="flex flex-col gap-1">
                    <h4 className="font-nunito text-base font-bold text-[#0A0A0A]">
                        Mô tả sản phẩm
                    </h4>

                    <div className="mt-2 leading-5">
                        <p className="font-bold text-[#0A0A0A] font-nunito text-sm">
                            Nhà sản xuất:
                        </p>
                        <p className="font-normal text-[#737373] font-nunito text-sm">
                            {productDetail.basicInfo.manufacturer}
                        </p>
                    </div>

                    <div className="mt-2 leading-5">
                        <p className="font-bold text-[#0A0A0A] font-nunito text-sm">
                            Quy cách:
                        </p>
                        <p className="font-normal text-[#737373] font-nunito text-sm">
                            {productDetail.basicInfo.unit}
                        </p>
                    </div>

                    <div className="mt-2 leading-5">
                        <p className="font-bold text-[#0A0A0A] font-nunito text-sm">
                            Mô tả:
                        </p>
                        <p className="font-normal text-[#737373] font-nunito text-sm">
                            {productDetail.basicInfo.description}
                        </p>
                    </div>
                </div>

                <hr className="bg-[#E5E5E5] w-full h-[1px] my-4" />

                <div className="flex flex-col gap-3">
                    <h4 className="font-nunito text-base font-bold text-[#0A0A0A]">
                        Chi tiết sản phẩm
                    </h4>

                    <div className="relative">
                        <motion.div
                            initial={false}
                            animate={{
                                height: expandedAll ? "auto" : 250,
                            }}
                            transition={{ duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }}
                            className="overflow-hidden"
                        >
                            <div className="flex flex-col gap-4">
                                <ProductBenefits
                                    title="Thành phần"
                                    content={productDetail.nutritionInfo?.ingredients}
                                />

                                <ProductBenefits
                                    title="Công dụng"
                                    content={productDetail.nutritionInfo?.uses}
                                />

                                <ProductBenefits
                                    title="Cách sử dụng"
                                    content={productDetail.nutritionInfo?.usageInstructions}
                                />

                                <ProductBenefits
                                    title="Lưu ý"
                                    content={productDetail.nutritionInfo?.notes}
                                />

                                <ProductBenefits
                                    title="Cách bảo quản"
                                    content={productDetail.nutritionInfo?.storageInstructions}
                                />

                                <ProductBenefits
                                    title="Thông tin SX"
                                    content={productDetail.nutritionInfo?.manufacturerInfo}
                                />
                            </div>
                        </motion.div>

                        {!expandedAll && shouldShowNutritionToggle && (
                            <div className="pointer-events-none absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white via-white/85 to-transparent" />
                        )}
                    </div>

                    {shouldShowNutritionToggle && (
                        <div className="flex justify-center">
                            <button
                                onClick={() => setExpandedAll((prev) => !prev)}
                                className="flex items-center gap-2 text-[#EB5E25] text-sm font-medium hover:opacity-80"
                            >
                                {expandedAll ? "Thu gọn" : "Xem thêm"}
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform duration-300 ${
                                        expandedAll ? "rotate-180" : ""
                                    }`}
                                />
                            </button>
                        </div>
                    )}
                </div>

                <hr className="bg-[#E5E5E5] w-full h-[1px] my-4" />

                <Button
                    disabled={!urlDeclaration}
                    type="button"
                    onClick={handleOpenDocument}
                    className="flex gap-3 items-center bg-transparent hover:bg-transparent w-fit cursor-pointer hover:opacity-80 transition"
                >
                    <div className="w-4 h-4">
                        <Image
                            src={appImages.iconFileCheck}
                            alt="icon-file-check"
                            width={16}
                            height={16}
                        />
                    </div>
                    <span className="text-sm font-semibold text-[#EB5E25]">
                        Xem giấy công bố sản phẩm
                    </span>
                </Button>
            </div>
        </div>
    );
};

export default ProductInfo;