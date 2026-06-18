import { RootState } from '@/redux/store/store'
import { CalendarIcon, Mail, Phone, User, Copy, Check, FileText } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { formatDateTime, maskEmail, getFileName, getDeadlineString } from '@/lib/helper'
import { COLLABORATOR_STATUS } from '@/constants/account.constant'
import { CollaboratorInfoFormValues } from '../type'
import { AffiliateInfo } from '@/interface/auth'
import { useTargetCountdown } from '@/hook/useTargetCountdown'

interface CollaboratorInfoFormProps {
  data: AffiliateInfo | null
}

const CollaboratorInfoForm = ({ data }: CollaboratorInfoFormProps) => {
  const affiliate = useSelector((state: RootState) => state.auth.affiliate)

  const statusCollaborator = (data?.status || affiliate?.status || '').toUpperCase()
  const deadlineDate = data?.approvedAt 
    ? new Date(new Date(data.approvedAt).getTime() + 24 * 60 * 60 * 1000)
    : null

  const timeLeft = useTargetCountdown(deadlineDate, statusCollaborator === COLLABORATOR_STATUS.APPROVED.toUpperCase())

  const form = useForm<CollaboratorInfoFormValues>({
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      createdTime: '',
      reason: '',
    },
  })

  const { reset } = form

  useEffect(() => {
    reset({
      fullName: data?.fullName || '',
      phone: data?.phoneNumber || '',
      email: maskEmail(data.email),
      createdTime: data?.registeredAt ? formatDateTime(data.registeredAt, true) : '',
      reason: data?.rejectReason || '',
    })
  }, [data, reset])

  const [copied, setCopied] = useState(false)

  const handleCopyCode = () => {
    const code = data?.code
    if (code) {
      navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }


  return (
    <Form {...form}>
      <form className="mx-auto w-full max-w-[695px]">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {statusCollaborator === COLLABORATOR_STATUS.APPROVED.toUpperCase() ? (
            <>
              <div className="space-y-2">
                <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                  Affiliate ID
                </label>
                <div className="relative flex items-center">
                  <Input
                    value={data?.code}
                    disabled
                    className="h-10 rounded-[8px] border-[#E5E5E5] pl-3 pr-10 text-[#0A0A0A] disabled:bg-white"
                  />
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737373] hover:text-[#0A0A0A] transition-colors"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-[#389E0D]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                  Số điện thoại
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4">
                    <Phone className="h-4 w-4 text-[#737373]" />
                  </div>
                  <Input
                    value={data?.phoneNumber || ''}
                    disabled
                    className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] disabled:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                  Email CTV
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4">
                    <Mail className="h-4 w-4 text-[#737373]" />
                  </div>
                  <Input
                    value={data?.email || ''}
                    disabled
                    className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] disabled:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                  Ngày duyệt hồ sơ
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4">
                    <CalendarIcon className="h-4 w-4 text-[#737373]" />
                  </div>
                  <Input
                    value={
                      data?.approvedAt
                        ? formatDateTime(data.approvedAt, true).replace(',', '')
                        : ''
                    }
                    disabled
                    className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] disabled:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                  Hợp đồng CTV
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none">
                    <FileText className="h-4 w-4 text-[#737373]" />
                  </div>
                  {data?.contractUrl ? (
                    <a
                      href={data.contractUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center h-10 w-full rounded-[8px] border border-[#E5E5E5] bg-white pl-9 pr-3 text-sm text-[#0A0A0A] hover:border-[#EB5E25] transition-all cursor-pointer"
                    >
                      <span className="truncate">
                        {getFileName(data.contractUrl)}
                      </span>
                    </a>
                  ) : (
                    <Input
                      value="Hop_dong_CTV.pdf"
                      disabled
                      className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] disabled:bg-white"
                    />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                  Hạn xác nhận hợp đồng
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4">
                    <CalendarIcon className="h-4 w-4 text-[#737373]" />
                  </div>
                  <div className="flex items-center h-10 w-full rounded-[8px] border border-[#E5E5E5] bg-white pl-9 pr-3 text-sm text-[#0A0A0A]">
                    <span>{getDeadlineString(data?.approvedAt)}</span>
                    {timeLeft && (
                      <span className="ml-1.5 text-[#EB5E25] font-bold">
                        {timeLeft}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                      Họ và tên
                    </label>
                    <FormControl>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2">
                          <User className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          disabled
                          className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25] disabled:bg-[#F4F4F5]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                      Số điện thoại
                    </label>
                    <FormControl>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2">
                          <Phone className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          disabled
                          className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] 
                          placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25] disabled:bg-[#F4F4F5]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                      Email CTV
                    </label>
                    <FormControl>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2">
                          <Mail className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          disabled
                          className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] 
                          placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25] disabled:bg-[#F4F4F5]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="createdTime"
                render={({ field }) => (
                  <FormItem>
                    <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                      Ngày gửi đăng ký
                    </label>
                    <FormControl>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2">
                          <CalendarIcon className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          disabled
                          className="h-10 rounded-[8px] border-[#E5E5E5] pl-9 text-[#0A0A0A] 
                          placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25] disabled:bg-[#F4F4F5]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {statusCollaborator === COLLABORATOR_STATUS.REJECTED.toUpperCase() && (
                <FormField
                  control={form.control}
                  name="reason"
                  render={({ field }) => (
                    <FormItem className="col-span-1 md:col-span-2">
                      <label className="block h-[14px] text-sm font-medium leading-[14px] text-[#0A0A0A]">
                        Lý do từ chối
                      </label>
                      <FormControl>
                        <Input
                          {...field}
                          disabled
                          className="h-10 rounded-[8px] border-[#E5E5E5] pl-3 text-[#0A0A0A] placeholder:text-[#737373] focus-visible:border-[#EB5E25] focus-visible:ring-[#EB5E25] disabled:bg-[#F4F4F5]"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </>
          )}
        </div>
        {statusCollaborator === COLLABORATOR_STATUS.REJECTED.toUpperCase() && (
          <div className="mt-4 flex justify-center">
            <Link
              href="/affiliate-program/register"
              className="btn-hover-glow shadow-xs flex cursor-pointer items-center justify-center 
              rounded-[8px] bg-[#EB5E25] px-8 py-2.5 text-sm font-medium text-[#FFFFFF] leading-5 transition-all hover:bg-[#d04e1a]"
            >
              Đăng ký lại
            </Link>
          </div>
        )}
      </form>
    </Form>
  )
}

export default CollaboratorInfoForm
