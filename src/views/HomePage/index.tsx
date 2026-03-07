"use client";
import ProductCard from '@/components/products/ProductCard';
import WhyChoosePinky from '@/components/whyChoose/WhyChoosePinky';
import Banner from './components/Banner';

const index = () => {
  
  return (
    <div className='bg-[#FFF8F5] w-full'>
      <div className='container-page flex flex-col gap-10 py-4 min-h-[100vh]'>
        <section id='banner'>
          <Banner />
        </section>

        <section id='product-eggs'>
          <ProductCard 
            title='Discount'
            isDirectList
          />
        </section>

        <section id='product'>
          <ProductCard 
            title='Egg Gallery'
            showTag
            showSeeMore
          />
        </section>

        <section id='why-choose-pinky-egg'>
          <WhyChoosePinky />
        </section>
      </div>  
    </div>
  )
}

export default index