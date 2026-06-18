'use client'

import HeaderNavigationWrapper from '@/components/HeaderNavigationWrapper'
import PageContainer from '@/components/layout/page-container'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { COLLABORATOR_STATUS } from '@/constants/account.constant'
import { ROUTE_PATHS } from '@/constants/route-paths'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const status = useSelector((state: RootState) => state.auth.affiliate?.status)
  const user = useSelector((state: RootState) => state.auth.user)

  useEffect(() => {
    if (!user) return

    if (status === COLLABORATOR_STATUS.PENDING || status === COLLABORATOR_STATUS.APPROVED) {
      router.replace(ROUTE_PATHS.AFFILIATE_PROGRAM_CONGRATULATIONS)
    } else if (status === COLLABORATOR_STATUS.DRAFT || status === '') {
      router.replace(ROUTE_PATHS.AFFILIATE_PROGRAM_REGISTER)
    }
  }, [status, user, router])

  return (
    <div className="min-h-screen flex flex-col">
      <main className="w-full flex-1">
        <HeaderNavigationWrapper>
          <PageContainer>{children}</PageContainer>
        </HeaderNavigationWrapper>
      </main>
    </div>
  )
}
