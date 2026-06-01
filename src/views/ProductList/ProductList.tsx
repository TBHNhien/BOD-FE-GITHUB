"use client";

import { getProductListSlug } from '@/actions/product';
import CategoryFilter from '@/components/categoryFilter/CategoryFilter';
import MobileCategoryFilterSheet from '@/components/categoryFilter/MobileCategoryFilterSheet';
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductCard from '@/components/products/ProductCard';
import TagSelector from '@/components/tag/TagSelector';
import { Button } from '@/components/ui/button';
import { appImages } from '@/constants/appInfo';
import { SORT_TAGS } from '@/constants/data';
import { useIsMobile } from '@/hook/useIsMobile';
import { ProductInterface } from '@/interface/product';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import BackToTop from '@/components/common/BackToTop';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
interface Props {
    categoryParam?: string
    keywordParam?: string
}

type ProductParams = {
    pageParam?: number;
    append?: boolean
}

const ProductList = (props: Props) => {
    const { categoryParam, keywordParam } = props;
    const router = useRouter();
    const [, startTransition] = useTransition();
    const searchParams = useSearchParams();
    const currentSort = searchParams.get("sort") || "best_seller";
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const isMobile = useIsMobile();
    const loadMoreRef = useRef<HTMLDivElement | null>(null);

    const normalizedCategorySlugs = useMemo(() => {
      if (!categoryParam?.trim()) return []

      const arr = categoryParam.split(',').map((item) => item.trim()).filter(Boolean)

      return arr.length > 0 ? arr : []
    }, [categoryParam])
    const activeCategorySlug = normalizedCategorySlugs[0];
    const keyword = useMemo(() => (keywordParam ?? "").trim(), [keywordParam]);
    const productTag = useMemo(() => {
        switch (currentSort) {
            case "best_seller":
                return "BestSeller";
            case "newest":
                return "Newest";
            case "price_desc":
                return "DecreasePrices";
            case "price_asc":
                return "IncreasePrices";
            default:
                return undefined;
        }
    }, [currentSort]);
    const categoryApiParam = useMemo(() => {
        if (normalizedCategorySlugs.length === 0) return undefined;
        return normalizedCategorySlugs.join(",");
    }, [normalizedCategorySlugs]);

    const PAGE_SIZE = 8;
    const [products, setProducts] = useState<ProductInterface[]>([]);
    const [loading, setLoading] = useState(false);
    const [total, setTotal] = useState(undefined);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [categoryName, setCategoryName] = useState(activeCategorySlug ? activeCategorySlug : "Tất cả");
    const [openMobileFilter, setOpenMobileFilter] = useState(false);
    const isFetchingRef = useRef(false);

    const decodeSlugLabel = useCallback((value: string) => {
        try {
            return decodeURIComponent(value);
        } catch {
            return value;
        }
    }, []);

    const fetchProducts = useCallback(async ({pageParam = 1, append = false}: ProductParams) => {
        if (isFetchingRef.current) 
            return;
        isFetchingRef.current = true;
        setLoading(true);
        try {
            const res = await getProductListSlug(
                pageParam,
                PAGE_SIZE,
                categoryApiParam,
                undefined,
                undefined,
                productTag,
                keyword
            );
            const items = res?.data?.items ?? [];
            const totalItems = res?.data?.total ?? 0;

            setTotal(totalItems);
            setPage(pageParam);
            setHasMore(pageParam * PAGE_SIZE < totalItems);

            setProducts((prev) => {
            if (!append) {
                return items;
            }
            const merged = [...prev, ...items].filter(
                    (item, index, self) =>
                    index === self.findIndex((p) => p.id === item.id)
                );
                return merged;
            });
            } catch (error) {
                console.error("Fetch products failed:", error);
            } finally {
                isFetchingRef.current = false;
                setLoading(false);
            }
        },
        [categoryApiParam, keyword, productTag]
    );

    useEffect(() => {
        const target = loadMoreRef.current;
        if (!target) 
            return;

        const observer = new IntersectionObserver(
            (entries) => {
                const first = entries[0];

                if (first.isIntersecting && hasMore && !loading && !isFetchingRef.current) {
                    fetchProducts({
                    pageParam: page + 1,
                    append: true,
                    });
                }
            },
            {
                root: null,
                rootMargin: "300px",
                threshold: 0,
            }
        );
        observer.observe(target);
        return () => {
            observer.disconnect();
        };
    }, [hasMore, loading, page, fetchProducts]);
    useEffect(() => {
        if (keyword) {
            setCategoryName(`${decodeSlugLabel(keyword)}`);
            return;
        }

        if (normalizedCategorySlugs.length === 0) {
            setCategoryName("Tất cả");
            return;
        }

        const formattedLabel = normalizedCategorySlugs
            .map((item) => decodeSlugLabel(item))
            .join(", ");
        setCategoryName(formattedLabel);
    }, [normalizedCategorySlugs, keyword, decodeSlugLabel]);

    useEffect(() => {
        setCrumb({
            name: "Danh sách sản phẩm ",
            pathname: "",
        })
    }, [categoryName, setCrumb])

    useEffect(() => {
        setPage(1);
        setHasMore(true);

        fetchProducts({ pageParam: 1, append: false });
    }, [categoryApiParam, fetchProducts]);

    const handleSeeMore = useCallback(() => {
        if (loading || !hasMore) 
            return;

        fetchProducts({
            pageParam: page + 1,
            append: true,
        });
    }, [loading, hasMore, page, fetchProducts]);

    const handleChangeCategory = useCallback((nextSlugs: string[]) => {
        const currentCategoryParam = normalizedCategorySlugs.join(",");
        const nextCategoryParam = nextSlugs.join(",");
        if (currentCategoryParam === nextCategoryParam) {
            return;
        }

        const params = new URLSearchParams(searchParams.toString());
        if (!nextCategoryParam) {
            params.delete("category");
        } else {
            params.set("category", nextCategoryParam);
        }

        startTransition(() => {
            router.replace(`/product-list?${params.toString()}`);
        });
    }, [router, normalizedCategorySlugs, searchParams]);

    const handleSortChange = useCallback((value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort", value);
        router.replace(`/product-list?${params.toString()}`);
    }, [router, searchParams]);

    const handleResetFilter = useCallback(() => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("category");
        params.delete("sort");
        router.replace(`/product-list?${params.toString()}`);
    }, [router, searchParams]);

    return (
        <>
            <div className='bg-[#FFF8F5] w-full'>
                <div className='container-page py-4 md:py-6 flex flex-col gap-4'>
                    <Breadcrumb />
                    {total === 0 && !loading && keyword && normalizedCategorySlugs.length === 0 ? (
                        <div className="w-full flex flex-col gap-4 items-center justify-center rounded-lg py-6 px-4 bg-[#FFFFFF] shadow-sm">
                            <div className="w-[120px] h-[120px] bg-transparent flex items-center justify-center">
                                <Image
                                    src={appImages.searchEmpty}
                                    alt="no-result"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <div className='flex flex-col gap-2 items-center justify-center'>
                                <h3 className="font-bold text-[#0A0A0A] text-base text-center">
                                    Không tìm thấy kết quả nào cho từ khoá trên
                                </h3>
                                <p className="text-[#737373] text-sm leading-5 text-center">
                                    Bạn hãy kiểm tra chính tả hoặc tìm bằng một từ hoặc cụm từ khác nhé.
                                </p>
                            </div>

                        </div>
                    ) : (
                        <div className='w-full gap-5 md:flex'>
                            <div className='w-[280px] hidden md:block'>
                                <CategoryFilter 
                                    selectedSlugs={normalizedCategorySlugs}
                                    onChangeCategory={handleChangeCategory}
                                />
                            </div>
                            <div className='flex-1 flex flex-col gap-3'>
                                {keyword && total !== undefined && (
                                    <h3 className="text-sm leading-5 text-[#0A0A0A]">
                                        Có {total} kết quả cho <span className="font-bold">&quot;{keyword}&quot;</span>
                                    </h3>
                                )}
                                <div className="w-full flex items-center justify-between gap-2 md:gap-3">
                                    <p className="text-sm font-nunito hidden md:block text-[#0A0A0A] shrink-0">
                                        Sắp xếp theo
                                    </p>

                                    <Button
                                        onClick={() => setOpenMobileFilter(true)}
                                        className="shrink-0 shadow-xs bg-[#EB5E25] md:hidden hover:bg-[#EB5E25] py-2 px-4 flex gap-2 rounded-[8px] h-[32px] text-white"
                                    >
                                        <Image
                                            src={appImages.iconListFilter}
                                            alt="icon-filter"
                                            width={16}
                                            height={16}
                                        />
                                        <p>Bộ lọc</p>
                                    </Button>

                                    <span className="shrink-0 md:hidden text-[#E5E5E5]">|</span>

                                    <div className={`${!isMobile ? "flex items-center gap-2 justify-end" : "flex-1 min-w-0 overflow-hidden"}`}>
                                        <TagSelector
                                            tags={SORT_TAGS}
                                            value={currentSort}
                                            onChange={handleSortChange}
                                            showCornerActive
                                            iconCheck={appImages.iconCheck.src}
                                        />
                                    </div>
                                </div>
                                {total === 0 && !loading ? (
                                    <div className="flex flex-col gap-4 items-center justify-center w-full md:py-6 py-4">
                                        <div className="w-[120px] h-[120px] bg-transparent flex items-center justify-center">
                                            <Image
                                                src={appImages.filterEmpty}
                                                alt="no-result"
                                                className="w-full h-full object-contain"
                                            />
                                        </div>
                                        <div className='flex flex-col gap-2 items-center justify-center'>
                                            <h3 className="text-base text-center">
                                                Không tìm thấy sản phẩm nào
                                            </h3>
                                            <p className="text-[#737373] text-sm text-center leading-5">
                                                Hãy thử áp dụng điều kiện khác hoặc{' '}
                                                <button 
                                                    className="text-[#EB5E25] cursor-pointer underline hover:opacity-80 bg-transparent p-0"
                                                    onClick={handleResetFilter}
                                                >
                                                    Đặt lại bộ lọc
                                                </button>
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <ProductCard
                                            data={products}
                                            showSeeMore={false}
                                            onSeeMore={handleSeeMore}
                                            hasMore={hasMore}
                                            isLoading={loading}
                                            totalProduct={total}
                                            cardClassName={!isMobile && "min-w-[224px] min-h-[328px]"}
                                            discountClassName={"w-[40px] lg:w-[50px] h-[60px] lg:h-[76px]"}
                                            imageHeight={224}
                                            showTotal={false}
                                        />
                                        <div ref={loadMoreRef} className="h-8" />
                                        {loading && products.length > 0 && (
                                            <p className="text-center text-sm text-[#737373] py-3">
                                                Đang tải...
                                            </p>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <MobileCategoryFilterSheet
                open={openMobileFilter}
                selectedSlugs={normalizedCategorySlugs}
                onClose={() => setOpenMobileFilter(false)}
                onApply={handleChangeCategory}
            />
            <BackToTop />
        </>
    )
}

export default ProductList