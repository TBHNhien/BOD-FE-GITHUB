import React from 'react'
import { appImages } from '@/constants/appInfo'

import Empty from '@/components/empty/Empty'

const FrequentlyAskedQuestions = () => {
  return (
    <>
      <div className="flex h-full flex-1 flex-col items-center rounded-md bg-white">
        <div className="flex w-full p-4">
          <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            Câu hỏi thường gặp
          </h2>
        </div>
        <hr className="h-[1px] w-full bg-[#E5E5E5]" />
        <div className="flex h-full w-full items-center justify-center gap-4 p-4">
            <Empty
              image={appImages.UpcomingFeatures}
              title="Tính năng sắp ra mắt"
              description={
                'Chúng tôi đang hoàn thiện tính năng này.\nHãy quay lại sau nhé!'
              }
            />
        </div>
      </div>
    </>
  )
}

export default FrequentlyAskedQuestions
