"use client";
import { getProductList, getProductListSlug } from '@/actions/product';
import CategoryFilter from '@/components/categoryFilter/CategoryFilter';
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductCard from '@/components/products/ProductCard';
import TagSelector from '@/components/tag/TagSelector';
import { ProductsCampaign, SORT_TAGS } from '@/constants/data';
import { ProductInterface } from '@/interface/product';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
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


    const PAGE_SIZE = 8;
    const [products, setProducts] = useState<ProductInterface[]>([]);
    const [loading, setLoading] = useState(false);
    const [hasFetched, setHasFetched] = useState(false);
    const [categoryId, setCategoryId] = useState< number | null >(null);
    const [total, setTotal] = useState(undefined);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [categoryName, setCategoryName] = useState(slug === "tat-ca" ? "Tất cả" : slug);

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
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-4 min-h-[100vh]'>
                <Breadcrumb />
                <div className='w-full gap-5 flex'>
                    <div className='w-[280px]'>
                        <CategoryFilter 
                            selectedSlug={slug}
                            onChangeCategory={handleChangeCategory}
                        />
                    </div>
                    <div className='flex-1 flex flex-col gap-3'>
                        {/* <p className='text-sm text-[#0A0A0A] font-normal'>Có 16 kết quả cho "<strong>Trứng</strong>"</p> */}
                        <div className="w-full flex items-center justify-between h-[32px]">
                            <p className="text-sm font-nunito text-[#737373]">Sắp xếp theo</p>
                            <div className="flex items-center gap-2 justify-end">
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
                            cardClassName="min-w-[224px] min-h-[328px]"
                            discountClassName="w-[40px] lg:w-[50px] h-[60px] lg:h-[76px] -top-[2px]"
                            imageHeight={224}
                            showTotal={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductList