"use client";
import { getProductList } from '@/actions/product';
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductGallery from '@/components/productGallery/ProductGallery';
import ProductCard from '@/components/products/ProductCard';
import { appImages } from '@/constants/appInfo';
import { ProductDetailInterface, ProductInterface } from '@/interface/product';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { useEffect, useRef, useState } from 'react';
import ProductInfo from './Components/ProductInfo';
import { Loader } from '@/components/loading/loading';

interface Props{
    data: ProductDetailInterface;
}

const ProductDetail = (props: Props) => {
    const { data } = props; 
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: `${data.basicInfo.name}`,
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

    console.log(data)

    if(!data)
        return <Loader />

    return (
        <main className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-5'>
                <Breadcrumb />
                <section id='product-detail' className="w-full bg-white rounded-[8px] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] p-8 flex gap-10">
                    <div className='w-[50%]'>
                        <ProductGallery 
                            images={data.basicInfo.images} 
                        />
                    </div>
                    <div className='w-[50%]'>
                        <ProductInfo 
                            productDetail={data}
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
    )
}

export default ProductDetail