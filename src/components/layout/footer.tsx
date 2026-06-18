import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { APP_LINKS, appImages } from '@/constants/appInfo'
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed'
import { openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer'
import { RootState } from '@/redux/store/store'
import { useLocale, useTranslations } from 'next-intl'
import { useDispatch, useSelector } from 'react-redux'

import viMessages from '../../../messages/vi.json'
import { COLLABORATOR_STATUS } from '@/constants/account.constant'
import { ROUTE_PATHS } from '@/constants/route-paths'

const Footer = () => {
  const router = useRouter()
  const dispatch = useDispatch()
  const isPhoneConfirmed = usePhoneConfirmed()
  const locale = useLocale()
  const pathname = usePathname()
  const auth = useSelector((state: RootState) => state.auth.user)
  const isCollaborator = useSelector(
    (state: RootState) => state.auth.affiliate?.status
  )

  const handleAffiliateClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (auth) {
      e.preventDefault()
      e.stopPropagation()
      e.nativeEvent.stopImmediatePropagation()
      if (isPhoneConfirmed) {
        const destination =
          isCollaborator === COLLABORATOR_STATUS.PENDING
            ? ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS
            : (isCollaborator == COLLABORATOR_STATUS.REJECTED || isCollaborator === COLLABORATOR_STATUS.INACTIVE)
              ? ROUTE_PATHS.ACCOUNT_TAB_COLLABORATOR_OVERVIEW
              : (isCollaborator === COLLABORATOR_STATUS.DRAFT || isCollaborator === "")
                ? ROUTE_PATHS.AFFILIATE_PROGRAM_REGISTER
                : isCollaborator === COLLABORATOR_STATUS.ACTIVE
                  ? ROUTE_PATHS.AFFILIATE
                  : ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS
        router.push(destination)
      } else {
        dispatch(openVerifyPhone())
      }
    }
  }
  const isStaticPage =
    pathname.startsWith('/en/') ||
    pathname.startsWith('/vi/') ||
    [
      '/about',
      '/media-news',
      '/news',
      '/nutrition',
      '/ban-cong-bo-tccs-san-pham-trung-ga-cua-mebi-farm',
    ].some((path) => pathname === path || pathname.startsWith(path + '/'))

  const shouldTranslate = isStaticPage && locale === 'en'
  const currentLocale = shouldTranslate ? 'en' : 'vi'
  const t = useTranslations('footer')
  const viFooter = viMessages.footer as Record<string, string>

  const getTranslation = (key: string) => {
    return shouldTranslate ? t(key) : viFooter[key]
  }

  return (
    <footer className="w-full bg-[#EB5E25] text-white">
      <div className="mx-auto flex h-full w-full max-w-[1100px] flex-col gap-3 px-3 py-10 sm:px-0 lg:items-center lg:!gap-4">
        <div className="flex items-center justify-center">
          <Image
            src={appImages.logoFooter}
            alt="logo-footer"
            width={100}
            height={92}
            priority
          />
        </div>

        <div className="flex w-full flex-col items-start justify-between gap-6 sm:px-4 lg:flex-row lg:items-start lg:gap-3 xl1300:gap-6 ">
          <div className="flex w-full flex-col gap-2 leading-[22px] lg:max-w-[221px]">
            <h4 className="text-sm font-bold text-white">
              {getTranslation('companyName')}
            </h4>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-normal text-white">
                {getTranslation('address')}
              </p>
              <p className="text-sm font-normal text-white">
                Hotline: <a href="tel:1900588874">1900 588 874</a>
              </p>
              <p className="text-sm font-normal text-white">
                Email: <a href="mailto:info@mebifarm.vn">info@mebifarm.vn</a>
              </p>
              <p className="text-sm font-normal text-white">
                Website:{' '}
                <a href="https://mebifarm.vn" className="underline">
                  mebifarm.vn
                </a>
              </p>
            </div>
          </div>

          <div className="flex min-w-[134px] max-w-max flex-col gap-2 leading-[22px] lg:items-center">
            <h4 className="text-sm font-bold uppercase text-white">
              {getTranslation('generalInfo')}
            </h4>
            <div className="flex flex-col gap-1">
              <Link
                className="inline-block text-sm font-normal text-white"
                href={`/${currentLocale}/media-news`}
              >
                {getTranslation('mediaNews')}
              </Link>
              <Link
                className="inline-block text-sm font-normal text-white"
                href="/privacy"
              >
                {getTranslation('privacyPolicy')}
              </Link>
              <Link
                className="inline-block text-sm font-normal text-white"
                href="/terms-of-service"
              >
                {getTranslation('termsOfService')}
              </Link>
              <Link
                className="inline-block text-sm font-normal text-white"
                href={`/ban-cong-bo-tccs-san-pham-trung-ga-cua-mebi-farm`}
              >
                {getTranslation('standards')}
              </Link>
              <Link
                className="text-sm font-normal text-white"
                href={
                  !auth
                    ? ROUTE_PATHS.AFFILIATE_PROGRAM
                      : isCollaborator === COLLABORATOR_STATUS.INACTIVE || isCollaborator == COLLABORATOR_STATUS.REJECTED
                        ? ROUTE_PATHS.ACCOUNT_TAB_COLLABORATOR_OVERVIEW
                        : isCollaborator === COLLABORATOR_STATUS.DRAFT || isCollaborator === ""
                          ? ROUTE_PATHS.AFFILIATE_PROGRAM_REGISTER
                          : isCollaborator === COLLABORATOR_STATUS.ACTIVE
                            ? ROUTE_PATHS.AFFILIATE
                            : ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS
                }
                onClick={handleAffiliateClick}
              >
                {getTranslation('affiliate')}
              </Link>
              <Link
                className="inline-block text-sm font-normal text-white"
                href="/faq"
              >
                {getTranslation('faq')}
              </Link>
              <Link
                className="inline-block text-sm font-normal text-white"
                href="/lien-he"
              >
                {getTranslation('contact')}
              </Link>
            </div>
          </div>
          <div className="flex min-w-[160px] max-w-max flex-col gap-2">
            <h4 className="text-sm font-bold uppercase leading-[22px]">
              {getTranslation('paymentSupport')}
            </h4>
            <div className="flex gap-2">
              <Image src={appImages.visa} alt="visa" width={48} height={33} />
              <Image
                src={appImages.masterCard}
                alt="mastercard"
                width={48}
                height={33}
              />
              <Image src={appImages.cod} alt="COD" width={48} height={33} />
            </div>
          </div>

          <div className="flex w-fit flex-col gap-6">
            <div className="flex gap-4">
              <div className="order-1 hidden flex-col gap-2 lg:flex">
                <h4 className="text-sm font-bold uppercase leading-[22px]">
                  {getTranslation('downloadApp')}
                </h4>
                <div className="flex flex-col gap-2">
                  <a
                    href={APP_LINKS.android}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src={appImages.googlePlay}
                      alt="google-play"
                      width={220}
                      height={65}
                      className="w-full max-w-[220px] rounded-[8px]"
                    />
                  </a>

                  <a
                    href={APP_LINKS.ios}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Image
                      src={appImages.appleStore}
                      alt="app-store"
                      width={220}
                      height={65}
                      className="w-full max-w-[220px] rounded-[8px]"
                    />
                  </a>
                </div>
              </div>
              <Image
                src={appImages.QrCodeApp}
                alt="qr-code-app"
                width={168}
                height={168}
                className="order-2 hidden h-[168px] w-[168px] rounded-[4px] object-contain lg:block"
              />
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2 px-0 sm:px-3 lg:hidden">
          <h4 className="text-sm font-bold uppercase">
            {getTranslation('downloadApp')}
          </h4>
          <div className="flex gap-3">
            <a
              href={APP_LINKS.android}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Image
                src={appImages.googlePlay}
                alt="google-play"
                width={195.5}
                height={50.8}
                className="w-full"
              />
            </a>

            <a
              href={APP_LINKS.ios}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Image
                src={appImages.appleStore}
                alt="app-store"
                width={195.5}
                height={50.8}
                className="w-full"
              />
            </a>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src={appImages.QrCodeApp}
              alt="qr-code-app"
              width={150}
              height={150}
              className="order-2 h-[150px] w-[150px] object-contain"
            />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 text-sm">
          {/* <Image
            src={appImages.logoIndustry}
            alt="bo-cong-thuong"
            width={158}
            height={45.88}
            className="order-1 w-[150px] object-contain md:h-[45.88px] md:w-[158px]"
          /> */}
          <p className="order-2 text-xs">
            © 2025 All rights reserved www.mebifarm.vn
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
