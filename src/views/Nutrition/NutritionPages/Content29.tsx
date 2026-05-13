'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content29 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])

  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 29)
    setSuggestedBlogs(randomData)
  }, [])

  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container29.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            So sánh protein từ trứng gà và các loại thịt: Đâu là lựa chọn tốt
            nhất?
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
                Tháng 1 23, 2026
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
          <div className="flex w-full justify-center">
            <Image
              src={appImages.nutri2Container29}
              alt="So sánh protein từ trứng gà và các loại thịt: Đâu là lựa chọn tốt nhất? - Hình 1"
              width={400}
              height={400}
              className="rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Protein là dưỡng chất thiết yếu, đóng vai trò quan trọng trong
              việc xây dựng cơ bắp, duy trì hệ miễn dịch, sản xuất hormone và
              các chất dẫn truyền thần kinh. Trong chế độ ăn hằng ngày,{' '}
              <span className="font-bold">trứng gà và các loại thịt</span> là
              hai nguồn protein động vật phổ biến nhất. Tuy nhiên, nhiều người
              vẫn băn khoăn:{' '}
              <span className="font-bold">
                giữa trứng gà và thịt, đâu là nguồn protein tốt hơn?
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bài viết dưới đây sẽ giúp bạn{' '}
              <span className="font-bold">so sánh một cách toàn diện</span> dựa
              trên hàm lượng protein, chất lượng amino acid, khả năng hấp thu và
              giá trị dinh dưỡng tổng thể.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Thịt gà và trứng: Loại nào có nhiều protein tốt hơn?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Xét về <span className="font-bold">hàm lượng protein thuần</span>,
              thịt gà có lợi thế rõ rệt hơn trứng.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Thịt gà</span> (đặc biệt là ức gà):
                cung cấp khoảng{' '}
                <span className="font-bold">23–31 g protein/100 g</span>.
              </li>
              <li>
                <span className="font-bold">Trứng gà nấu chín</span>: cung cấp
                khoảng{' '}
                <span className="font-bold">12,5–12,6 g protein/100 g</span>.
              </li>
            </ul>

            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container29}
                alt="So sánh protein từ trứng gà và các loại thịt: Đâu là lựa chọn tốt nhất? - Hình 2"
                width={576}
                height={204}
                className="rounded-lg"
              />
            </div>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều này cho thấy{' '}
              <span className="font-bold">
                thịt gà là nguồn protein “cô đặc” hơn
              </span>
              , phù hợp với những người cần bổ sung lượng đạm cao trong khẩu
              phần ăn, chẳng hạn như người tập luyện thể thao hoặc đang tăng cơ.
              Tuy nhiên, hàm lượng protein không phải là yếu tố duy nhất quyết
              định chất lượng của một nguồn đạm.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Khả năng hấp thu: Điểm mạnh nổi bật của trứng gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một trong những tiêu chí quan trọng khi đánh giá chất lượng
              protein là tỷ lệ tiêu hóa và hấp thu sinh học.
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Protein từ <span className="font-bold">trứng</span> có{' '}
                <span className="font-bold">khả năng tiêu hóa</span> lên tới
                khoảng <span className="font-bold">97%</span>
              </li>
              <li>
                Protein từ{' '}
                <span className="font-bold">thịt gà đạt khoảng 94%</span>
              </li>
              <li>
                Protein thực vật thường chỉ đạt{' '}
                <span className="font-bold">45–80%</span>, tùy loại
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Điều này có nghĩa là cơ thể có thể hấp thu và sử dụng acid amin từ
              trứng hiệu quả hơn một chút so với thịt gà. Nhờ vậy
              <span className="font-bold">
                , trứng thường được xem là “protein chuẩn sinh học” trong dinh
                dưỡng học.
              </span>
            </p>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Sau đây là sự so sánh về giá trị dinh dưỡng giữa một miếng ức gà
              nặng 105 g và hai quả trứng nặng 50 g.
            </p>
            <div className="overflow-hidden overflow-x-auto rounded-lg border border-gray-300">
              <table className="w-full border-collapse text-sm md:text-base ">
                <thead>
                  <tr className="bg-[#EB5E25] text-white">
                    <th className="w-1/3  p-2 text-center md:p-3"></th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      Ức gà không da, nướng hoặc luộc
                    </th>
                    <th className=" p-2 text-center font-bold md:p-3">
                      Hai quả trứng nấu chín
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Lượng calo', ga: '185', trung: '143' },
                    { label: 'Chất béo', ga: '5,72 gam (g)', trung: '9,52g' },
                    {
                      label: 'Cholesterol',
                      ga: '101 miligam (mg)',
                      trung: '372mg',
                      link: 'https://en.wikipedia.org/wiki/Cholesterol',
                    },
                    { label: 'Protein', ga: '31,1 g', trung: '12,56 g' },
                    {
                      label: 'Vitamin A',
                      ga: '9,45 microgam (mcg) hoặc 1% DV',
                      trung: '160 mcg hoặc 18% DV',
                    },
                    {
                      label: 'Niacin (B3)',
                      ga: '10,6 mg hoặc 66% DV',
                      trung: '0,06 mg hoặc 0% DV',
                    },
                    {
                      label: 'B12',
                      ga: '0,189 mg hoặc 8% DV',
                      trung: '0,71 mg hoặc 30% DV',
                    },
                    {
                      label: 'Sắt',
                      ga: '0,462 mg hoặc 3% DV',
                      trung: '1,75 mg hoặc 10% DV',
                    },
                    {
                      label: 'Kẽm',
                      ga: '0,945 mg hoặc 9% DV',
                      trung: '1,29 mg hoặc 12% DV',
                    },
                    {
                      label: 'Selen',
                      ga: '31,5 mcg hoặc 57% DV',
                      trung: '30,8 mcg hoặc 56% DV',
                    },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-orange-50'}
                    >
                      <td className="border-x-0 border-gray-300 p-2 font-medium md:p-3">
                        {row.link ? (
                          <a
                            href={row.link}
                            className="text-blue-600 underline"
                          >
                            {row.label}
                          </a>
                        ) : (
                          row.label
                        )}
                      </td>
                      <td className="border-x-2 border-gray-300 p-2 text-center md:p-3">
                        {row.ga}
                      </td>
                      <td className="border-x-0 border-gray-300 p-2 text-center md:p-3">
                        {row.trung}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Trứng, thịt và đạm thực vật: Nên chọn thế nào?
            </h2>
            <div className="overflow-hidden overflow-x-auto rounded-lg border border-gray-300">
              <table className="w-full border-collapse text-sm md:text-base">
                <thead>
                  <tr className="bg-[#EB5E25] text-white">
                    <th className="p-2 text-center font-bold md:p-3">
                      Thực phẩm
                    </th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      Hàm lượng protein (g/100g)
                    </th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      Chất lượng amino acid
                    </th>
                    <th className="border-x-2 border-gray-300 p-2 text-center font-bold md:p-3">
                      Tỷ lệ hấp thu sinh học
                    </th>
                    <th className="p-2 text-center font-bold md:p-3">
                      Ghi chú dinh dưỡng
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      label: 'Trứng gà',
                      hamLuong: '~12,5 g',
                      chatLuong: 'Rất đầy đủ (protein hoàn chỉnh)',
                      tyLe: '~94–100%',
                      ghiChu:
                        'Nguồn protein chuẩn sinh học, giàu vitamin B12, choline',
                    },
                    {
                      label: 'Cá hồi',
                      hamLuong: '~20–21 g',
                      chatLuong: 'Rất đầy đủ',
                      tyLe: '~75–80%',
                      ghiChu: 'Giàu omega-3, tốt cho tim mạch, kháng viêm',
                    },
                    {
                      label: 'Thịt bò',
                      hamLuong: '~21–22 g',
                      chatLuong: 'Rất đầy đủ',
                      tyLe: '~75–80%',
                      ghiChu:
                        'Giàu sắt, kẽm, vitamin B12, hỗ trợ phát triển cơ bắp',
                    },
                    {
                      label: 'Đậu nành (hạt khô)',
                      hamLuong: '~35–40 g',
                      chatLuong: 'Gần đầy đủ',
                      tyLe: '~65–70%',
                      ghiChu:
                        'Giàu isoflavone (phytoestrogen) và cholesterol thấp',
                    },
                    {
                      label: 'Hạnh nhân',
                      hamLuong: '~21–22 g',
                      chatLuong: 'Thiếu lysine',
                      tyLe: '~70%',
                      ghiChu: 'Giàu vitamin E, magie, tốt cho tim mạch',
                    },
                    {
                      label: 'Đậu hũ (tofu)',
                      hamLuong: '~10–12 g',
                      chatLuong: 'Gần đầy đủ',
                      tyLe: '~80–85%',
                      ghiChu: 'Dễ tiêu hóa, phù hợp người ăn chay',
                    },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-orange-50'}
                    >
                      <td className="p-2 font-bold md:p-3">{row.label}</td>
                      <td className="border-x-2 border-gray-300 p-2 text-center md:p-3">
                        {row.hamLuong}
                      </td>
                      <td className="border-x-2 border-gray-300 p-2 md:p-3">
                        {row.chatLuong}
                      </td>
                      <td className="border-x-2 border-gray-300 p-2 text-center md:p-3">
                        {row.tyLe}
                      </td>
                      <td className="p-2 md:p-3">{row.ghiChu}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                <span className="font-bold">Trứng gà</span>: là lựa chọn tối ưu
                nếu ưu tiên chất lượng protein và khả năng hấp thu.
              </li>
              <li>
                <span className="font-bold">Thịt (gà, bò, cá)</span>: phù hợp
                khi cần lượng protein cao hơn cho tăng cơ và phục hồi.
              </li>
              <li>
                <span className="font-bold">Đạm thực vật</span>: thường thiếu
                một số acid amin thiết yếu, cần kết hợp nhiều nguồn (ví dụ: đậu
                + ngũ cốc).
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đáng chú ý, đậu nành được xem là nguồn protein tốt nhất trong nhóm
              đạm thực vật, nhờ profile amino acid tương đối đầy đủ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              Kết luận: Đâu là lựa chọn tốt nhất?
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Không có nguồn protein nào là{' '}
              <span className="font-bold">
                &ldquo;tốt nhất tuyệt đối&rdquo;
              </span>
              .
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Nếu xét về chất lượng và khả năng hấp thu,{' '}
                <span className="font-bold">
                  trứng gà là nguồn protein chuẩn mực
                </span>
                .
              </li>
              <li>
                Nếu xét về hàm lượng protein cao, thịt gà, thịt bò và cá có lợi
                thế hơn.
              </li>
              <li>
                Một chế độ ăn lành mạnh nên{' '}
                <span className="font-bold">
                  kết hợp đa dạng các nguồn protein
                </span>{' '}
                để tối ưu dinh dưỡng và phù hợp với mục tiêu sức khỏe cá nhân.
              </li>
            </ul>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              ???? Protein tốt nhất là protein phù hợp với nhu cầu của bạn, chứ
              không chỉ nằm ở con số gram protein.
            </p>
            <p className="text-sm font-bold leading-5 md:text-base md:leading-6">
              Khởi động ngày mới bằng 2 quả Pinky Egg của Mebifarm luộc để nạp
              protein chuẩn, hỗ trợ năng lượng và sức khỏe dài lâu — hãy bắt đầu
              thói quen tốt này ngay hôm nay!
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content29
