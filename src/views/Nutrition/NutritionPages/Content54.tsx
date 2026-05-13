'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'

import { getRandomBlogs } from '@/lib/helper'
import NewsContainer from '@/components/news/NewsContainer'

import { BlogItem, blogMockDataNutrition } from '../data'

const Content54 = () => {
  const [suggestedBlogs, setSuggestedBlogs] = useState<BlogItem[]>([])
  useEffect(() => {
    const randomData = getRandomBlogs(blogMockDataNutrition, 54)
    setSuggestedBlogs(randomData)
  }, [])
  return (
    <NewsContainer
      bannerImage={appImages.nutri1Container54.src}
      bannerTitle=""
      bannerTime=""
      bannerRole=""
      data={suggestedBlogs}
    >
      <div className="flex flex-col">
        <div className="flex flex-col gap-2 border-b border-[#EB5E25] px-3 py-4 md:gap-4 md:p-8">
          <h1 className="text-xl font-[700] leading-7 md:text-[32px] md:font-extrabold md:leading-10">
            Bí Quyết Chọn Trứng Gà Tươi Ngon Khi Đi Chợ - 4 Mẹo Chuẩn Xác Ai
            Cũng Làm Được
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
                Tháng 12 30, 2025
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
          {/* Intro */}
          <div className="flex flex-col gap-2 md:gap-4">
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà là một trong những thực phẩm quen thuộc nhất trong gian
              bếp Việt. Từ bữa sáng nhanh gọn đến những món ăn cầu kỳ, trứng đều
              có mặt và mang lại giá trị dinh dưỡng cao. Tuy nhiên, không phải
              ai cũng biết cách chọn trứng tươi, cách bảo quản đúng để giữ được
              độ ngon và an toàn, thậm chí nhiều người vẫn nhầm lẫn giữa trứng
              thật và trứng bị tẩy trắng. Bài viết này sẽ giúp bạn hiểu trứng
              &quot;từ trong ra ngoài&quot;, kèm theo những mẹo chọn trứng mà
              bất kỳ bà nội trợ nào cũng nên biết khi ra chợ.
            </p>
          </div>

          <div className="flex flex-col gap-2 md:gap-4">
            {/* Phần 1 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              1. Cấu tạo và giá trị dinh dưỡng của trứng gà
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cấu tạo của trứng có hình bầu dục, với một đầu lớn và một đầu nhỏ.
              Đây là thực phẩm giàu dinh dưỡng, dễ chế biến và phù hợp với mọi
              độ tuổi.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Một quả trứng gồm 4 phần:
            </h3>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Vỏ trứng: ~11,9%</li>
              <li>Màng vỏ: ~0,4%</li>
              <li>Lòng trắng: ~55,8%</li>
              <li>Lòng đỏ: ~31,9%</li>
            </ul>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Dinh dưỡng có trong trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng gà chứa nhiều dưỡng chất thiết yếu như vitamin{' '}
              <span className="font-bold">A, D, E, B1, B6, B12</span> và các
              khoáng chất canxi, kẽm, sắt, magie. Đặc biệt, protein trong trứng
              rất dễ hấp thu, giúp phục hồi mô, duy trì da khỏe mạnh và hỗ trợ
              miễn dịch. Vitamin D trong trứng cũng góp phần tăng hấp thu canxi,
              tốt cho người lớn tuổi, người có nguy cơ loãng xương. Ở các thương
              hiệu trứng được kiểm soát tốt như{' '}
              <span className="font-bold">Pinky Eggs của Mebi Farm</span>, trứng
              thường có lòng trắng dày và lòng đỏ tròn — đây là dấu hiệu của hàm
              lượng protein và dinh dưỡng cao ở trứng tươi.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Lợi ích đối với sức khỏe
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Nhờ hàm lượng dinh dưỡng dồi dào, trứng gà mang đến nhiều tác
              dụng:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Giúp da săn chắc, chống lão hóa</li>
              <li>Ngừa mụn, thu nhỏ lỗ chân lông</li>
              <li>Làm mượt tóc, giảm gãy rụng</li>
              <li>Hỗ trợ phòng ngừa xơ vữa động mạch</li>
              <li>Tốt cho trí nhớ ở người lớn tuổi</li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Trứng là thực phẩm rẻ – tiện – bổ, nhưng để nhận trọn lợi ích, bạn
              cần chọn đúng trứng tươi. Với quy trình sản xuất khép kín và soi
              tuyển tự động theo tiêu chuẩn Nhật Bản,{' '}
              <span className="font-bold">Pinky Eggs</span> đảm bảo giữ được độ
              tươi tối ưu giúp giá trị dinh dưỡng trong trứng luôn được bảo toàn
              tốt nhất.
            </p>

            {/* Phần 2 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              2. Cách chọn trứng gà tươi và sạch
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Để tránh mua phải trứng cũ, trứng hỏng hoặc đã bị xử lý, bạn có
              thể áp dụng 4 mẹo đơn giản sau:
            </p>

            {/* Mẹo 1 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 1: Quan sát vỏ trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Bạn có thể nhìn màu vỏ để nhận biết trứng tươi. Trứng mới thường
              có vỏ đều màu và không có vết nứt hay đốm đen. Nếu trứng trông
              nhợt nhạt và có nhiều đốm, đó là trứng để lâu.{' '}
              <span className="italic">
                Lưu ý: Riêng trứng gà ta thường có vỏ nhạt nên không áp dụng
                cách này hoàn toàn được.
              </span>
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri1Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 1"
                width={576}
                height={324}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 2 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 2: Sờ vào bề mặt trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cầm quả trứng và cảm nhận bằng tay: trứng tươi sẽ hơi nhám, sần
              nhẹ vì lớp lỗ khí li ti còn mở. Nếu vỏ trứng láng mịn, đó là dấu
              hiệu trứng đã để lâu ngày. Đây là cách kiểm tra nhanh và chính
              xác.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri2Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 2"
                width={385}
                height={400}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 3 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 3: Soi trứng dưới ánh sáng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Hãy đưa trứng lên soi dưới bóng đèn hoặc ánh nắng. Trứng mới có
              buồng khí nhỏ, lòng đỏ tròn và nằm ngay giữa, lòng trắng trong
              suốt. Trứng cũ thì buồng khí lớn, lòng đỏ dễ di chuyển và có thể
              xuất hiện vân đỏ.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri3Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 3"
                width={385}
                height={400}
                className="rounded-lg"
              />
            </div>

            {/* Mẹo 4 */}
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Mẹo 4: Lắc nhẹ quả trứng
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Lắc trứng gần tai để nghe. Nếu bên trong tạo tiếng động, trứng đã
              cũ. Nếu tiếng động lớn, trứng có thể đã hư. Ngược lại, nếu không
              nghe gì và cảm giác trứng chắc tay thì đó là trứng tươi.
            </p>
            <div className="flex w-full justify-center">
              <Image
                src={appImages.nutri4Container54}
                alt="Bí Quyết Chọn Trứng Gà Tươi Ngon - Hình 4"
                width={385}
                height={400}
                className="rounded-lg"
              />
            </div>

            {/* Phần 3 */}
            <h2 className="text-lg font-bold leading-7 md:text-2xl md:leading-8">
              3. Phân biệt trứng thật – trứng giả – trứng bị tẩy trắng
            </h2>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Khi mua trứng, đôi khi bạn có thể gặp trứng giả hoặc trứng bị tẩy
              trắng để bán với giá cao hơn. Dưới đây là những dấu hiệu giúp bạn
              nhận biết nhanh và tránh mua nhầm.
            </p>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng giả – cách nhận biết
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Cách đơn giản nhất để phân biệt trứng thật và trứng giả là đập
              trứng ra và kiểm tra mùi:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>Trứng thật: Có mùi tanh tự nhiên, không gắt, không lạ.</li>
              <li>
                Trứng giả hoặc trứng quá cũ: Tỏa ra mùi bất thường như mùi chua,
                mùi hóa chất, mùi hôi khó chịu. Nếu gặp mùi lạ, tuyệt đối không
                sử dụng vì có thể gây ảnh hưởng đến sức khỏe.
              </li>
            </ul>
            <h3 className="text-base font-bold leading-6 md:text-xl md:leading-7">
              Trứng bị tẩy trắng – dấu hiệu nhận biết
            </h3>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Một số người bán tẩy trắng vỏ trứng gà công nghiệp để trông giống
              trứng gà ta và bán với giá cao hơn. Việc tẩy trắng thường sử dụng{' '}
              <span className="font-bold">axít acetic</span> (có trong chanh,
              giấm) để làm nhạt màu vỏ trứng. Bạn có thể nhận diện trứng bị tẩy
              trắng qua các đặc điểm sau:
            </p>
            <ul className="ml-2 list-inside list-disc text-sm leading-5 md:text-base md:leading-6">
              <li>
                Vỏ trứng có màu trắng hơi phớt hồng, không phải màu nâu sẫm tự
                nhiên.
              </li>
              <li>
                Bề mặt vỏ xù xì, nhìn như có lớp bụi trắng bám, không bóng mịn
                như trứng gà tươi.
              </li>
              <li>
                Kích thước trứng thường lớn hơn, khoảng 55–60g. Trong khi đó,
                trứng gà vườn thường chỉ khoảng 45g và nhỏ hơn đáng kể.
              </li>
            </ul>
            <p className="text-sm leading-5 md:text-base md:leading-6">
              Đồng hành cùng với trứng{' '}
              <span className="font-bold">Pinky Eggs của Mebi Farm</span> giúp
              bạn luôn yên tâm về độ tươi và chất lượng chuẩn sạch, giữ trọn
              dinh dưỡng trong từng quả trứng.
            </p>
          </div>
        </div>
      </div>
    </NewsContainer>
  )
}

export default Content54
