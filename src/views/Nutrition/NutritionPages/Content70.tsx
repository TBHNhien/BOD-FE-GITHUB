'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content70 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 70)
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
            Làm đẹp với trứng gà – Bí quyết từ thiên nhiên cho làn da và mái tóc
            khỏe đẹp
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
                Tháng 5 09, 2026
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
              Trong số những nguyên liệu tự nhiên dễ tìm,{' '}
              <strong>trứng gà</strong> được xem là “thần dược” trong chăm sóc
              sắc đẹp. Không chỉ là thực phẩm bổ dưỡng, trứng gà còn chứa nhiều
              dưỡng chất quý giá cho da và tóc như protein, vitamin A, B, D và
              các enzyme có lợi. Từ lâu, chị em phụ nữ đã tận dụng trứng gà để{' '}
              <strong>
                làm mặt nạ dưỡng da, chăm sóc tóc, trị mụn, chống lão hóa…
              </strong>{' '}
              một cách hiệu quả mà không cần đến mỹ phẩm đắt tiền.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy cùng khám phá các{' '}
              <strong>bí quyết làm đẹp từ trứng gà</strong> cực đơn giản nhưng
              vô cùng hiệu quả ngay tại nhà.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Mặt nạ lòng trắng trứng gà – Se khít lỗ chân lông, giảm dầu
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Công dụng</strong>:<br />
              Lòng trắng trứng chứa enzyme lysozyme có khả năng tiêu diệt vi
              khuẩn gây mụn, kiểm soát nhờn và làm sạch sâu lỗ chân lông. Khi
              khô lại trên da, lớp màng từ lòng trắng còn giúp{' '}
              <strong>nâng cơ, làm da căng mịn tự nhiên</strong>.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Cách làm:</strong>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Tách lấy lòng trắng 1 quả trứng gà.</li>
              <li>
                Dùng cọ hoặc tay sạch thoa đều lên mặt (tránh vùng mắt, môi).
              </li>
              <li>
                Đợi 15–20 phút đến khi mặt nạ khô lại thì rửa bằng nước ấm.
              </li>
              <li>Áp dụng 2–3 lần/tuần.</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              * Có thể thêm vài giọt chanh để tăng hiệu quả làm sáng da (lưu ý
              da nhạy cảm nên thử trước).
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Mặt nạ trứng gà + mật ong + chanh – Dưỡng trắng và trị mụn
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Công dụng</strong>:<br />
              Công thức này kết hợp ba nguyên liệu tự nhiên có tính kháng khuẩn,
              làm sáng da và dưỡng ẩm. <strong>Trứng gà</strong> giúp tái tạo
              da, <strong>mật ong</strong> nuôi dưỡng và làm dịu da, còn{' '}
              <strong>chanh</strong> làm sạch và hỗ trợ giảm thâm mụn.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Cách làm:</strong>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Trộn 1 lòng trắng trứng gà với 1 thìa mật ong và vài giọt nước
                cốt chanh.
              </li>
              <li>Khuấy đều, đắp lên mặt trong 15–20 phút.</li>
              <li>
                Rửa sạch bằng nước mát, lau khô, dùng toner dưỡng da sau đó.
              </li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              * Áp dụng 1–2 lần/tuần để da sáng và đều màu hơn.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Mặt nạ lòng đỏ trứng – Dưỡng ẩm da khô, da lão hóa
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Công dụng</strong>:<br />
              Lòng đỏ trứng chứa nhiều vitamin A và chất béo có lợi giúp{' '}
              <strong>dưỡng ẩm sâu, phục hồi làn da khô, bong tróc</strong> và
              chống lão hóa hiệu quả.
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Cách làm:</strong>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đánh đều lòng đỏ 1 quả trứng.</li>
              <li>Có thể thêm 1 thìa dầu ô liu hoặc sữa chua không đường.</li>
              <li>Đắp hỗn hợp lên mặt 15–20 phút, sau đó rửa sạch.</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              * Phù hợp với da khô, da hỗn hợp thiên khô hoặc khi thời tiết hanh
              khô.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              4. Ủ tóc bằng trứng gà – Tóc suôn mượt và chắc khỏe
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Công dụng</strong>:<br />
              Trứng gà giàu protein và biotin, giúp phục hồi tóc hư tổn, chẻ
              ngọn và gãy rụng. Sử dụng trứng gà để ủ tóc đều đặn sẽ giúp{' '}
              <strong>tóc mềm mượt, chắc khỏe và bóng tự nhiên.</strong>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              <strong>Cách làm:</strong>
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Đánh đều 1–2 quả trứng gà tùy độ dài tóc.</li>
              <li>Thêm 1 thìa dầu dừa hoặc dầu ô liu.</li>
              <li>
                Thoa đều hỗn hợp lên tóc, ủ bằng khăn/túi nilon trong 30 phút.
              </li>
              <li>Gội lại với nước mát và dầu gội dịu nhẹ.</li>
            </ul>
            <p className="text-xs italic text-gray-600 md:text-sm">
              * Không dùng nước nóng vì trứng có thể chín, gây mùi khó chịu.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              5. Một số lưu ý khi làm đẹp bằng trứng gà
            </h2>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <strong>Chọn trứng gà sạch</strong>, có nguồn gốc rõ ràng để đảm
                bảo an toàn cho da.
              </li>
              <li>
                Chỉ nên áp dụng mặt nạ <strong>2–3 lần/tuần</strong>, tránh lạm
                dụng gây bí da.
              </li>
              <li>
                Sau khi đắp mặt nạ, nên dùng kem chống nắng khi ra ngoài vì da
                sẽ nhạy cảm hơn.
              </li>
              <li>
                Nên thử trên vùng da nhỏ trước nếu bạn có làn da nhạy cảm hoặc
                dị ứng với trứng.
              </li>
            </ul>
          </div>

          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri1Container62}
              alt="TLàm đẹp với trứng gà – Bí quyết từ thiên nhiên cho làn da và mái tóc khỏe đẹp - Hình 1"
              width={576}
              height={324}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Làm đẹp từ thiên nhiên luôn là xu hướng được nhiều chị em ưa
              chuộng và trứng gà chính là một trong những “nguyên liệu vàng” dễ
              tìm, dễ dùng mà hiệu quả lại không hề thua kém mỹ phẩm đắt tiền.
              Chỉ cần kiên trì áp dụng, bạn sẽ cảm nhận được{' '}
              <strong>
                làn da mịn màng, mái tóc óng ả và sự tự tin rạng rỡ từ chính
                những điều đơn giản nhất
              </strong>
              .
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content70
