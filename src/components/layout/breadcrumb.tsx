'use client'

import {
  selectBreadcrumb,
  useBreadcrumbStore,
} from '@/zustand/breadcrumb/store'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Icons } from '../icons'

const Breadcrumb = () => {
  const { crumb } = useBreadcrumbStore(selectBreadcrumb)

  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center gap-2 text-xs leading-5">
        <Link href="/" className="text-sm text-[#737373] hover:text-black">
          Trang chủ
        </Link>

        <Icons.chevronRight size={15} className="text-[#737373]"/>

        {crumb.childName ? (
          <>
            <Link
              href={crumb.pathname}
              className="text-sm text-[#737373] hover:text-black"
            >
              {crumb.name}
            </Link>

            <Icons.chevronRight size={14} />

            <span className="text-sm font-semibold text-[#0A0A0A]">
              {crumb.childName}
            </span>
          </>
        ) : (
          <span className="text-sm font-semibold text-[#0A0A0A]">
            {crumb.name}
          </span>
        )}

      </div>
    </div>
  )
}

export default Breadcrumb
