"use client";
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import NewsContainer from '@/components/news/NewsContainer'
import { BlogItem, blogMockData } from '../data'
import { getRandomBlogs } from '@/lib/helper'

const Content14 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([]);
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockData, 14);
    setSuggestedBlogs(randomData);
  }, []);
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog14.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-4 border-b border-[#EB5E25] p-3 md:gap-6 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Mebi Farm - Hành trình mang trứng sạch đến mọi nhà
          </h1>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                width={20}
                height={20}
                className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
              />
              <span className="text-xs md:text-sm text-[#737373]">Tháng 8 27, 2025</span>
            </div>
            <div className="flex items-center gap-1">
              <Image 
                src={appImages.iconUser} 
                alt="role"
                width={20}
                height={20}
                className="w-[14px] h-[14px] md:w-[20px] md:h-[20px]"
              />
              <span className="text-xs md:text-sm text-[#737373]">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 md:gap-8 md:p-8">
          <div className="w-full border-l-4  border-[#EB5E25] pl-6">
            <p className="font-bold text-lg leading-7 text-[#EB5E25]">
              “Bởi vì không thể cái gì ngon nhất đều mang đi xuất khẩu, vậy thì
              người Việt mình ăn cái gì, người thu nhập thấp ăn cái gì.”
            </p>
          </div>

          <div className='flex flex-col md:gap-4 gap-2'>
            <p>Trong Tọa đàm “Vì một tương lai xanh” do đài truyền hình HTV ghi hình và phát sóng trực tiếp, trả lời câu hỏi về vấn đề “Khủng hoảng truyền thông của ngành lương thực, thực phẩm bẩn”. Bà Lâm Thúy Ái - Tổng Giám đốc Mebi Farm có chia sẻ: “Mebi Farm được hình thành từ giấc mơ mang đến thực phẩm sạch, chất lượng cao cho người Việt. </p>
            <p>Khi xây dựng Mebi Farm thì tôi chọn ngành gà đẻ trứng vì trứng là 1 thực phẩm hoàn chỉnh nhất dành cho mọi đối tượng. Một sản phẩm như vậy làm sao để sản xuất an toàn, áp dụng công nghệ cao, mang màu xanh của môi trường. </p>
            <p>Khao khát 1 điều duy nhất của chúng tôi là làm sao cung cấp thực phẩm sạch cho người Việt của mình. Bởi vì không thể cái gì ngon nhất đều mang đi xuất khẩu vậy thì người Việt mình ăn cái gì, người thu nhập thấp ăn cái gì.”</p>
          </div>


          <div className="h-[200px] md:h-[500px] md:w-full overflow-hidden">
            <iframe 
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/ypR3F5Mwj_Y?si=tiA8d05sl8AMG1xG"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>

          <div className="border-y-2 border-[#EB5E25] p-[30px] text-center text-lg font-bold leading-7 text-[#EB5E25]  md:px-9 md:py-10 md:text-[30px] md:leading-9">
            <p>
              “Chọn ngành gà đẻ trứng vì trứng là 1 thực phẩm hoàn chỉnh nhất dành cho mọi đối tượng. Một sản phẩm như vậy làm sao để sản xuất an toàn, áp dụng công nghệ cao, mang màu xanh của môi trường. “
            </p>
          </div>

          <div className="flex flex-col md:gap-4 gap-2 md:text-base text-sm md:leading-7 leading-5">
            <p>Cùng HTV hành động xanh là “hành trình xanh” nhằm nâng cao ý thức sống xanh trong cộng đồng, sống thân thiện với môi trường, sống bền vững.</p>
            <p >
              Chương trình thúc đẩy và lan tỏa trách nhiệm giữ gìn và bảo vệ môi trường, đồng thời tuyên truyền xu hướng ứng dụng công nghệ xanh trong giải pháp về môi trường; các giải pháp của đất nước về phát triển kinh tế xanh, kinh tế số, kinh tế tuần hoàn; phấn đấu cho mục tiêu NetZero trước 2050 nhằm ứng phó với biến đổi khí hậu toàn cầu.
            </p>
          </div>


        </div>
      </div>
    </NewsContainer>
  )
}

export default Content14
