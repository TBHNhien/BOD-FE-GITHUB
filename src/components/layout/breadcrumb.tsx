'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  selectBreadcrumb,
  useBreadcrumbStore,
} from '@/zustand/breadcrumb/store'
import { useTranslations } from 'next-intl'

import { Icons } from '../icons'

const Breadcrumb = () => {
  const { crumb } = useBreadcrumbStore(selectBreadcrumb)
  const pathname = usePathname()
  const isMortalityPage = pathname.includes('mortality')
  const t = useTranslations("common")
  // const t = useTranslations('Breadcrumb')
  return (
    <div
      className={`${isMortalityPage ? 'mortality-bg' : ''} flex flex-col gap-0.5`}
    >
      <div className="flex items-center gap-2 text-xs leading-5 text-[#767676]">
        <Link href="/" className="hover:text-inherit text-sm">
          Trang chủ
        </Link>
        <Icons.chevronRight size={14} />
        <Link href={`${crumb.pathname}`} className="hover:text-inherit text-black-2a font-sans text-sm">
          {crumb.name}
        </Link>
        {pathname.split('/').length > 2 && (
          <>
            {crumb.subName && ( <Icons.chevronRight size={14} /> )}
            <Link href={crumb.subPathName ?? ''} className="hover:text-inherit">
              {crumb.subName}
            </Link>
          </>
        )}
        {crumb.childName && (
          <>
            <Icons.chevronRight size={14} />
            <span  className="hover:text-inherit">{crumb.childName}</span>
          </>
        )}
      </div>
    </div>
  )
}

export default Breadcrumb
