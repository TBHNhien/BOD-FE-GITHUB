'use client'

import { showCustomToast } from '@/components/toast/CustomToast'
import { Button } from '@/components/ui/button'
import { Calendar as ShadcnCalendar } from '@/components/ui/calendar'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { appImages } from '@/constants/appInfo'
import { User } from '@/interface/auth'
import {
  checkIsGoogleUser,
  convertDateTimeToDate,
  convertDateToDateTime,
  convertGenderToSex,
  convertSexToGender,
  maskEmail,
  maskPhoneNumber,
} from '@/lib/helper'
import { cn } from '@/lib/utils'
import { openChangePassword, openVerifyPhone } from '@/redux/store/slices/auth/authModal.reducer'
import { updateInformation } from '@/redux/store/slices/auth/authSlice.reducer'
import { RootState } from '@/redux/store/store'
import { usePhoneConfirmed } from '@/hook/usePhoneConfirmed'
import { zodResolver } from '@hookform/resolvers/zod'
import { format, isValid, parse } from 'date-fns'
import { vi } from 'date-fns/locale'
import {
  CalendarIcon,
  Camera,
  KeyRound,
  Mail,
  Phone,
  User as UserIcon,
} from 'lucide-react'
import Image from 'next/image'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'

import authenticationapi from '@/actions/auth'
import { PersonalInfoForm, personalInfoSchema } from './personalInfoSchema'
import { UpdateProfilePayload } from '../types/profile'

const ALLOWED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
]

const MAX_IMAGE_SIZE = 5 * 1024 * 1024 
const MIN_BIRTH_DATE = new Date('1900-01-01')

