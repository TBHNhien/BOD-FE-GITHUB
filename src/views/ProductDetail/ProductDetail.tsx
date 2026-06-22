"use client";
import { getProductListRelated } from '@/actions/product';
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductGallery from '@/components/productGallery/ProductGallery';
import ProductCard from '@/components/products/ProductCard';
import { ProductDetailInterface, ProductInterface } from '@/interface/product';
import { openLogin, openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer';
import { addOrUpdateCartAsync, cartByBuyNowAsync } from '@/redux/store/slices/cart/cart.action';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed';
import ProductInfo from './Components/ProductInfo';
import { animateFlyToCart } from '@/lib/helper';
import { showCustomToast } from '@/components/toast/CustomToast';
import SpinLoader from '@/components/loading/SpinLoader';
import { getCustomerRefFromUser } from '@/lib/analytics/customer-ref';
import { trackViewProduct, trackAddToCart } from '@/lib/analytics/ecommerce';
import { buildProductTrackingPayload } from '@/lib/analytics/builders/product';
import ProductAffiliateCard from '@/components/products/ProductAffiliateCard';
import { COLLABORATOR_STATUS } from '@/constants/account.constant';

interface Props{
    data: ProductDetailInterface;
}

type ProductParams = {
    pageParam?: number;
    append?: boolean
}

const ProductDetail = (props: Props) => {
    const { data } = props; 
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const searchParams = useSearchParams();
    const isCollaboratorUrl = searchParams.get("collaborators");
    const auth = useSelector((state: RootState) => state.auth.user);
    const affiliate = useSelector((state: RootState) => state.auth.affiliate);
    const isCollaborator = affiliate?.status === COLLABORATOR_STATUS.ACTIVE && isCollaboratorUrl;
    const codeCollaborator = affiliate?.code;
    const { loading: isAddToCart } = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch<AppDispatch>();
    const router = useRouter();
    const isPhoneConfirmed = usePhoneConfirmed();
    const PAGE_SIZE = 12;

    const [relatedProducts, setRelatedProducts] = useState<ProductInterface[]>([]);
    const [loading, setLoading] = useState(false);
    const [isBuyNow, setIsBuyNow] = useState(false);
    const [hasFetched, setHasFetched] = useState(false);
    const [total, setTotal] = useState(undefined);
    const [page, setPage] = useState(1);
    // const [hasMore, setHasMore] = useState(true);
    const [showPageLoader, setShowPageLoader] = useState(true);

    const sectionRef = useRef<HTMLElement | null>(null);
    const customerRef = useMemo(() => getCustomerRefFromUser(auth), [auth])
    const isFetchingRef = useRef(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowPageLoader(false);
        }, 1800);

        return () => clearTimeout(timer);
    }, []);

    const productPayload = useMemo(() => {
        return buildProductTrackingPayload(data)
    }, [data])

    const trackedProductRef = useRef<string | null>(null)
    useEffect(() => {
        if (!productPayload) return

        const trackKey = `${productPayload.id}-${productPayload.slug}`

        if (trackedProductRef.current === trackKey) return
        trackedProductRef.current = trackKey

        trackViewProduct(productPayload, customerRef)
    }, [productPayload])

    const fetchRelatedProducts = useCallback( async ({ pageParam = 1, append = false }: ProductParams) => {
        if (isFetchingRef.current) 
            return;

        isFetchingRef.current = true;
        setLoading(true);

        try {
            const res = await getProductListRelated(data.slug, pageParam, PAGE_SIZE);

            const items = res?.data?.items ?? [];
            const totalItems = res?.data?.total ?? 0;
            setTotal(totalItems);
            setRelatedProducts((prev) => {
                if (!append) 
                    return items;
                const merged = [...prev, ...items];
                return merged.filter((item, index, self) => index === self.findIndex((p) => p.id === item.id));
            });
            setPage(pageParam);
            // setHasMore(pageParam * PAGE_SIZE < totalItems);
        } catch (error) {
            console.error(error);
        } finally {
            isFetchingRef.current = false;
            setLoading(false);
        }
        },[data.slug]
    );
    useEffect(() => {
        const category = data?.basicInfo?.category;
        setCrumb({
            name: category?.name || "Tất cả",
            pathname: "",
        })
    }, [setCrumb, data])

    useEffect(() => {
        if (hasFetched) 
            return;

        const node = sectionRef.current;
        if (!node) 
            return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasFetched(true);
                    observer.disconnect();
                }
            },
            {
                root: null,
                rootMargin: "200px",
                threshold: 0.1,
            }
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [hasFetched]);

    useEffect(() => {
        if (!hasFetched) 
            return;

        fetchRelatedProducts({
            pageParam: 1,
            append: false,
        });
    }, [hasFetched, fetchRelatedProducts]);

   
    const handleAddToCart = useCallback(async(id: number, quantity: number) => {
        const imgRef = (window as any).__productImgRef;
        const cartRef = (window as any).__cartRef;
        try {
            await dispatch(addOrUpdateCartAsync({ productId: id, quantity })).unwrap();

            showCustomToast({ message: "Thêm giỏ hàng thành công", type: 'success' });

            if (productPayload) {
                trackAddToCart(
                    {
                        ...productPayload,
                        quantity,
                    },
                    customerRef
                )
            }

            if (imgRef.current && cartRef.current) {
                animateFlyToCart(imgRef.current, cartRef.current);
            }
        } catch (error) {
            showCustomToast({
                message: error || "Thêm giỏ hàng thất bại",
                type: "error"
            });
        }
    }, [
        auth,
        dispatch,
        productPayload,
        customerRef
    ]);

    const handleBuyNow = useCallback(async (id: number, quantity: number) => {
        if (!isPhoneConfirmed) {
            dispatch(openVerifyPhone());
            return;
        }

        try {
            setIsBuyNow(true);
            setShowPageLoader(true);
            await new Promise((resolve) => setTimeout(resolve, 1000));
            await dispatch(cartByBuyNowAsync({ productId: id, quantity, data })).unwrap();
            router.push("/checkout?type=buy_now");
        } catch (error: any) {
            showCustomToast({
                message: error || "Mua ngay thất bại",
                type: "error",
            });
        } finally {
            setIsBuyNow(false);
            setShowPageLoader(false);
        }
    }, [auth, dispatch, router, data, isPhoneConfirmed]);

    // const handleSeeMore = useCallback(async () => {
    //     if (loading || !hasMore) 
    //         return;
    //     const nextPage = page + 1;
    //     await fetchProducts({
    //         pageParam: nextPage,
    //         append: true,
    //     });
    // }, [loading, hasMore, page, fetchProducts, categorySlug]);

    const defaultDocument = useMemo(() => {
        return data.nutritionInfo?.documents?.find((item) => item.isDefault) || data.nutritionInfo?.documents?.[0] || null;
    }, [data.nutritionInfo]);

    return (
        <>
            <main className='bg-[#FFF8F5] w-full py-3'>
                <div className='container-page py-3 flex flex-col gap-5'>
                    <Breadcrumb />
                    <section id='product-detail' className="w-full bg-white rounded-[8px] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:p-8  flex flex-col md:flex-row md:justify-between md:gap-10 gap-4">
                        <div className='w-full md:flex-1 md:max-w-[350px] ipadProLarge:max-w-[588px] md:p-0 p-4 pb-0'>
                            <ProductGallery 
                                images={data.basicInfo.images} 
                                outOfStock={data.salesInfo.stockQuantity <= 0}
                            />
                        </div>
                        <div className='w-full md:flex-1 md:p-0 p-4 pt-0'>
                            <ProductInfo 
                                productDetail={data}
                                isLoading={isAddToCart}
                                isBuyNow={isBuyNow}
                                onAddToCart={handleAddToCart}
                                onBuyNow={handleBuyNow}
                                urlDeclaration={defaultDocument?.url}
                            />
                        </div>
                    </section>  
                    {( !hasFetched || loading || relatedProducts.length > 0) && (
                        <section className='mt-5' ref={sectionRef} id="product-eggs">
                            {isCollaborator ? (
                                <ProductAffiliateCard
                                    title="Sản phẩm liên quan"
                                    isLoading={loading}
                                    data={relatedProducts}
                                    codeCollaborator={codeCollaborator}
                                />
                            ) : (
                                <ProductCard 
                                    title='Sản phẩm liên quan'
                                    data={relatedProducts}
                                    totalProduct={total}
                                    isLoading={loading}
                                    // showSeeMore
                                    // hasMore={hasMore}
                                    // onSeeMore={handleSeeMore}
                                    // showTag
                                />
                            )}

                        </section>
                    )}
                </div>
            </main>
            <SpinLoader visible={showPageLoader} text="Pinky Egg" />
        </>
    )
}

export default ProductDetail
