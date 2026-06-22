"use client";

import { appImages } from "@/constants/appInfo";
import { ProductInterface } from "@/interface/product";
import { calculateDiscountPercent, formatPrice, formatSoldQuantity } from "@/lib/helper";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Skeleton } from "../ui/skeleton";
import ProductTags from "./ProductTags";
import { useIsMobile } from "@/hook/useIsMobile";
import Image from "next/image";
import QuantitySelector from "./QuantitySelector";
import { showCustomToast } from "@/components/toast/CustomToast";
interface Props {
    showTag?: boolean;
    showSeeMore?: boolean;
    title?: string;
    isDirectList?: boolean;
    data: ProductInterface[];
    cardClassName?: string;
    discountClassName?: string;
    showTotal?: boolean;
    isLoading?: boolean;
    isDirect?: boolean;
    onChangeCategory?: (slug: string) => void;
    slugCollection?: string;
    totalProduct?: number;
    imageHeight?: number;
    skeleton?: number;
    onSeeMore?: () => void;
    hasMore?: boolean;
    promotionSlug?: string;
    selectedCategorySlug?: string;
    showQuantitySelector?: boolean;
    onQuantityChange?: (item: ProductInterface, quantity: number) => void;
    selectedQuantities?: Record<number, number>;
    onViewDetailProduct?: (product: ProductInterface) => void;
    hideDiscountPrice?: boolean;
}