const PersonalInformation = () => {
  const dispatch = useDispatch()
  const auth: User = useSelector((state: RootState) => state.auth.user)
  const isPhoneConfirmed = usePhoneConfirmed()
  
  const isGoogleUser = useMemo(() => checkIsGoogleUser(auth), [auth])
  

  const [previewAvatar, setPreviewAvatar] = useState('')
  const [isUploadingAvatar, setIsUploadingAvatar] = useState(false)
  const [month, setMonth] = useState<Date>(new Date());
  const defaultValues = useMemo<PersonalInfoForm>(
    () => ({
      avatarUrl: auth?.avatar || '',
      fullName: auth?.fullName || '',
      gender: convertSexToGender(auth?.sex),
      birthDate: convertDateTimeToDate(auth?.dateOfBirth),
      phone: auth?.phone || '',
      email: auth?.email || '',
      password: '************',
    }),
    [auth]
  )

  const form = useForm<PersonalInfoForm>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues,
  })

  useEffect(() => {
    form.reset(defaultValues)
  }, [defaultValues, form])

  const getParsedBirthDate = useCallback((value?: string) => {
    if (!value) return undefined
    const parsedDate = parse(value, 'yyyy-MM-dd', new Date())
    return isValid(parsedDate) ? parsedDate : undefined
  }, [])

  useEffect(() => {
    const parsedDate = getParsedBirthDate(form.getValues('birthDate'));
    if (parsedDate) {
      setMonth(parsedDate);
    }
  }, [auth?.dateOfBirth, getParsedBirthDate, form]);

  const getErrorMessage = useCallback((error: unknown, fallback: string) => {
    return error instanceof Error ? error.message : fallback
  }, [])

  const handleUploadAvatar = useCallback(
    async (file: File) => {
      try {
        if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
          showCustomToast({
            message: 'Chỉ chấp nhận file PNG, JPG, JPEG, WEBP',
            type: 'error',
          })
          return
        }

        if (file.size > MAX_IMAGE_SIZE) {
          showCustomToast({
            message: 'Kích thước ảnh tối đa là 5MB',
            type: 'error',
          })
          return
        }

        setIsUploadingAvatar(true)

        const response = await authenticationapi.uploadAvatar(file)

        if (response?.length) {
          const avatarUrl = `${process.env.NEXT_PUBLIC_FILE_URL}/${response[0]}`
          setPreviewAvatar(avatarUrl)
          form.setValue('avatarUrl', avatarUrl, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
      } catch (error) {
        showCustomToast({
          message: getErrorMessage(error, 'Có lỗi xảy ra khi chọn ảnh đại diện'),
          type: 'error',
        })
      } finally {
        setIsUploadingAvatar(false)
      }
    },
    [form, getErrorMessage]
  )

  const handleShowModalChangePassword = useCallback(() => {
    dispatch(openChangePassword())
  }, [dispatch])

  const onSubmit = useCallback(
    async (data: PersonalInfoForm) => {
      if (!isPhoneConfirmed) {
        dispatch(openVerifyPhone())
        return
      }
      try {
        const payload: UpdateProfilePayload = {
          avatar: data.avatarUrl,
          fullName: data.fullName,
          sex: convertGenderToSex(data.gender),
          dateOfBirth: convertDateToDateTime(data.birthDate),
          phone: data.phone,
          email: data.email,
        }


        const result = await authenticationapi.updateProfile(payload)

        const updatedUser = {
          ...auth,
          avatar: result.avatar,
          fullName: result.fullName,
          sex: result.sex,
          phone: result.phone,
          email: result.email,
          dateOfBirth: result.dateOfBirth,
        }

        dispatch(updateInformation(updatedUser))
        form.reset(data)
        setPreviewAvatar('')

        showCustomToast({
          message: 'Cập nhật thông tin cá nhân thành công',
          type: 'success',
        })
      } catch (error) {
        showCustomToast({
          message: getErrorMessage(
            error,
            'Có lỗi xảy ra khi cập nhật thông tin cá nhân'
          ),
          type: 'error',
        })
      }
    },
    [auth?.defaultAddress, auth?.defaultPaymentMethod, dispatch, form, getErrorMessage, isPhoneConfirmed]
  )

  const avatarSrc = previewAvatar || auth?.avatar || appImages.userDefault.src
  const isSubmitting = form.formState.isSubmitting
  const isDisabled = !form.formState.isDirty || isSubmitting || isUploadingAvatar

  return (
    <div className="flex flex-col items-center rounded-md bg-white">
      <div className="flex w-full p-4">
        <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6">
          Thông tin cá nhân
        </h2>
      </div>

      <hr className="h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex w-full flex-col gap-6 px-4 py-4 md:w-[450px] md:px-0">
        <div className="flex justify-center">
          <div className="relative">
            <div className="relative h-[80px] w-[80px] overflow-hidden rounded-full border border-[#FDDDC9] shadow-sm">
              <Image
                src={avatarSrc}
                alt="Avatar"
                fill
                className="object-cover"
              />
            </div>

            <label
              htmlFor="avatar-upload"
              className="absolute bottom-0 right-0 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white"
            >
              <Camera className="h-4 w-4 text-[#EB5E25]" />
              <input
                id="avatar-upload"
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                className="hidden"
                disabled={isUploadingAvatar}
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    handleUploadAvatar(file)
                  }
                  e.currentTarget.value = ''
                }}
              />
            </label>
          </div>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2 space-y-0">
                  <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Họ và tên
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#737373]">
                        <UserIcon className="h-4 w-4" />
                      </div>
                      <Input
                        {...field}
                        placeholder="Tên khách hàng"
                        className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 pl-10 text-sm placeholder:text-[#A3A3A3] focus-visible:border-[#EB5E25] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB5E25]"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem className="flex flex-col gap-2 space-y-0">
                    <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                      Giới tính
                    </FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="h-10 rounded-lg border-[#E5E5E5] text-sm text-[#737373] focus:border-[#EB5E25] focus:ring-1 focus:ring-[#EB5E25]
                        focus:ring-offset-0 focus:outline-none">
                          <SelectValue placeholder="Giới tính" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem
                          value="male"
                          className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                        >
                          Nam
                        </SelectItem>
                        <SelectItem
                          value="female"
                          className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                        >
                          Nữ
                        </SelectItem>
                        <SelectItem
                          value="other"
                          className="cursor-pointer focus:bg-[#FFF8F5] focus:text-[#0A0A0A]"
                        >
                          Khác
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="birthDate"
                render={({ field }) => {
                  const selectedDate = getParsedBirthDate(field.value)

                  return (
                    <FormItem className="flex flex-col gap-2 space-y-0">
                      <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                        Ngày sinh
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <button
                              type="button"
                              className={cn(
                                'flex h-10 w-full items-center justify-between rounded-lg border border-[#E5E5E5] bg-white px-4 text-left text-sm shadow-none outline-none transition-colors',
                                'focus-visible:border-[#EB5E25] focus-visible:ring-1 focus-visible:ring-[#EB5E25]',
                                !field.value && 'text-[#A3A3A3]'
                              )}
                            >
                              <div className="flex items-center gap-3">
                                <CalendarIcon className="h-5 w-5 text-[#737373]" />
                                <span>
                                  {selectedDate ? (
                                      !form.formState.dirtyFields.birthDate 
                                      ? `**/**/${format(selectedDate, 'yyyy')}` 
                                      : format(selectedDate, 'dd/MM/yyyy')
                                  ) : (
                                    'Ngày/Tháng/Năm'
                                  )}
                                </span>
                              </div>
                            </button>
                          </FormControl>
                        </PopoverTrigger>

                        <PopoverContent
                          className="w-auto rounded-lg border border-[#E5E5E5] p-0"
                          align="start"
                        >
                          <ShadcnCalendar
                            mode="single"
                            locale={vi}
                            selected={selectedDate}
                            onSelect={(date) =>
                              field.onChange(
                                date ? format(date, 'yyyy-MM-dd') : ''
                              )
                            }
                            month={month}
                            onMonthChange={setMonth}
                            disabled={(date) =>
                              date > new Date() || date < MIN_BIRTH_DATE
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )
                }}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2 space-y-0">
                  <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Số điện thoại
                  </FormLabel>
                  <div className="flex items-center gap-3">
                    <FormControl>
                      <div className="relative flex-1">
                        <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#737373]">
                          <Phone className="h-4 w-4" />
                        </div>
                        <Input
                          value={maskPhoneNumber(field.value)}
                          disabled
                          placeholder="Chưa liên kết số điện thoại"
                          className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 text-sm text-[#737373] placeholder:text-[#A3A3A3] disabled:cursor-not-allowed"
                        />
                      </div>
                    </FormControl>
                    {!field.value && (
                      <button
                        type="button"
                        onClick={() => dispatch(openVerifyPhone())}
                        className="whitespace-nowrap text-sm font-normal text-[#EB5E25] hover:underline"
                      >
                        Liên kết ngay
                      </button>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2 space-y-0">
                  <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Email
                  </FormLabel>
                  <div className="flex items-center gap-3">
                    <FormControl>
                      <div className="relative flex-1">
                        <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#737373]">
                          <Mail className="h-4 w-4" />
                        </div>
                        <Input
                          {...field}
                          value={isGoogleUser ? maskEmail(field.value) : field.value}
                          type="email"
                          disabled={isGoogleUser}
                          placeholder="Nhập email của bạn"
                          className={cn(
                            "flex h-10 w-full rounded-lg border border-[#E5E5E5] px-4 py-2 pl-10 text-sm placeholder:text-[#A3A3A3] focus-visible:border-[#EB5E25] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB5E25]",
                            isGoogleUser ? "bg-[#F4F4F5] text-[#737373] cursor-not-allowed" : "bg-white"
                          )}
                        />
                      </div>
                    </FormControl>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {auth?.isHavePassword && (
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="flex flex-col gap-2 space-y-0">
                    <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                      Mật khẩu
                    </FormLabel>
                    <div className="flex items-center gap-3">
                      <FormControl>
                        <div className="relative flex-1">
                          <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2 text-[#737373]">
                            <KeyRound className="h-4 w-4" />
                          </div>
                          <Input
                            {...field}
                            disabled
                            type="password"
                            placeholder="***********"
                            className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 text-sm text-[#737373] placeholder:text-[#A3A3A3] disabled:cursor-not-allowed"
                          />
                        </div>
                      </FormControl>

                      <button
                        type="button"
                        onClick={handleShowModalChangePassword}
                        className="whitespace-nowrap text-sm font-normal text-[#EB5E25] hover:underline"
                      >
                        Đổi mật khẩu
                      </button>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <div className="flex justify-center">
              <Button
                type="submit"
                className="h-10 w-full rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white hover:bg-[#d44c1a] disabled:cursor-not-allowed disabled:opacity-60 md:w-fit"
                disabled={isDisabled}
              >
                {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default PersonalInformation