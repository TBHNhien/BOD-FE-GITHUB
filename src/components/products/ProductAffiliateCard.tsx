"use client";

import { appImages } from "@/constants/appInfo";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo } from "react";
import ProductTags from "./ProductTags";
import { ProductInterface } from "@/interface/product";
import { Skeleton } from "../ui/skeleton";
import { getProductPrice } from "@/lib/productPrice";
import { formatPrice, formatSoldQuantity } from "@/lib/helper";
import { showCustomToast } from "../toast/CustomToast";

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
  onChangeCategory?: (id: number) => void;
  totalProduct?: number;
  onSeeMore?: () => void;
  hasMore?: boolean;
  codeCollaborator: string;
  promotionSlug?: string;
}

const ProductAffiliateCard = (props: Props) => {
  const {
    showTag = false,
    showSeeMore = false,
    isDirectList = false,
    showTotal = true,
    title,
    data,
    cardClassName = "",
    isLoading = false,
    totalProduct,
    hasMore,
    codeCollaborator,
    promotionSlug,
    onSeeMore,
  } = props;

  const products = data ?? [];
  const isInitialLoading = isLoading && products.length === 0;
  const isRefetching = isLoading && products.length > 0;
  const hasMorePropProvided = typeof hasMore !== "undefined";
  const shouldShowSeeMore = showSeeMore && products.length > 0 && (!hasMorePropProvided || hasMore);
    const handleCopy = async (slug: string) => {
        try {
            if(!slug)
                return;
            const originalUrl = window.location.origin;
            const value = `${originalUrl}/product/${slug}?collaborators=${codeCollaborator}`
            await navigator.clipboard.writeText(value);
  
            showCustomToast({
                  message: 'Đã copy link sản phẩm',
                  type: 'success',
            });
          } catch (error) {
            showCustomToast({
                message: 'Copy thất bại',
                type: 'error',
            });
        }
    };
  const renderSkeleton = useMemo(
    () => Array.from({ length: 8 }).map((_, index) => (
            <Skeleton
                key={index}
                className="bg-white rounded-[8px] h-[251px] lg:h-[406px] border animate-pulse"
            >
                <div className="h-[60%] bg-gray-200 rounded-t-[8px]" />
                <div className="p-4 flex flex-col gap-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                </div>
            </Skeleton>
        )),
    []
  );
    return (
        <div className="w-full flex flex-col gap-2 md:gap-4">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold font-nunito text-[#030712] leading-7">
                {title}
                </h3>

                {isDirectList ? (
                <Link
                    href={`/product-collection/${promotionSlug}`}
                    className="font-nunito font-medium text-sm text-[#EB5E25] hover:opacity-85"
                >
                    Xem tất cả
                </Link>
                ) : (
                showTotal &&
                (totalProduct ?? 0) > 0 && (
                    <p className="text-[#737373] text-sm font-nunito font-medium">
                    {totalProduct} sản phẩm
                    </p>
                )
                )}
            </div>

            {showTag && <ProductTags />}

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
                        {products.map((item) => {
                            const { finalPrice, originalPrice, discountPercent } = getProductPrice(item);
                            return(
                                <div
                                    key={item.id}
                                    className={`bg-white rounded-[8px] overflow-hidden cursor-pointer transition-transform duration-200 hover:scale-[1.02] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] ${cardClassName}`}
                                >
                                    <div className="relative w-full aspect-square overflow-hidden border-b">
                                        <div
                                            className="absolute top-0 right-0 z-10 w-[40px] lg:w-[54px] h-[60px] lg:h-[80px] rounded-[5px] flex flex-col pt-1 lg:pt-3 text-center text-black font-bold"
                                            style={{
                                                backgroundImage: `url(${appImages.discount.src})`,
                                                backgroundSize: "contain",
                                                backgroundRepeat: "no-repeat",
                                                backgroundPosition: "center",
                                            }}
                                        >
                                            <span className="text-[#EF4444] text-xs lg:text-sm font-bold font-nunito">
                                                -{discountPercent}%
                                            </span>
                                            <span className="text-xs lg:text-sm font-bold text-[#0A0A0A] font-nunito">
                                                GIẢM
                                            </span>
                                        </div>

                                        <Link
                                            href={`/product/${item.slug}?collaborators=${codeCollaborator}`}
                                            className="cursor-pointer transform-gpu will-change-transform transition-transform duration-300 ease-out hover:scale-[1.02]"
                                        >
                                            <Image
                                                src={item.image.desktopUrl || appImages.egg1}
                                                alt={item.name || "img-product"}
                                                fill
                                                className="object-cover"
                                                loading="lazy"
                                                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                            />
                                        </Link>
                                    </div>

                                    <div className="p-[10px] flex flex-col gap-1">
                                        <Link href={`/product/${item.slug}?collaborators=${codeCollaborator}`}>
                                            <p className="truncate text-[#0A0A0A] font-bold text-base hover:text-[#EB5E25] cursor-pointer">
                                                {item.name}
                                            </p>
                                        </Link>

                                        <p className="text-xs text-[#737373] font-normal leading-4">
                                            {formatSoldQuantity(item.soldQuantity)} đã bán
                                        </p>

                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex gap-1 items-center">
                                                <p className=" font-bold text-base text-[#EB5E25]">
                                                    {formatPrice(finalPrice)}
                                                </p>

                                                {discountPercent > 0 && (
                                                    <p className="text-xs text-[#737373] line-through">
                                                    {formatPrice(originalPrice)}
                                                    </p>
                                                )}
                                            </div>

                                            <button 
                                                onClick={() => handleCopy(item.slug)}
                                                className="w-8 h-8 shrink-0 rounded-[8px] bg-[#EB5E25] flex items-center justify-center hover:opacity-85"
                                            >
                                                <Image
                                                    src={appImages.iconShare}
                                                    alt="icon-share"
                                                    width={16}
                                                    height={16}
                                                />
                                            </button>
                                        </div>

                                        <div className="h-[28px] rounded-[8px] bg-[#FEE2E2] mb-1 flex items-center justify-center px-2">
                                            <p className="font-nunito text-[#DC2626] font-medium text-sm text-center truncate">
                                                Tỷ lệ hoa hồng: <span>0%</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                        </div>

                        {isRefetching && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="px-3 py-1.5 rounded-md bg-white/90 shadow text-sm text-[#737373]">
                                    Đang tải...
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            {!isLoading && shouldShowSeeMore && (
                <div className="flex items-center justify-center">
                    <button
                        onClick={onSeeMore}
                        disabled={isLoading}
                        className="w-[97px] h-[36px] rounded-[8px] border border-[#EB5E25] text-sm flex items-center justify-center cursor-pointer my-2 font-medium text-[#EB5E25] hover:opacity-85 bg-[#FFFFFF] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Đang tải..." : "Xem thêm"}
                    </button>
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

export default ProductAffiliateCard;