import AffiliateContract from '@/views/AffiliateContract/AffiliateContract';
import React, { Suspense } from 'react'

export default function AffiliateContractPage() {
  return (
    <Suspense fallback={<div className="w-full min-h-screen bg-[#FFF8F5]" />}>
      <AffiliateContract/>
    </Suspense>
  )
}

