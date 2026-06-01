'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content21 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const t = useTranslations('blogs_news.blog_1')
  const currentQuery = searchParams.toString()

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  const isVi = locale === 'vi'

  const localizedImages = {
    banner: isVi
      ? appImages.blog21Banner
      : appImages.blog21BannerEn || appImages.blog21Banner,
    container1: isVi
      ? appImages.blog21Container1
      : appImages.blog21Container1En || appImages.blog21Container1,
    container2: isVi
      ? appImages.blog21Container2
      : appImages.blog21Container2En || appImages.blog21Container2,
    container3: isVi
      ? appImages.blog21Container3
      : appImages.blog21Container3En || appImages.blog21Container3,
  }

  return (
    <div
      className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
    >
      {/* image 1 */}
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        <Button
          onClick={handleBackToList}
          className="absolute left-4 top-4 z-20 flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white/50 p-[10px] hover:bg-white md:hidden"
        >
          <Image
            src={appImages.iconBack}
            alt="icon-back"
            width={20}
            height={20}
          />
        </Button>
        <Image
          src={localizedImages.banner}
          alt={t('title')}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
          fill
        />
      </div>

      <div
        style={{
          background:
            'linear-gradient(180deg, #FFDBEF -44.84%, #FFFFFF 47.51%, #FECACA 144.29%)',
        }}
        className="flex h-full flex-col items-center justify-center px-4 py-6 md:px-10 md:py-20 lg:max-h-[300px]"
      >
        <p className="max-w-[1268px] text-center font-bebas text-sm tracking-normal text-[#EE0F72] md:text-[40px] md:leading-[50px]">
          {t('quote_1')}
        </p>
      </div>

      <div className="relative w-full">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={localizedImages.container1}
            alt={t('title')}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            className="object-cover"
          />
        </div>

        <div className="absolute left-1/2 top-0 z-20 aspect-[1440/173] w-full -translate-x-1/2 -translate-y-1/2">
          <Image
            src={appImages.blog21line}
            alt={t('title')}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-8">
        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_1')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_2')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_3')}
          </p>
        </div>

        <h2 className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9A8D4]">
            <span className="font-calistoga text-2xl font-bold text-[#EE0F72] md:text-3xl">
              01
            </span>
          </div>
          <span
            style={{ whiteSpace: 'pre-line' }}
            className="text-center font-calistoga text-2xl font-normal leading-8 tracking-normal text-[#EE0F72] md:text-4xl md:leading-[50px]"
          >
            {t('section_1_title')}
          </span>
        </h2>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_4')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_5')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_6')}
          </p>
        </div>

        {/* image 3 */}
        <div className="flex w-full justify-center">
          <div className="relative isolate overflow-hidden lg:rounded-3xl">
            <Image
              src={localizedImages.container2}
              alt={t('title')}
              className="h-auto"
              width={900}
              height={400}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            />
          </div>
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('quote_2_prefix')}
            {t('quote_2')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_7')}
          </p>
        </div>

        <h2 className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#F9A8D4] shadow-sm">
            <span className="font-calistoga text-xl font-bold text-[#EE0F72] md:text-3xl">
              02
            </span>
          </div>
          <span
            style={{ whiteSpace: 'pre-line' }}
            className="text-center font-calistoga text-2xl font-normal leading-8 tracking-normal text-[#EE0F72] md:text-4xl md:leading-[50px]"
          >
            {t('section_2_title')}
          </span>
        </h2>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_8')}
          </p>
        </div>

        {/* image 4 */}
        <div className="relative flex w-full justify-center overflow-hidden">
          <Image
            src={localizedImages.container3}
            alt={t('title')}
            className="h-auto"
            width={420}
            height={550}
            sizes="100vw"
          />
        </div>

        <div className="mx-auto flex w-full flex-col gap-4 px-4 text-justify md:w-[640px] md:px-0">
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_9')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_10')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_11')}
          </p>
          <p className="text-sm font-normal leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('p_12')}
          </p>
          <p className="flex justify-end text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
            {t('thank_you')}
          </p>
        </div>
      </div>

      <Button
        className="shadow-xs m-4 flex w-[225px] gap-2 rounded-[8px] bg-[#F5F5F5] px-2 py-4 hover:bg-[#F5F5F5] md:hidden"
        onClick={handleBackToList}
      >
        <Image
          src={appImages.iconBack}
          alt="icon-back"
          width={16}
          height={16}
        />
        <p className="text-sm font-medium text-[#171717]">
          {t('back_to_list')}
        </p>
      </Button>
    </div>
  )
}

export default Content21
