'use client'

import { useState } from 'react'
import { appImages, appVideo } from '@/constants/appInfo'
import { AnimatePresence, motion, Variants } from 'framer-motion'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

const OriginOfDream = () => {
  const t = useTranslations('about')
  const [activeTab, setActiveTab] = useState<'dream' | 'vision'>('dream')

  const tabVariants: Variants = {
    hidden: { opacity: 0, x: 15, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      x: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
      opacity: 0,
      x: -15,
      filter: 'blur(4px)',
      transition: { duration: 0.3 },
    },
  }

  return (
    <div className="relative flex w-full flex-col justify-between bg-white md:h-[900px]  md:pt-[80px]">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={appVideo.SkyVideo} type="video/mp4" />
      </video>

      <div className="blog-container relative flex h-fit flex-col gap-8 p-4">
        <div className="flex justify-between gap-4 rounded-[16px] bg-[#FFFFFF] p-4 lg:hidden">
          <div className="text-sm lg:text-base flex flex-col gap-6 leading-5 lg:leading-6 text-[#0F172A]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {activeTab === 'dream' ? (
                  <div className='flex flex-col gap-4'>
                    <p>{t('dream_content1')}</p>
                    <p>{t('dream_content2')}</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-1 md:gap-2">
                        <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                          {t('vision_label')}
                        </h4>
                        <p className="text-sm lg:text-base leading-5 lg:leading-6">
                          {t('vision_content')}
                        </p>
                      </div>

                      <div className="flex flex-col gap-1 md:gap-2">
                        <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                          {t('mission_label')}
                        </h4>
                        <ul className="text-sm lg:text-base list-disc space-y-2 pl-6 leading-5 lg:leading-6">
                          <li>{t('mission_content1')}</li>
                          <li>{t('mission_content2')}</li>
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-col gap-6 rounded-[16px] border border-[#028037] bg-[#EEFCF3] p-8 text-[#0F172A]">
                      <div>
                        <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                          {t('core_values_label')}
                        </h4>
                        <p className="text-sm lg:text-base leading-5 lg:leading-6">
                          {t('core_values_content')}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                          {t('target_label')}
                        </h4>
                        <p className="text-sm lg:text-base leading-5 lg:leading-6">
                          {t('target_content1')}{' '}
                          <strong>{t('target_content2')}</strong>
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-center">
            {(['dream', 'vision'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative border-l-4 pb-12 pl-2 text-2xl font-bold leading-8 transition-colors duration-300 [text-orientation:mixed] [writing-mode:vertical-rl] ${
                  activeTab === tab
                    ? 'border-[#03853B] text-[#03853B]'
                    : 'border-[#B3BDCC] text-[#B3BDCC]'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="active-border-mobile"
                    className="absolute bottom-12 left-[-4px] top-0 w-[4px] bg-[#03853B]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <motion.span whileTap={{ scale: 0.95 }} className="block">
                  {t(tab === 'dream' ? 'title_dream' : 'title_dream2')}
                </motion.span>
              </button>
            ))}
          </div>
        </div>

        <div className="hidden lg:block z-10 bg-white p-8 rounded-[16px]">
          <div className="flex md:mb-8">
            {(['dream', 'vision'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative border-b-8 pb-3 pr-12 text-[38px] font-bold leading-[46px] transition-colors duration-300 ${
                  activeTab === tab
                    ? 'border-[#03853B] text-[#03853B]'
                    : 'border-[#B3BDCC] text-[#B3BDCC]'
                }`}
              >
                <motion.span whileTap={{ scale: 0.95 }} className="block">
                  {t(tab === 'dream' ? 'title_dream' : 'title_dream2')}
                </motion.span>

                {activeTab === tab && (
                  <motion.div
                    layoutId="active-underline-desktop"
                    className="absolute bottom-[-8px] left-0 right-12 h-2 bg-[#03853B]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {activeTab === 'dream' ? (
                <div className="text-sm lg:text-base flex flex-col gap-6 leading-5 lg:leading-6 text-[#0F172A]">
                  <p>{t('dream_content1')}</p>
                  <p>{t('dream_content2')}</p>
                </div>
              ) : (
                <div className="flex gap-10">
                  <div className="flex max-w-[632px] flex-col gap-6 text-[#334155]">
                    <div className="flex flex-col gap-2">
                      <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                        {t('vision_label')}
                      </h4>
                      <p className="text-sm lg:text-base leading-5 lg:leading-6">{t('vision_content')}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                        {t('mission_label')}
                      </h4>
                      <ul className="text-sm lg:text-base list-disc space-y-2 pl-6 leading-5 lg:leading-6">
                        <li>{t('mission_content1')}</li>
                        <li>{t('mission_content2')}</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-6 rounded-[16px] border border-[#028037] bg-[#EEFCF3] p-8 text-[#0F172A]">
                    <div>
                      <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                        {t('core_values_label')}
                      </h4>
                      <p className="text-sm lg:text-base leading-5 lg:leading-6">
                        {t('core_values_content')}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm lg:text-base font-bold uppercase leading-5 lg:leading-6 text-[#0F172A]">
                        {t('target_label')}
                      </h4>
                      <p className="text-sm lg:text-base leading-5 lg:leading-6">
                        {t('target_content1')}{' '}
                        <strong>{t('target_content2')}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="relative min-h-[68px] z-10 w-full md:h-auto overflow-hidden">
        <Image
          src={appImages.homeMebifarm}
          alt="Home Mebifarm Background"
          priority
          quality={2}
          className="object-cover object-center md:hidden block"
          sizes="100vw"
          height={344}
          width={1920}
        />
        <Image
          src={appImages.homeMebifarm}
          alt="Home Mebifarm Background"
          priority
          className="object-cover object-center md:block hidden w-full"
          sizes="100vw"
          height={344}
          width={1920}
        />
      </div>
    </div>
  )
}

export default OriginOfDream
