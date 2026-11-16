'use client'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
declare global {
  interface Window {
    FB: any
  }
}

interface Props{
  dataWidth?: number
}

const JoinOurCommunity = (props: Props) => {
  const { dataWidth } = props;
  const [sdkLoaded, setSdkLoaded] = useState(false)
  const t = useTranslations('common');

  useEffect(() => {
    const checkFB = () => {
      if (window.FB) {
        window.FB.XFBML.parse()
        setSdkLoaded(true)
      } else {
        setTimeout(checkFB, 300) 
      }
    }

    checkFB()
  }, [])

  return (
    <div className="flex flex-col items-center justify-center text-center p-4 rounded-xl bg-[#F9F6F3] shadow-box space-y-4">
      <h3 className='text-2xl font-poppins text-gray-500'>{t('join_our_community')}</h3>
      <div className="w-full bg-white rounded-t-lg overflow-hidden">
        <div
          className="fb-page"
          data-href="https://www.facebook.com/traveldieweltde/"
          data-tabs="timeline"
          data-width={dataWidth ? dataWidth : ``}
          data-height="200"
          data-small-header="false"
          data-adapt-container-width="true"
          data-hide-cover="false"
          data-show-facepile="true"
        ></div>
      </div>
    </div>
  )
}

export default JoinOurCommunity
