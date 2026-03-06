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
      <div className="flex items-center gap-2 text-xs leading-5 text-black-69">
        <Link href="/" className="text-sm hover:text-black">
          Trang chủ
        </Link>

        <Icons.chevronRight size={14} />

        {crumb.childName ? (
          <>
            <Link
              href={crumb.pathname}
              className="text-sm hover:text-black"
            >
              {crumb.name}
            </Link>

            <Icons.chevronRight size={14} />

            <span className="text-sm font-semibold text-black-69">
              {crumb.childName}
            </span>
          </>
        ) : (
          <span className="text-sm font-semibold text-black">
            {crumb.name}
          </span>
        )}

      </div>
    </div>
  )
}

export default Breadcrumb
