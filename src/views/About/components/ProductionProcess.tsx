import { appImages, appVideo } from '@/constants/appInfo'
import { easeOut, motion, Variants } from "framer-motion"
import { useTranslations } from 'next-intl'
import Image from 'next/image'

const ProductionProcess = () => {
  const t = useTranslations('about')
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  }

  const layerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: easeOut } },
  }

  const ContentBox = ({ isMobile = false }) => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`w-full lg:min-w-[650px] rounded-2xl border-[1px] border-[#FD3F00] bg-white/95 p-4 backdrop-blur-sm ${
        isMobile ? '' : 'lg:border-none lg:p-8'
      }`}
    >
      <motion.h2
        variants={itemVariants}
        className="whitespace-pre-line md:whitespace-normal mb-4 lg:mb-8 inline-block border-b-[4px] lg:border-b-[8px] border-[#FF4900] bg-gradient-to-t from-[#FF4900] to-[#FF804D] bg-clip-text pb-3 lg:pb-4 text-[24px] leading-[32px] font-bold text-transparent lg:text-[38px] lg:leading-[46px]"
      >
        {t('title_production1')}
      </motion.h2>

      <motion.div
        variants={itemVariants}
        className="space-y-0 text-[#0F172A] text-[14px] lg:text-[20px]"
      >
        <p className='leading-[22px] lg:leading-[27px]'>{t('production_desc')}</p>
        <ul className="space-y-0">
          {[t('step_1'), t('step_2'), t('step_3')].map((item, index) => (
            <motion.li
              key={index}
              variants={itemVariants}
              className="flex items-center gap-3 pl-2 leading-[22px] lg:leading-[27px]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
              {item}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )

  return (
    <div className="relative w-full">

      <div className="flex flex-col lg:hidden">
        <div className="py-4 blog-container">
          <ContentBox isMobile={true} />
        </div>

        <div className="relative aspect-[375/215] w-full overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={appVideo.eggPinkVideo} type="video/mp4" />
            </video>
          </div>

          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(to top, rgba(255, 77, 79, 0.95) 0%, rgba(255, 128, 129, 0.9) 55%, transparent 80%)',
            }}
          />

          <motion.div
            variants={layerVariants}
            initial="hidden"
            whileInView="visible"
            className="absolute inset-0 z-20"
          >
            <div className="relative h-full w-full">
              <Image
                src={appImages.productionProcess}
                alt="Production Decor"
                fill
                quality={50}
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>
      </div>

     {/* Desktop view */}
      <div className="hidden overflow-hidden lg:relative lg:block lg:aspect-[1920/1080] lg:w-full">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 z-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            >
              <source src={appVideo.eggPinkVideo} type="video/mp4" />
            </video>
          </div>

          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                'linear-gradient(to top, rgba(255, 77, 79, 0.95) 0%, rgba(255, 128, 129, 0.9) 55%, transparent 80%)',
            }}
          />

          <motion.div
            variants={layerVariants}
            initial="hidden"
            whileInView="visible"
            className="absolute inset-0 z-20"
          >
            <div className="relative h-full w-full">
              <Image
                src={appImages.productionProcess}
                alt="Decor"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>
        </div>

        <div className="container blog-container relative z-30 mx-auto pt-[10%] px-10">
          <div className="grid h-full grid-cols-2 items-center">
            <div />
            <div className="flex justify-end">
              <ContentBox />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductionProcess