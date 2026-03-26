'use client'

import React from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { Separator } from '@/components/ui/separator'
import NewsContainer from '@/components/news/NewsContainer'

const Content14 = () => {
  return (
    <NewsContainer
      bannerImage={appImages.bannerBlog14.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
    >
      <div className="flex flex-col gap-6 pb-4">
        <h1 className="text-[40px] font-black uppercase leading-[55px] text-[#0A0A0A]">
          Mebi Farm - Hành trình mang trứng sạch đến mọi nhà
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Image
              src={appImages.iconCalendarDays}
              alt="time"
              width={24}
              height={24}
            />
            <span className="text-sm leading-5 text-[#737373]">
              Tháng 8 27, 2025
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Image src={appImages.iconUser} alt="role" width={24} height={24} />
            <span className="text-sm leading-5 text-[#737373]">Admin</span>
          </div>
        </div>
      </div>

      <Separator className="mx-[-16px] h-[1px] w-[calc(100%+32px)]" />

      <div className="mt-4 flex flex-col gap-6 shadow-sm pb-4">
        <div className="w-full border-l-4  border-[#EB5E25] pl-6">
          <p className="text-[20px] font-bold leading-7 text-[#737373]">
            “Bởi vì không thể cái gì ngon nhất đều mang đi xuất khẩu, vậy thì
            người Việt mình ăn cái gì, người thu nhập thấp ăn cái gì.”
          </p>
        </div>

        <div className="flex gap-10 text-lg leading-7">
          <div className="flex flex-1 flex-col gap-7">
            <p>
              Trong Tọa đàm “Vì một tương lai xanh” do đài truyền hình HTV ghi
              hình và phát sóng trực tiếp, trả lời câu hỏi về vấn đề “Khủng
              hoảng truyền thông của ngành lương thực, thực phẩm bẩn”. Bà Lâm
              Thúy Ái – Tổng Giám đốc Mebi Farm có chia sẻ: “Mebi Farm được hình
              thành từ giấc mơ mang đến thực phẩm sạch, chất lượng cao cho người
              Việt.{' '}
            </p>
            <p>
              Khi xây dựng Mebi Farm thì tôi chọn ngành gà đẻ trứng vì trứng là
              1 thực phẩm hoàn chỉnh nhất dành cho mọi đối tượng. Một sản phẩm
              như vậy làm sao để sản xuất an toàn, áp dụng công nghệ cao, mang
              màu xanh của môi trường.{' '}
            </p>
          </div>
          <div className="flex-1">
            <p>
                Khao khát 1 điều duy nhất của chúng tôi là làm sao cung cấp thực
                phẩm sạch cho người Việt của mình. Bởi vì không thể cái gì ngon nhất
                đều mang đi xuất khẩu vậy thì người Việt mình ăn cái gì, người thu
                nhập thấp ăn cái gì.”
            </p>
          </div>
        </div>

        <div>
          <iframe
            width="100%"
            height="564px"
            src="https://www.youtube.com/embed/ypR3F5Mwj_Y?si=tiA8d05sl8AMG1xG"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>

        <div className="border-y-2 border-[#EB5E25] text-[#EB5E25] italic px-9 py-10 text-center text-2xl font-bold leading-9">
          <p>
            “Chọn ngành gà đẻ trứng vì trứng là 1 thực phẩm hoàn chỉnh nhất dành
            cho mọi đối tượng.
            <br />
            Một sản phẩm như vậy làm sao để sản xuất an toàn, áp dụng công nghệ
            cao, mang màu xanh của môi trường.“
          </p>
        </div>

        <p className="text-lg leading-7">
          Cùng HTV hành động xanh là “hành trình xanh” nhằm nâng cao ý thức sống
          xanh trong cộng đồng, sống thân thiện với môi trường, sống bền vững.
          Chương trình thúc đẩy và lan tỏa trách nhiệm giữ gìn và bảo vệ môi
          trường, đồng thời tuyên truyền xu hướng ứng dụng công nghệ xanh trong
          giải pháp về môi trường; các giải pháp của đất nước về phát triển kinh
          tế xanh, kinh tế số, kinh tế tuần hoàn; phấn đấu cho mục tiêu NetZero
          trước 2050 nhằm ứng phó với biến đổi khí hậu toàn cầu.
        </p>
      </div>
    </NewsContainer>
  )
}

export default Content14
