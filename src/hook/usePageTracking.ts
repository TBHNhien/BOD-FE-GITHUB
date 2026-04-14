'use client'

import { useEffect } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import type { CustomerRef } from '@/lib/analytics/types'
import { trackPageView } from '@/lib/analytics/ecommerce'

const PAGE_VIEW_PREFIX = 'cdp_page_view_tracked:'

export const usePageTracking = (customerRef?: CustomerRef) => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!pathname) return

    const query = searchParams.toString()
    const currentUrl = query ? `${pathname}?${query}` : pathname
    const storageKey = `${PAGE_VIEW_PREFIX}${currentUrl}`

    if (typeof window !== 'undefined') {
      if (sessionStorage.getItem(storageKey)) return
      sessionStorage.setItem(storageKey, '1')
    }

    trackPageView(customerRef)
  }, [pathname, searchParams.toString()])
}