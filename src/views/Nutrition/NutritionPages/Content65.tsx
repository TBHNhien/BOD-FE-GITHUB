'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content65 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 65)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container65.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Canxi & Vitamin D từ trứng – Lợi ích giúp xương chắc khỏe mỗi ngày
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
                Tháng 10 16, 2025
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
              Khi nhắc đến trứng gà, nhiều người nghĩ ngay đến protein. Tuy
              nhiên, ít ai biết rằng trứng – đặc biệt là trứng gà sạch – còn là
              nguồn cung cấp vitamin D tự nhiên hiếm hoi trong thực phẩm, đóng
              vai trò quan trọng trong việc hấp thụ canxi và duy trì hệ xương
              chắc khỏe.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vậy trứng hỗ trợ xương khớp như thế nào? Ai nên ăn trứng đều đặn
              để bảo vệ sức khỏe xương?
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Trứng – “Nhỏ nhưng có võ” trong việc bổ sung Vitamin D
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Vitamin D là chìa khóa để cơ thể hấp thụ canxi hiệu quả. Nếu thiếu
              vitamin D, dù bạn bổ sung nhiều canxi cũng khó phát huy tác dụng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trong khi đó, lòng đỏ trứng gà sạch lại là một trong số ít thực
              phẩm tự nhiên chứa vitamin D:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>1 lòng đỏ trứng có thể chứa từ 18-41 IU vitamin D.</li>
              <li>Dễ hấp thu hơn so với nhiều loại thực phẩm bổ sung tổng hợp.</li>
              <li>
                Khi kết hợp với chế độ ăn đủ canxi, trứng giúp ngừa loãng xương,
                tăng mật độ xương và giảm nguy cơ gãy xương ở người lớn tuổi.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Gợi ý: Nên ăn cả quả trứng thay vì chỉ ăn lòng trắng, vì vitamin D
              chủ yếu tập trung ở lòng đỏ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Canxi & xương khớp – Vì sao trứng cần có mặt trong bữa ăn?
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng tuy không phải là nguồn canxi cao như sữa, nhưng lại đóng
              vai trò hỗ trợ hấp thụ canxi hiệu quả hơn nhờ hàm lượng vitamin D
              và phốt pho cân bằng.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Ngoài ra, trứng sạch còn chứa:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Protein hoàn chỉnh giúp xây dựng mô xương và tái tạo tế bào.
              </li>
              <li>
                Phốt pho và kẽm hỗ trợ chuyển hóa xương và hình thành men tiêu
                hóa.
              </li>
              <li>
                Magie và vitamin K2 trong trứng gà sạch tự nhiên giúp vận chuyển
                canxi đến đúng nơi trong cơ thể như xương và răng.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Ai cần bổ sung trứng sạch để hỗ trợ xương?
            </h2>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Trẻ em đang phát triển chiều cao
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Đây là giai đoạn xương phát triển mạnh, cần bổ sung cả canxi,
                vitamin D và protein.
              </li>
              <li>
                Trứng sạch giúp bé phát triển hệ xương khỏe mạnh và tăng chiều
                cao tự nhiên.
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Phụ nữ sau sinh & tiền mãn kinh
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Hormone thay đổi khiến mật độ xương suy giảm nhanh.</li>
              <li>
                Bổ sung trứng giúp tăng vitamin D, giảm nguy cơ loãng xương và
                đau mỏi xương khớp.
              </li>
            </ul>

            <h3 className="text-base font-bold leading-6 md:text-lg md:leading-7">
              Người cao tuổi
            </h3>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trứng là thực phẩm mềm, dễ tiêu hóa và dễ chế biến, phù hợp với
                hệ tiêu hóa yếu.
              </li>
              <li>
                Hỗ trợ phòng ngừa gãy xương, mất xương và thoái hóa khớp.
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Cách ăn trứng để tối ưu dưỡng chất cho xương
            </h2>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Luộc lòng đào hoặc hấp nhẹ để giữ nguyên vitamin D và các chất
                chống oxy hóa.
              </li>
              <li>
                Kết hợp cùng thực phẩm giàu canxi như sữa hạt, rau cải xanh, mè
                đen hoặc cá nhỏ ăn xương.
              </li>
              <li>
                Nên ăn vào buổi sáng hoặc trưa để cơ thể hấp thu vitamin D tốt
                hơn.
              </li>
            </ul>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lưu ý: Tránh chiên rán quá chín vì nhiệt độ cao có thể làm giảm
              vitamin D và các chất béo tốt trong trứng.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Chọn trứng gà sạch – Đảm bảo dưỡng chất nguyên vẹn
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không phải trứng nào cũng giống nhau. Để đảm bảo bổ sung vitamin D
              và khoáng chất an toàn, bạn nên chọn trứng gà sạch:
            </p>

            <ul className="pl-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Gà được nuôi theo mô hình tự nhiên, có tiếp xúc ánh nắng giúp
                tạo trứng giàu vitamin D hơn.
              </li>
              <li>
                Không kháng sinh, không hormone, an toàn cho người già và trẻ nhỏ.
              </li>
              <li>
                Được kiểm nghiệm dinh dưỡng và bảo quản đúng quy trình.
              </li>
            </ul>

            <div className="flex w-full justify-center overflow-hidden rounded-lg">
              <Image
                src={appImages.nutri1Container65}
                alt="Canxi & Vitamin D từ trứng – Lợi ích giúp xương chắc khỏe mỗi ngày - Hình 1"
                priority
                width={576}
                height={324}
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Mỗi quả trứng sạch tuy nhỏ bé nhưng lại là “siêu thực phẩm” âm
              thầm bảo vệ hệ xương, đặc biệt khi kết hợp cùng chế độ ăn uống
              khoa học.
            </p>

            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đừng đợi đến khi đau lưng, nhức gối hay loãng xương mới bắt đầu
              quan tâm đến sức khỏe xương khớp. Hãy bổ sung trứng sạch vào bữa
              ăn hằng ngày ngay từ hôm nay.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content65