const ProductCard = (props: Props) => {
    const isMobile = useIsMobile();
    const {
        showTag = false,
        showSeeMore = false,
        isDirectList = false,
        isDirect = false,
        showTotal = true,
        skeleton = 8,
        title,
        data,
        cardClassName = "min-w-[120px] md:min-w-[195px] lg:min-w-[296px]",
        discountClassName = "w-[40px] lg:w-[50px] h-[60px] lg:h-[76px]",
        isLoading = false,
        totalProduct,
        imageHeight = !isMobile ? 302 : 167.5,
        hasMore,
        slugCollection,
        promotionSlug,
        selectedCategorySlug,
        onChangeCategory,
        onSeeMore,
        showQuantitySelector = false,
        onQuantityChange,
        selectedQuantities,
        onViewDetailProduct,
        hideDiscountPrice = false
    } = props;

    const category = selectedCategorySlug?.trim();
    const seeMoreHref = category
        ? `/product-list?category=${encodeURIComponent(category)}`
        : "/product-list";
    const products = data ?? [];
    const isInitialLoading = isLoading && products.length === 0;
    const isRefetching = isLoading && products.length > 0;
    const hasMorePropProvided = typeof hasMore !== "undefined";
    const shouldShowSeeMore = showSeeMore && products.length > 0 && (!hasMorePropProvided || hasMore);
    const [quantities, setQuantities] = useState<Record<number, number>>(selectedQuantities || {});


    useMemo(() => {
        if (selectedQuantities && Object.keys(selectedQuantities).length > 0) {
            setQuantities(selectedQuantities);
        }
    }, [selectedQuantities]);

    const handleUpdateQuantity = (e: any, item: ProductInterface, quantity: number) => {
        e.preventDefault();
        setQuantities(prev => {
            const current = prev[item.id] || 0;
            const newQty = current + quantity;

            if (quantity > 0 && newQty > item.stockQuantity) {
                showCustomToast({ message: "Số lượng sản phầm đã đạt giới hạn tồn kho", type: 'error' });
                return prev;
            }

            if (onQuantityChange) {
                onQuantityChange(item, newQty);
            }
            return { ...prev, [item.id]: newQty };
        });
    };

    const renderSkeleton = useMemo(() =>
        Array.from({ length: skeleton }).map((_, index) => (
            <Skeleton
                key={index}
                className={`bg-white rounded-[8px] ${cardClassName} h-[251px] lg:h-[406px] border animate-pulse`}
            >
                <div className="h-[60%] bg-gray-200 rounded-t-[8px]" />
                <div className="p-4 flex flex-col gap-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                </div>
            </Skeleton>
        )
    ),[]);
    return (
        <div className="w-full flex flex-col gap-2 md:gap-4">
            <div className="flex justify-between items-center">
                <h3 className="text-sm md:text-xl  font-bold truncate w-fit font-nunito text-[#030712] leading-7">
                    {title}
                </h3>

                {isDirectList ? (
                    <Link
                        // href={`/product-collection/${slugCollection}`}
                        href={`/product-collection/${promotionSlug}`}
                        className="font-nunito font-medium text-xs md:text-sm text-[#EB5E25] hover:opacity-85"
                    >
                        Xem tất cả
                    </Link>
                ) : (
                    showTotal && (totalProduct ?? 0) > 0 && (
                        <p className="text-[#737373] text-sm font-nunito font-medium">
                            {totalProduct} sản phẩm
                        </p>
                    )
                )}
            </div>
            {showTag && <ProductTags onChangeCategory={(_, slug) => {
                onChangeCategory?.(slug);
            }} />}
            <div className="relative">
                {isInitialLoading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-2 lg:gap-6">
                        {renderSkeleton}
                    </div>
                ) : (
                    <>
                        <div
                            className={`grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl1440:grid-cols-4 gap-2 lg:gap-6 transition-opacity duration-200 ${
                                isRefetching ? "opacity-60" : "opacity-100"
                            }`}
                        >
                        {products.map((item) => (
                            <div
                                key={item.id}
                                className={`bg-white rounded-[8px] overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-[1.02] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] ${cardClassName}`}
                            >
                                <div className="relative w-full aspect-square overflow-hidden">
                                    {!hideDiscountPrice && item.discount !== 0 && (
                                        <div
                                            className={`absolute -top-[0] -right-[0] z-10 rounded-tr-[8px] flex flex-col pt-[5px] lg:pt-[10px] text-center text-black font-bold ${discountClassName}`}
                                            style={{
                                                backgroundImage: `url(${appImages.discount.src})`,
                                                backgroundSize: "cover",
                                                backgroundRepeat: "no-repeat",
                                                backgroundPosition: "center",
                                            }}
                                        >
                                            <span className="text-[#EF4444] text-xs lg:text-sm font-bold font-nunito">
                                                {calculateDiscountPercent(item.sellingPrice, item.discount)}%
                                            </span>
                                            <span className="text-xs lg:text-sm font-bold text-[#0A0A0A] font-nunito">
                                                GIẢM
                                            </span>
                                        </div>
                                        )
                                    }
                                    {/* <Link href={`/product/${item.slug}`} className="block w-full h-full">
                                        <img
                                            src={item.image.desktopUrl || appImages.egg1.src}
                                            alt="img-product"
                                            className="block w-full h-full object-cover"
                                            // style={{ height: `${imageHeight}px` }}
                                            loading="lazy"
                                        />
                                    </Link> */}
                                    {
                                        onViewDetailProduct ? (
                                            <div 
                                                onClick={(e) => {
                                                    e.stopPropagation(); 
                                                    onViewDetailProduct(item);
                                                }} 
                                                className="block w-full h-full"
                                            >
                                                <Image
                                                    src={item?.image?.desktopUrl || item.defaultImageUrl || appImages.egg1.src}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                                    loading="lazy"
                                                />
                                            </div>
                                        ) : (
                                            <Link href={`/product/${item.slug}`} className="block w-full h-full">
                                                <Image
                                                    src={item?.image?.desktopUrl || item.defaultImageUrl || appImages.egg1.src}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                                    loading="lazy"
                                                />
                                            </Link>
                                        )
                                    }
                                    {showQuantitySelector && (
                                        <QuantitySelector
                                            quantity={quantities[item.id] || 0}
                                            onIncrease={(e) => handleUpdateQuantity(e, item, 1)}
                                            onDecrease={(e) => handleUpdateQuantity(e, item, -1)}
                                            className="absolute bottom-2 right-2 z-10 md:hidden"
                                        />
                                    )}
                                </div>
                                <div className="p-2 md:p-4 h-[84px] md:h-[104px] flex flex-col justify-center gap-1 border-t">
                                    {onViewDetailProduct ? (
                                        <p 
                                            className="truncate text-[#0A0A0A] font-nunito font-bold text-sm md:text-base hover:text-[#EB5E25] cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onViewDetailProduct(item);
                                            }}
                                        >
                                            {item.shortName ? item.shortName : item.name}
                                        </p>
                                    ) : (
                                        <Link href={`/product/${item.slug}`}>
                                            <p className="truncate text-[#0A0A0A] font-nunito font-bold text-sm md:text-base hover:text-[#EB5E25] cursor-pointer">
                                                {item.shortName ? item.shortName : item.name}
                                            </p>
                                        </Link>
                                    )}
                                    <p className="text-xs font-nunito text-[#737373] font-normal leading-4">
                                        {formatSoldQuantity(item.soldQuantity)} đã bán
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <p className="font-nunito font-bold text-base text-[#EB5E25]">
                                            {!hideDiscountPrice ? (
                                                <>
                                                    {formatPrice(item.sellingPrice - item.discount)}
                                                    {item.discount !== 0 && (<span className="text-[#737373] text-xs line-through font-normal ml-1">{formatPrice(item.sellingPrice)} </span>)}
                                                </>
                                            ) : (
                                                formatPrice(item.sellingPrice)
                                            )}
                                        </p>
                                        {showQuantitySelector && (
                                            <QuantitySelector
                                                quantity={quantities[item.id] || 0}
                                                onIncrease={(e) => handleUpdateQuantity(e, item, 1)}
                                                onDecrease={(e) => handleUpdateQuantity(e, item, -1)}
                                                className="hidden md:block"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                        </div>
                        {/* {isRefetching && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="px-3 py-1.5 rounded-md bg-white/90 shadow text-sm text-[#737373]">
                                    Đang tải...
                                </div>
                            </div>
                        )} */}
                    </>
                )}
            </div>

            {!isLoading && shouldShowSeeMore && (
                <div className="flex items-center justify-center">
                    {isDirect ? (
                        <Link
                            href={seeMoreHref}
                            className="py-2 px-4 leading-5 rounded-[8px] btn-hover-glow border border-[#EB5E25] text-sm flex items-center justify-center cursor-pointer my-2 font-medium text-[#EB5E25] hover:opacity-85 bg-[#FFFFFF] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Xem danh sách
                        </Link>
                    ) : (
                        <button
                            onClick={onSeeMore}
                            disabled={isLoading}
                            className="py-2 px-4 leading-5 rounded-[8px] btn-hover-glow border border-[#EB5E25] text-sm flex items-center justify-center cursor-pointer my-2 font-medium text-[#EB5E25] hover:opacity-85 bg-[#FFFFFF] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Đang tải..." : "Xem danh sách"}
                        </button>
                    )}
                </div>
            )}

            {!isLoading && products.length === 0 && (
                <div className="flex items-center justify-center">
                    <p>Không tìm thấy sản phẩm!!!</p>
                </div>
            )}
        </div>
    );
};

export default ProductCard;