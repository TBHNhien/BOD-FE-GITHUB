"use client";
import { getProductList } from '@/actions/product';
import Breadcrumb from '@/components/layout/breadcrumb';
import { Loader } from '@/components/loading/loading';
import ProductGallery from '@/components/productGallery/ProductGallery';
import ProductCard from '@/components/products/ProductCard';
import { ProductDetailInterface, ProductInterface } from '@/interface/product';
import { openLogin } from '@/redux/store/slices/auth/authModal.reducer';
import { addOrUpdateCartAsync } from '@/redux/store/slices/cart/cart.action';
import { AppDispatch, RootState } from '@/redux/store/store';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ProductInfo from './Components/ProductInfo';
import { animateFlyToCart } from '@/lib/helper';
import { showCustomToast } from '@/components/toast/CustomToast';


interface Props{
    data: ProductDetailInterface;
}

const ProductDetail = (props: Props) => {
    const { data } = props; 
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    const auth = useSelector((state: RootState) => state.auth.user);
    const { loading: isAddToCart } = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch<AppDispatch>();
        
    useEffect(() => {
        setCrumb({
            name: `${data.basicInfo.name ?? ''}`,
            pathname: "#",
        })
    }, [setCrumb])
    const [products, setProducts] = useState<ProductInterface[] | undefined>([]);
    const [loading, setLoading] = useState(false);
    const [hasFetched, setHasFetched] = useState(false);
    const [categoryId, setCategoryId] = useState< number | null >(null);
    const [total, setTotal] = useState(undefined);
    const sectionRef = useRef<HTMLElement | null>(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            async ([entry]) => {
                if (entry.isIntersecting && !hasFetched) {
                setHasFetched(true);
                setLoading(true);

                try {
                    const res = await getProductList(1, 12);
                    setProducts(res.data.items);
                    setTotal(res.data.total)
                } catch (error) {
                    console.error(error);
                } finally {
                    setLoading(false);
                }

                observer.disconnect();
                }
            },
            {
                root: null,
                rootMargin: "200px", 
                threshold: 0.1,
            }
        );
        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }
        return () => observer.disconnect();
    }, [hasFetched]);

    useEffect(() => {
        if(!categoryId)
            return;

        const fetchProduct = async() => {
            setLoading(true)
            try {
                const res = await getProductList(1, 12, categoryId);
                setProducts(res.data.items);
            } catch (error) {
                console.log(error)
            } finally{
                setLoading(false)
            }
        }
        fetchProduct();
    }, [categoryId])

   
    const handleAddToCart = useCallback(async(id: number, quantity: number) => {
        const imgRef = (window as any).__productImgRef;
        const cartRef = (window as any).__cartRef;
        if(!auth){
            dispatch(openLogin());
            return;
        }
        try {
            await dispatch(addOrUpdateCartAsync({productId: id, quantity})).unwrap();
            showCustomToast({ message: "Thêm giỏ hàng thành công", type: 'success' })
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
        dispatch
    ]);


    if(!data)
        return <Loader />

    return (
        <>
            <main className='bg-[#FFF8F5] w-full py-3'>
                <div className='container-page py-3 flex flex-col gap-5'>
                    <Breadcrumb />
                    <section id='product-detail' className="w-full bg-white rounded-[8px] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] md:p-8  flex flex-col md:flex-row md:gap-10 gap-4">
                        <div className='w-full md:w-[50%] md:p-0 p-4 pb-0'>
                            <ProductGallery 
                                images={data.basicInfo.images} 
                            />
                        </div>
                        <div className='w-full md:w-[50%] md:p-0 p-4 pt-0'>
                            <ProductInfo 
                                productDetail={data}
                                isLoading={isAddToCart}
                                onAddToCart={handleAddToCart}
                            />
                        </div>
                    </section>  
                    <section className='mt-5' ref={sectionRef} id="product-eggs">
                        <ProductCard 
                            title='Egg Gallery'
                            showSeeMore
                            showTag
                            data={products}
                            onChangeCategory={setCategoryId}
                            totalProduct={total}
                        />
                    </section>
                </div>
            </main>
        </>
    )
}

export default ProductDetail