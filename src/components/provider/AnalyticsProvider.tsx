'use client'

import { useSelector } from 'react-redux'
import { usePageTracking } from '@/hook/usePageTracking'
import { getCustomerRefFromUser } from '@/lib/analytics/customer-ref'
import { RootState } from '@/redux/store/store'

export default function AnalyticsProvider() {
    const user = useSelector((state: RootState) => state.auth.user)
    const customerRef = getCustomerRefFromUser(user)

    usePageTracking(customerRef)

    return null
}