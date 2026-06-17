import React, { useState } from 'react'
import { Check, Copy, FileText } from 'lucide-react'
import Link from 'next/link'

import { showCustomToast } from '@/components/toast/CustomToast'
import { formatDate } from '@/lib/helper'
import { getStatusLabel } from '../helper'

interface CollaboratorProfileInfoProps {
  data?: any
}

const CollaboratorProfileInfo = ({ data }: CollaboratorProfileInfoProps) => {
  const [copied, setCopied] = useState(false)

  const affiliateId = data?.id || "--"
  const email = data?.email || 'affiliate.quan@gmail.com'
  const referralCode = data?.referralCode || data?.code || 'HUY001'


  const status = data?.status || 'Active'

  const contractName = data?.contractName || 'Hop_dong_CTV_tam_thoi_KH0001.pdf'
  const contractSize = data?.contractSize || '245 KB'
  const contractUrl = data?.contractUrl || '#'

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralCode)
      setCopied(true)
      showCustomToast({
        message: 'Đã sao chép mã giới thiệu thành công!',
        type: 'success',
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      showCustomToast({
        message: 'Sao chép mã thất bại',
        type: 'error',
      })
    }
  }



  return (
    <div className="mt-4 w-full rounded-lg bg-white shadow-md">
      <h3 className="p-4 pb-0 text-base font-bold text-[#0A0A0A]">
        Thông tin CTV
      </h3>
      <div className="mt-4 border-b border-[#E5E5E5]" />

      <div className="flex flex-col gap-4 px-4 py-3 text-sm">
        <div className="flex flex-col md:flex-row md:items-center leading-6">
          <span className="w-full md:w-1/4 text-[#737373]">Affiliate ID</span>
          <span className="flex-1">
            {affiliateId}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center leading-6">
          <span className="w-full text-[#737373] md:w-1/4">
            Email CTV
          </span>
          <div className="flex flex-1 items-center justify-between">
            <span className="">{email}</span>
            <span className="flex shrink-0 select-none items-center rounded bg-[#F6FFED] text-xs px-2 text-[#389E0D]">
              <Check className="h-[14px] w-[14px] mr-0.5" /> Đã xác thực
            </span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center leading-6">
          <span className="w-full font-medium text-[#737373] md:w-1/4">
            Referral Code
          </span>
          <div className="flex flex-1 items-center justify-between gap-4">
            <span className="tracking-wider">
              {referralCode}
            </span>
            <button
              onClick={handleCopy}
              className="rounded p-1 text-[#737373] transition-colors hover:bg-slate-100 hover:text-[#0A0A0A]"
              title="Sao chép mã giới thiệu"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[#389E0D]" />
              ) : (
                <Copy className="h-4 w-4 text-[#0A0A0A]" />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center leading-6">
          <span className="w-full font-medium text-[#737373] md:w-1/4">
            Ngày kích hoạt
          </span>
          <span className="flex-1">
            {formatDate(data.approvedAt)}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center leading-6">
          <span className="w-full font-medium text-[#737373] md:w-1/4">
            Trạng thái
          </span>
          <span className="w-fit shrink-0 rounded bg-[#F6FFED] px-2 text-xs text-[#389E0D]">
            {getStatusLabel(status)}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center leading-6">
          <span className="w-full text-[#737373] md:w-1/4">
            Hợp đồng CTV
          </span>
          <div className="w-full flex-1">
            <Link
              href={contractUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full max-w-lg cursor-pointer items-center gap-3 rounded-lg border border-[#DEE4ED] bg-white p-1"
            >
              <FileText className="h-[18px] w-[18px] text-[#FF4D4F]" />
              <div className="flex min-w-0 flex-col leading-4 text-xs">
                <span className="truncate">
                  {contractName}
                </span>
                <span className="">
                  PDF • {contractSize}
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollaboratorProfileInfo
