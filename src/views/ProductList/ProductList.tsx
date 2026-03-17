"use client";
import CategoryFilter from '@/components/categoryFilter/CategoryFilter';
import Breadcrumb from '@/components/layout/breadcrumb';
import ProductCard from '@/components/products/ProductCard';
import TagSelector from '@/components/tag/TagSelector';
import { ProductsCampaign, SORT_TAGS } from '@/constants/data';
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store';
import { useEffect } from 'react';

interface Props {
    slug: string
}

const ProductList = (props: Props) => {
    const { slug } = props;
    const setCrumb = useBreadcrumbStore((state) => state.setCrumb);
    useEffect(() => {
        setCrumb({
            name: `${slug}`,
            pathname: "",
        })
    }, [setCrumb])
    return (
        <div className='bg-[#FFF8F5] w-full py-3'>
            <div className='container-page py-3 flex flex-col gap-4 min-h-[100vh]'>
                <Breadcrumb />
                <div className='w-full gap-5 flex'>
                    <div className='w-[21.5%]'>
                        <CategoryFilter />
                    </div>
                    <div className='flex-1 flex flex-col gap-3'>
                        <p className='text-sm text-[#0A0A0A] font-normal'>Có 16 kết quả cho "<strong>Trứng</strong>"</p>
                        <div className="w-full flex items-center justify-between h-[32px]">
                            <p className="text-sm font-nunito text-[#737373]">Sắp xếp theo</p>
                            <div className="flex items-center gap-2 justify-end">
                                <TagSelector tags={SORT_TAGS}/>
                            </div>
                        </div>
                        <ProductCard 
                            data={ProductsCampaign}
                            cardClassName='w-[224px] h-[328px]'
                            discountClassName = "w-[40px] lg:w-[50px] h-[60px] lg:h-[76px] -top-[2px]"
                            showSeeMore
                            showTotal={false}
                            imageHeight={224}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductList