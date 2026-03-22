"use client";
import ProductAffiliateCard from '@/components/products/ProductAffiliateCard';
import WhyChoosePinky from '@/components/whyChoose/WhyChoosePinky';
import Banner from '../HomePage/components/Banner';
import { ProductsCampaign } from '@/constants/data';

const index = () => {
  return (
    <div className='bg-[#FFF8F5] w-full'>
      <div className='container-page flex flex-col gap-10 py-4 min-h-[100vh]'>
        <section id='banner'>
          <Banner />
        </section>

        <section id='product-eggs'>
          <ProductAffiliateCard 
            title='Discount'
            isDirectList
            data={ProductsCampaign}
          />
        </section>

        <section id='product'>
          <ProductAffiliateCard 
            title='Egg Gallery'
            showTag
            showSeeMore
            data={ProductsCampaign}
          />
        </section>
      </div>  
    </div>
  )
}

export default index