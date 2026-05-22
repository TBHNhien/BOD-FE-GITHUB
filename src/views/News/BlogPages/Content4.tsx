'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content4 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_5')
  const back = useTranslations('common')

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'} text-justify`}
    >
      <div className="relative aspect-[16/9] w-full ">
        <Button
          onClick={handleBackToList}
          className="absolute left-4 top-4 z-20 flex items-center justify-center rounded-full border border-[#E5E5E5] bg-white/50 p-[10px] hover:bg-white md:hidden"
        >
          <Image
            src={appImages.iconBack}
            alt="icon-back"
            width={20}
            height={20}
            // className="object-cover"
          />
        </Button>
        <Image
          src={appImages.bannerBlog4}
          alt={'Mebi Farm '}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="hidden w-full md:block">
        <Image
          src={appImages.image1Blog4}
          alt="Mebi Farm"
          priority
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>
      <div className="block w-full md:hidden">
        <Image
          src={appImages.image2Blog4}
          alt="Mebi Farm"
          priority
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative flex items-center justify-center pb-[16px] pt-[36px] md:pb-[24px]">
        <Image
          src={appImages.image3Blog4}
          alt="Mebi Farm"
          className="h-[102px] w-[95px] object-cover md:h-[178px] md:w-[166px]"
        />
        <h3 className="absolute text-center font-calistoga text-[24px] leading-7 text-[#028037] md:text-[36px] md:leading-[47px]">
          {t('title_3_years')}
        </h3>
      </div>

      <div className="flex items-center justify-center p-4 md:py-6">
        <div className="flex max-w-[640px] flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
          <p>{t('p_1')}</p>
          <p>{t('p_2')}</p>
          <p>{t('p_3')}</p>
        </div>
      </div>

      <div className="hidden w-full md:block">
        <Image
          src={appImages.image4Blog4}
          alt="Mebi Farm"
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>

      <div className="block w-full md:hidden">
        <Image
          src={appImages.image13Blog4}
          alt="Mebi Farm"
          className="w-full object-cover"
          sizes="100vw"
        />
      </div>

      <div
        style={{ backgroundImage: `url(${appImages.bg1Blog4.src})` }}
        className="bg-cover  bg-no-repeat"
      >
        <div className="relative flex items-center justify-center py-4 md:pb-[24px] md:pt-[36px] ">
          <Image
            src={appImages.image5Blog4}
            alt="Mebi Farm"
            className="h-[102px] w-[105px] object-cover md:h-[178px] md:w-[182px]"
            sizes="100vw"
          />
          <h3 className="absolute text-center font-calistoga text-[24px] leading-7 text-[#028037] md:text-[36px] md:leading-[47px]">
            {t('section_2_title')}
          </h3>
        </div>

        <div className="flex items-center justify-center p-4 md:py-6">
          <div className="flex max-w-[640px] flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>{t('p_4')}</p>
            <p>{t('p_5')}</p>
          </div>
        </div>
      </div>

      <div className="w-full ">
        <div className="block md:hidden">
          <p className="p-4 text-center text-sm font-extrabold leading-[41px] text-[#04622B]">
            {t('highlight_quote')}
          </p>
          <Image
            src={appImages.image6Blog4}
            alt="Mebi Farm"
            className="w-full object-cover "
            sizes="100vw"
          />
        </div>

        <Image
          src={appImages.image7Blog4}
          alt="Mebi Farm"
          className="hidden w-full object-cover md:block"
          sizes="100vw"
        />
      </div>

      <div
        style={{
          backgroundImage: `url(${appImages.bg2Blog4.src}), linear-gradient(to bottom, #ffffff, #E5FFEC)`,
        }}
        className="bg-cover bg-no-repeat pb-[100px] xl:pb-[700px]"
      >
        <div className="flex items-center justify-center p-4 md:py-6">
          <div className="flex max-w-[640px] flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
            <p>{t('p_6')}</p>
            <p>{t('p_7')}</p>
          </div>
        </div>

        <div className="relative flex items-center justify-center md:py-[36px]">
          <Image
            src={appImages.image8Blog4}
            alt="Mebi Farm"
            className="h-[102px] w-[103px] object-cover md:h-[178px] md:w-[181px]"
            sizes="100vw"
          />
          <h3 className="absolute max-w-[542px] text-center font-calistoga text-[24px] leading-7 text-[#028037] md:text-[36px] md:leading-[47px]">
            {t('section_3_title')}
          </h3>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${appImages.bg3Blog4.src})` }}
        className="hidden bg-cover bg-no-repeat xl:block"
      >
        <div className="mx-auto mt-[-700px] flex w-fit flex-wrap justify-center gap-8">
          <Image
            src={appImages.image10Blog4}
            alt="Mebi Farm"
            className="w-[634px] rounded-br-[60px] rounded-tl-[60px] object-cover"
            sizes="100vw"
          />
          <Image
            src={appImages.image9Blog4}
            alt="Mebi Farm"
            className="w-[634px] rounded-bl-[60px] rounded-tr-[60px] object-cover"
            sizes="100vw"
          />
          <Image
            src={appImages.image12Blog4}
            alt="Mebi Farm"
            className="w-[634px] rounded-bl-[60px] rounded-tr-[60px] object-cover"
            sizes="100vw"
          />
          <Image
            src={appImages.image11Blog4}
            alt="Mebi Farm"
            className="w-[634px] rounded-br-[60px] rounded-tl-[60px] object-cover"
            sizes="100vw"
          />
        </div>

        <div className="flex items-center justify-center pb-[36px] pt-6 text-white md:py-6">
          <div className="flex max-w-[640px] flex-col gap-4 text-sm leading-5 md:text-base md:leading-6">
            <p>{t('p_8')}</p>
            <p>{t('p_9')}</p>
            <p>{t('p_10')}</p>
          </div>
        </div>
      </div>

      <div
        style={{ backgroundImage: `url(${appImages.bg3Blog4.src})` }}
        className="block bg-cover bg-no-repeat p-4 xl:hidden"
      >
        <div className="text-white">
          <Image
            src={appImages.image10Blog4}
            alt="Mebi Farm"
            className="mt-[-100px] rounded-[16px] object-cover"
            sizes="100vw"
          />
          <div className="mt-4 flex flex-col gap-4 text-sm leading-5 md:leading-6">
            <p>{t('p_8')}</p>
            <Image
              src={appImages.image9Blog4}
              alt="Mebi Farm"
              className="rounded-[16px] object-cover"
              sizes="100vw"
            />
            <p>{t('p_9')}</p>
            <Image
              src={appImages.image12Blog4}
              alt="Mebi Farm"
              className="rounded-[16px] object-cover"
              sizes="100vw"
            />
            <p>{t('p_10')}</p>
            <Image
              src={appImages.image11Blog4}
              alt="Mebi Farm"
              className="rounded-[16px] object-cover"
              sizes="100vw"
            />
          </div>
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
          {back('back_button')}
        </p>
      </Button>
    </div>
  )
}

export default Content4
