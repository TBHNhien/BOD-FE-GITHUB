'use client'

import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { appImages } from '@/constants/appInfo'
import { useAppWebView } from '@/hook/useAppWebView'
import { useLocale, useTranslations } from 'next-intl'

import { Button } from '@/components/ui/button'

const Content8 = () => {
  const { isAppWebView } = useAppWebView()
  const router = useRouter()
  const searchParams = useSearchParams()
  const locale = useLocale()
  const currentQuery = searchParams.toString()
  const t = useTranslations('blogs_news.blog_9')
  const back = useTranslations('common')

  const handleBackToList = () => {
    sessionStorage.setItem('news_list_back_loading', '1')
    const listUrl = `/${locale}/news${currentQuery ? `?${currentQuery}` : ''}`
    router.push(listUrl)
  }

  return (
    <div
      className={`flex flex-col ${isAppWebView ? 'mb-[100px]' : 'mt-[64px] lg:mt-[100px]'}`}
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
          src={appImages.bannerBlog8}
          alt={
            'Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 1'
          }
          fill
          priority
        />
      </div>

      <div className="relative flex items-end justify-center bg-cover bg-no-repeat md:h-[645px]">
        <Image
          src={appImages.bg1Blog8}
          alt="Background Mebi Farm và San Hà"
          fill
          priority
          fetchPriority="high"
          className="-z-10 object-cover"
          sizes="100vw"
          quality={20}
        />
        <div className="p-4 md:p-0 md:pb-[24px] md:pt-[50px] ">
          <div className="flex flex-col items-center gap-8 md:gap-6">
            <div className="flex max-w-[900px] flex-col items-center text-center md:gap-[30px]">
              <p
                className="bg-clip-text font-pollerOne text-[40px] leading-[100%] text-transparent md:text-[80px]"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #FF0A0A 0%, #FFA9A9 73.33%, #FFFFFF 109.72%)',
                }}
              >
                {t('section_1.num')}
              </p>
              <h3 className="text-2xl font-bold leading-8 text-[#0D9488] md:text-4xl  md:leading-10">
                {t('section_1.title')}
              </h3>
            </div>

            <div className="flex max-w-[600px] flex-col gap-2 text-justify text-sm leading-5 md:gap-4 md:text-base md:leading-6">
              <p>{t('section_1.p_1')}</p>
              <p>{t('section_1.p_2')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full md:h-[835px]">
        <Image
          src={appImages.image1Blog8}
          alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 2"
          className="h-full w-full object-cover"
          width={1200}
          height={835}
          sizes="(max-width: 768px) 100vw, 1200px"
        />
      </div>

      <div>
        <div className="p-4 md:pb-[24px] md:pt-[50px]">
          <div className="flex flex-col items-center gap-6">
            <div className="flex max-w-[900px] flex-col items-center text-center md:gap-[30px]">
              <p
                className="bg-clip-text font-pollerOne text-[40px] leading-[100%] text-transparent md:text-[80px]"
                style={{
                  backgroundImage:
                    'linear-gradient(180deg, #FF0A0A 0%, #FFA9A9 73.33%, #FFFFFF 109.72%)',
                }}
              >
                {t('section_2.num')}
              </p>
              <h3 className="text-2xl font-bold leading-8 text-[#0D9488] md:text-4xl md:leading-10">
                {t('section_2.title')}
              </h3>
            </div>

            <div className="flex max-w-[600px] flex-col gap-2 text-justify text-sm leading-5 md:gap-4 md:text-base md:leading-6">
              <p>{t('section_2.p_3')}</p>
              <p>{t('section_2.p_4')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1245px]">
        <div className="flex items-center justify-center md:mb-0 md:justify-start md:pt-0">
          <Image
            src={appImages.image2Blog8}
            alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 3"
            className="hidden w-[324px] object-cover md:block"
          />
          <Image
            src={appImages.image4Blog8}
            alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 4"
            width={89}
            height={110}
            quality={50}
            className="block w-[89px] object-cover md:hidden"
          />
        </div>
        <div className="flex items-center justify-end px-4 md:px-0">
          <div className="hidden w-[10%] md:block"></div>
          <div
            style={{ backgroundImage: `url(${appImages.bg2Blog8.src})` }}
            className="w-full max-w-[1120px] flex-1 rounded-3xl bg-cover bg-no-repeat p-4 md:px-[46px] md:py-[30px]"
          >
            <p className="text-md text-center font-extrabold leading-6 md:text-[30px] md:leading-[36px]">
              {t('highlight_quote')}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center p-4 md:py-8">
        <div className="flex max-w-[600px] flex-col gap-2 text-sm leading-5 md:gap-4 md:text-base md:leading-6">
          <p>{t('p_5')}</p>
          <p>{t('p_6')}</p>
          <p>{t('p_7')}</p>
        </div>
      </div>

      <div className="w-full">
        <Image
          src={appImages.image3Blog8}
          alt="Doanh Nghiệp Bắt Tay Đưa Trứng Gà Thuần Chay Vào Hệ Thống Bán Lẻ - Hình 5"
          className="w-full object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
        />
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

export default Content8
