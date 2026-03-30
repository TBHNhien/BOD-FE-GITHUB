'use client'

import { useState } from 'react'
import { appImages, appVideo } from '@/constants/appInfo'
import { useTranslations } from 'next-intl'

const OriginOfDream = () => {
  const t = useTranslations('about')
  const [activeTab, setActiveTab] = useState<'dream' | 'vision'>('vision')

  return (
    <div className="relative flex w-full flex-col justify-between bg-white md:h-[900px]  md:pt-[80px]">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      >
        <source src={appVideo.SkyVideo} type="video/mp4" />
      </video>

      <div className="container-page relative flex h-fit flex-col gap-8 !p-4  md:p-8">
        <div className="flex justify-between gap-4 rounded-[16px] bg-[#FFFFFF] p-4 lg:hidden">
          <div className="text-md flex flex-col gap-6 leading-6 text-[#0F172A]">
            {activeTab === 'dream' ? (
              <>
                <p>{t('dream_content1')}</p>
                <p>{t('dream_content2')}</p>
              </>
            ) : (
              <div className="flex flex-col gap-10">
                
                <div className='flex flex-col gap-6'>
                  <div className="flex flex-col gap-1 md:gap-2">
                    <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                      {t('vision_label')}
                    </h4>
                    <p className="text-md leading-6">{t('vision_content')}</p>
                  </div>

                  <div className="flex flex-col gap-1 md:gap-2">
                    <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                      {t('mission_label')}
                    </h4>
                    <ul className="text-md list-disc space-y-2 pl-6 leading-6">
                      <li>{t('mission_content1')}</li>
                      <li>{t('mission_content2')}</li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-6 rounded-[16px] border border-[#028037] bg-[#EEFCF3] p-8 text-[#0F172A]">
                  <div>
                    <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                      {t('core_values_label')}
                    </h4>
                    <p className="text-md leading-6">
                      {t('core_values_content')}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                      {t('target_label')}
                    </h4>
                    <p className="text-md leading-6">
                      {t('target_content1')}{' '}
                      <strong>{t('target_content2')}</strong>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className=" flex flex-col items-center">
            <button
              type="button"
              onClick={() => setActiveTab('dream')}
              className={`border-l-4 pb-12 pl-2  text-2xl font-bold leading-8 [text-orientation:mixed] [writing-mode:vertical-rl] ${
                activeTab === 'dream'
                  ? 'border-[#03853B] text-[#03853B]'
                  : 'border-[#B3BDCC] text-[#B3BDCC]'
              }`}
            >
              {t('title_dream')}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('vision')}
              className={`border-l-4 pb-12 pl-2 text-2xl font-bold leading-8 [text-orientation:mixed] [writing-mode:vertical-rl] ${
                activeTab === 'vision'
                  ? 'border-[#03853B] text-[#03853B]'
                  : 'border-[#B3BDCC] text-[#B3BDCC]'
              }`}
            >
              {t('title_dream2')}
            </button>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="flex md:mb-8">
            <button
              type="button"
              onClick={() => setActiveTab('dream')}
              className={`border-b-8 pb-5 pr-12 text-[38px] font-bold leading-[46px] transition-colors ${
                activeTab === 'dream'
                  ? 'border-[#03853B] text-[#03853B]'
                  : 'border-[#B3BDCC] text-[#B3BDCC]'
              }`}
            >
              {t('title_dream')}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('vision')}
              className={`border-b-8 pb-5 pr-12 text-[38px] font-bold leading-[46px] transition-colors ${
                activeTab === 'vision'
                  ? 'border-[#03853B] text-[#03853B]'
                  : 'border-[#B3BDCC] text-[#B3BDCC]'
              }`}
            >
              {t('title_dream2')}
            </button>
          </div>

          {activeTab === 'dream' ? (
            <div className="text-md flex flex-col gap-6 leading-6 text-[#0F172A]">
              <p>{t('dream_content1')}</p>
              <p>{t('dream_content2')}</p>
            </div>
          ) : (
            <div className="flex gap-10">
              <div className="flex max-w-[632px] flex-col gap-6 text-[#334155]">
                <div className="flex flex-col gap-2">
                  <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                    {t('vision_label')}
                  </h4>
                  <p className="text-md leading-6">{t('vision_content')}</p>
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                    {t('mission_label')}
                  </h4>
                  <ul className="text-md list-disc space-y-2 pl-6 leading-6">
                    <li>{t('mission_content1')}</li>
                    <li>{t('mission_content2')}</li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-6 rounded-[16px] border border-[#028037] bg-[#EEFCF3] p-8 text-[#0F172A]">
                <div>
                  <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                    {t('core_values_label')}
                  </h4>
                  <p className="text-md leading-6">
                    {t('core_values_content')}
                  </p>
                </div>

                <div>
                  <h4 className="text-md font-bold uppercase leading-6 text-[#0F172A]">
                    {t('target_label')}
                  </h4>
                  <p className="text-md leading-6">
                    {t('target_content1')}{' '}
                    <strong>{t('target_content2')}</strong>
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className="h-[67px] w-full bg-cover bg-center md:aspect-[1920/344] md:h-auto"
        style={{
          backgroundImage: `url(${appImages.homeMebifarm.src})`,
        }}
      />
    </div>
  )
}

export default OriginOfDream
