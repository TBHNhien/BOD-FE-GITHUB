'use client'
import { appImages, appVideo } from '@/constants/appInfo'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

const OriginOfDream = () => {
  const ref = useRef<HTMLDivElement | null>(null)
  const [step, setStep] = useState(1)
  const [locked, setLocked] = useState(false)
  const lastScroll = useRef(0)
  const lastAnimation = useRef(0)
  const t = useTranslations('about')

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current || locked) 
        return

      const rect = ref.current.getBoundingClientRect()
      const scrollY = window.scrollY

      const direction = scrollY > lastScroll.current ? 'down' : 'up'
      lastScroll.current = scrollY

      const viewportHeight = window.innerHeight

      const sectionCenter = rect.top + rect.height / 2
      const viewportCenter = viewportHeight / 2

      const isCentered = Math.abs(sectionCenter - viewportCenter) < 120

      if (isCentered) {
        if (direction === 'down' && step === 1) {
          runAnimation(2)
        }
        if (direction === 'up' && step === 2) {
          runAnimation(1)
        }
      }
    }
    const runAnimation = (nextStep:number) => {
      const now = Date.now()
      if (now - lastAnimation.current < 700) 
        return
      lastAnimation.current = now

      setLocked(true)
      document.body.style.overflow = 'hidden'

      setStep(nextStep)

      setTimeout(() => {
        document.body.style.overflow = ''
        setLocked(false)
      }, 700)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [locked, step])

  return (
    <div
      ref={ref}
      className="w-full relative bg-white flex justify-center p-4 pb-20 md:h-[900px] md:overflow-hidden md:pb-4"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      >
        <source src={appVideo.SkyVideo} type="video/mp4" />
      </video>

      <AnimatePresence mode='wait'>
        {step === 1 ? (
          <motion.div
            key="box1"
            initial={{ opacity: 0, y: -120 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -120 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.8, 0.25, 1] 
            }}
            className="relative md:absolute top-0 md:top-10 flex flex-col gap-6 md:gap-8 bg-white p-4 md:p-8 rounded-2xl w-full md:w-[900px] z-10"
          >
            <h2 className="text-3xl font-bold md:text-[38px]">
              <span className="inline-block border-b-8 pb-4 md:pb-2 border-[#028037] bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-transparent">
                {t('title_dream')}
              </span>
            </h2>

            <div className="space-y-4 md:space-y-6 text-justify leading-relaxed text-[#0F172A] text-base">
              <p>{t('dream_content1')}</p>
              <p>{t('dream_content2')}</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="box2"
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 120 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.8, 0.25, 1]
            }}
            className="relative md:absolute top-0 md:mt-10 flex flex-col gap-6 md:gap-8 w-full md:w-[1200px] bg-white p-4 md:p-8 rounded-2xl mx-auto z-10"
          >
            <h2 className="text-3xl font-bold md:text-[38px]">
              <span className="inline-block border-b-8 pb-4 md:pb-2 border-[#028037] bg-gradient-to-t from-[#028037] to-[#029741] bg-clip-text text-transparent">
                {t('title_dream2')}
              </span>
            </h2>

            <div className="w-full flex gap-8 flex-col md:flex-row">
              <div className="w-full md:w-[68.5%] flex flex-col gap-6">
                <div>
                  <h3 className="text-base font-bold uppercase">{t('vision_label')}</h3>
                  <p className="text-base font-normal text-justify text-[#0F172A]">{t('vision_content')}</p>
                </div>
                <div>
                  <h3 className="text-base font-bold uppercase">{t('mission_label')}</h3>
                  <ul className="list-disc text-justify pl-6">
                    <li className='text-base'>{t('mission_content1')}</li>
                    <li className='text-base'>{t('mission_content2')}</li>
                  </ul>
                </div>
              </div>

              <div className="w-full md:w-[39.5%] p-8 flex flex-col justify-between rounded-2xl bg-[#EEFCF3] border border-[#028037] gap-6">
                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-[#0F172A] uppercase">{t('core_values_label')}</h3>
                  <p className="text-base font-normal text-justify text-[#0F172A]">{t('core_values_content')}</p>
                </div>
                <div className="flex flex-col">
                  <h3 className="text-base font-bold text-[#0F172A] uppercase">{t('target_label')}</h3>
                  <p className="text-base font-normal text-justify text-[#0F172A]">
                    {t('target_content1')}
                    <strong className="pl-1">{t('target_content2')}</strong>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <div
        className="w-full absolute bottom-0 left-0 h-16 md:h-auto md:aspect-[1920/344] bg-cover bg-center"
        style={{
          backgroundImage: `url(${appImages.homeMebifarm.src})`
        }}
      />
    </div>
  )
}

export default OriginOfDream