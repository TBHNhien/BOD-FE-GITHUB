"use client";
import { getProductList, getProductListSlug } from '@/actions/product';
import CategoryFilter from '@/components/categoryFilter/CategoryFilter';
import MobileCategoryFilterSheet from '@/components/categoryFilter/MobileCategoryFilterSheet';
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductCard from '@/components/products/ProductCard';
import TagSelector from '@/components/tag/TagSelector';
import { Button } from '@/components/ui/button';
import { appImages } from '@/constants/appInfo';
import { ProductsCampaign, SORT_TAGS } from '@/constants/data';
import { useIsMobile } from '@/hook/useIsMobile';
import { ProductInterface } from '@/interface/product';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, useTransition } from 'react';

interface Props {
    slug: string
}

type ProductParams = {
    pageParam?: number;
    append?: boolean
}

const ProductList = (props: Props) => {
    const { slug } = props;
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const searchParams = useSearchParams();
    const currentSort = searchParams.get("sort");
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const isMobile = useIsMobile();


    const PAGE_SIZE = 8;
    const [products, setProducts] = useState<ProductInterface[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasFetched, setHasFetched] = useState(false);
    const [categoryId, setCategoryId] = useState< number | null >(null);
    const [total, setTotal] = useState(undefined);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [categoryName, setCategoryName] = useState(slug === "tat-ca" ? "Tất cả" : slug);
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
            const res = await getProductListSlug(pageParam, PAGE_SIZE, slug);
            const items = res?.data?.items ?? [];
            const totalItems = res?.data?.total ?? 0;

            setTotal(totalItems);
            setPage(pageParam);
            setHasMore(pageParam * PAGE_SIZE < totalItems);

            setProducts((prev) => {
            if (!append) 
                return items;
            const merged = [...prev, ...items];
                return merged.filter(
                    (item, index, self) =>
                    index === self.findIndex((p) => p.id === item.id)
                );
            });
        } catch (error) {
            console.error("Fetch products failed:", error);
        } finally {
            isFetchingRef.current = false;
            setLoading(false);
        }
    },
    [slug]
  );


    useEffect(() => {
        setCategoryName(slug === "tat-ca" ? "Tất cả" : decodeSlugLabel(slug));
    }, [slug, decodeSlugLabel]);

    useEffect(() => {
        setCrumb({
            name: categoryName,
            pathname: "",
        })
    }, [categoryName, setCrumb])

    useEffect(() => {
        setPage(1);
        setHasMore(true);

        fetchProducts({ pageParam: 1, append: false });
    }, [slug, fetchProducts]);

    const handleSeeMore = useCallback(() => {
        if (loading || !hasMore) 
            return;

        fetchProducts({
            pageParam: page + 1,
            append: true,
        });
    }, [loading, hasMore, page, fetchProducts]);

    const handleChangeCategory = useCallback((nextSlug: string, nextName: string) => {
        if (!nextSlug || nextSlug === slug) 
            return;

        setCategoryName(nextName);

        const params = new URLSearchParams(searchParams.toString());
        const queryString = params.toString();

        startTransition(() => {
            router.replace(queryString ? `/product-list/${nextSlug}?${queryString}` : `/product-list/${nextSlug}`);
        });
    }, [router, slug, searchParams]);

    const handleSortChange = useCallback((value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("sort", value);
        router.replace(`/product-list/${slug}?${params.toString()}`);
    }, [router, slug, searchParams]);

    return (
        <>
            <div className='bg-[#FFF8F5] w-full py-3'>
                <div className='container-page py-3 flex flex-col gap-4 min-h-[100vh]'>
                    <Breadcrumb />
                    <div className='w-full gap-5 md:flex'>
                        <div className='w-[280px] hidden md:block'>
                            <CategoryFilter 
                                selectedSlug={slug}
                                onChangeCategory={handleChangeCategory}
                            />
                        </div>
                        <div className='flex-1 flex flex-col gap-3'>
                            <div className="w-full flex items-center justify-between gap-2 md:gap-3">
                                <p className="text-sm font-nunito hidden md:block text-[#737373] shrink-0">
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
                                    />
                                </div>
                            </div>
                            <ProductCard
                                data={products}
                                showSeeMore
                                onSeeMore={handleSeeMore}
                                hasMore={hasMore}
                                isLoading={loading}
                                totalProduct={total}
                                cardClassName={!isMobile && "min-w-[224px] min-h-[328px]"}
                                discountClassName={!isMobile && "w-[40px] lg:w-[50px] h-[60px] lg:h-[76px] -top-[2px]"}
                                imageHeight={224}
                                showTotal={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <MobileCategoryFilterSheet
                open={openMobileFilter}
                selectedSlug={slug}
                onClose={() => setOpenMobileFilter(false)}
                onApply={handleChangeCategory}
            />
        </>
    )
}

export default ProductList