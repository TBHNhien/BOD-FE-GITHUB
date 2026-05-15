'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content67 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 67)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container62.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Ăn Trứng Có Thể Hỗ Trợ Điều Trị Và Phòng Ngừa Những Bệnh Gì?
          </h1>
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconCalendarDays}
                alt="time"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">
                Tháng 10 15, 2025
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={appImages.iconUser}
                alt="role"
                width={20}
                height={20}
                className="h-[14px] w-[14px] md:h-[20px] md:w-[20px]"
              />
              <span className="text-xs text-[#737373] md:text-sm">Admin</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4 text-justify md:gap-8 md:p-8">
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là một trong những thực phẩm giàu dinh dưỡng nhất, được ví
              như “siêu thực phẩm” tự nhiên với nguồn protein dồi dào, nhiều
              loại vitamin, khoáng chất và chất chống oxy hóa. Không chỉ tốt cho
              sức khỏe tổng thể,{' '}
              <strong>
                ăn trứng đúng cách còn có thể hỗ trợ phòng ngừa và cải thiện một
                số bệnh lý phổ biến
              </strong>
              .
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              <strong>Tốt cho tim mạch</strong>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng từng bị hiểu lầm là không tốt cho tim do chứa cholesterol.
              Tuy nhiên, nghiên cứu hiện đại cho thấy cholesterol trong trứng{' '}
              <strong>không làm tăng nguy cơ bệnh tim ở người khỏe mạnh</strong>
              . Ngoài ra, trứng còn chứa{' '}
              <strong>
                chất béo lành mạnh, choline và các chất chống oxy hóa
              </strong>{' '}
              như lutein và zeaxanthin, giúp bảo vệ mạch máu, giảm viêm và{' '}
              <strong>giảm nguy cơ mắc bệnh tim mạch</strong> nếu ăn với lượng
              hợp lý.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              <strong>Hỗ trợ điều trị bệnh về mắt</strong>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng – đặc biệt là lòng đỏ – rất giàu{' '}
              <strong>lutein và zeaxanthin</strong>, hai chất chống oxy hóa quan
              trọng giúp{' '}
              <strong>
                bảo vệ võng mạc khỏi tác hại của tia cực tím và ánh sáng xanh
              </strong>
              . Ăn trứng thường xuyên có thể{' '}
              <strong>giảm nguy cơ thoái hóa điểm vàng</strong> và{' '}
              <strong>đục thủy tinh thể</strong>, hai nguyên nhân hàng đầu gây
              suy giảm thị lực ở người lớn tuổi.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              <strong>Cải thiện chức năng não và thần kinh</strong>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là một trong những nguồn cung cấp{' '}
              <strong>choline tự nhiên tốt nhất</strong> – một vi chất cần thiết
              cho hoạt động của não bộ, cải thiện trí nhớ và khả năng tập trung.
              Thiếu choline có thể làm tăng nguy cơ mắc bệnh Alzheimer và các
              rối loạn thần kinh. Với trẻ em và phụ nữ mang thai, choline còn
              đóng vai trò quan trọng trong sự phát triển não bộ của thai nhi và
              trẻ nhỏ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              <strong>
                Giúp kiểm soát đường huyết và hỗ trợ bệnh tiểu đường
              </strong>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng chứa ít carbohydrate nhưng lại giàu protein và chất béo lành
              mạnh, giúp <strong>ổn định lượng đường trong máu</strong>. Một số
              nghiên cứu cho thấy ăn trứng có thể giúp cải thiện độ nhạy insulin
              và <strong>giảm nguy cơ mắc tiểu đường tuýp 2</strong>, đặc biệt
              khi kết hợp với lối sống lành mạnh.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              <strong>Hỗ trợ giảm cân và kiểm soát mỡ máu</strong>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng tạo cảm giác no lâu, nhờ đó giúp{' '}
              <strong>
                hạn chế ăn vặt và giảm lượng calo tiêu thụ trong ngày
              </strong>
              . Điều này rất hữu ích cho người cần kiểm soát cân nặng hoặc giảm
              mỡ máu – những yếu tố nguy cơ của nhiều bệnh mãn tính như tăng
              huyết áp, mỡ máu cao, gan nhiễm mỡ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              <strong>Tốt cho gan và ngăn ngừa gan nhiễm mỡ</strong>
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Choline trong trứng cũng đóng vai trò quan trọng trong quá trình
              chuyển hóa chất béo tại gan. Thiếu choline có thể dẫn đến{' '}
              <strong>tích tụ mỡ trong gan</strong>, làm tăng nguy cơ{' '}
              <strong>gan nhiễm mỡ không do rượu</strong>. Ăn trứng điều độ giúp
              hỗ trợ chức năng gan và ngăn ngừa tình trạng này.
            </p>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container62}
              alt="Ăn Trứng Có Thể Hỗ Trợ Điều Trị Và Phòng Ngừa Những Bệnh Gì? - Hình 1"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Kết luận:</strong>
              <br />
              Trứng không chỉ là thực phẩm bổ dưỡng mà còn có tác dụng hỗ trợ
              điều trị và phòng ngừa nhiều bệnh lý nếu được tiêu thụ đúng cách.
              Tuy nhiên, việc ăn trứng nên được điều chỉnh phù hợp với tình
              trạng sức khỏe, độ tuổi và mức độ vận động của từng người. Đối với
              người có bệnh lý nền như mỡ máu cao, tiểu đường hay tim mạch, nên
              tham khảo ý kiến bác sĩ hoặc chuyên gia dinh dưỡng trước khi bổ
              sung trứng thường xuyên vào thực đơn ngày.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content67
