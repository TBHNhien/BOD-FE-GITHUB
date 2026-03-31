'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { appImages } from '@/constants/appInfo'
import { User } from '@/interface/auth'
import { openChangePassword } from '@/redux/store/slices/auth/authModal.reducer'
import { updateInformation } from '@/redux/store/slices/auth/authSlice.reducer'
import { RootState } from '@/redux/store/store'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Calendar,
  Camera,
  KeyRound,
  Mail,
  Phone,
  User as UserIcon,
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'

import {
  convertDateTimeToDate,
  convertDateToDateTime,
  convertGenderToSex,
  convertSexToGender,
  maskEmail,
  maskPhoneNumber,
} from '@/lib/helper'
import { Button } from '@/components/ui/button'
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { showCustomToast } from '@/components/toast/CustomToast'

import { PersonalInfoForm, personalInfoSchema } from './personalInfoSchema'
import authenticationapi from '@/actions/auth'

const PersonalInformation = () => {
  const dispatch = useDispatch()
  const [isLoading, setIsLoading] = useState(false)
  const [previewAvatar, setPreviewAvatar] = useState<string>('')
  const auth: User = useSelector((state: RootState) => state.auth.user)

  const form = useForm<PersonalInfoForm>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      avatarUrl: auth?.avatar || '',
      fullName: auth?.fullName || '',
      gender: convertSexToGender(auth?.sex),
      birthDate: convertDateTimeToDate(auth?.dateOfBirth),
      email: auth?.email || '',
      password: '************',
    },
  })

  useEffect(() => {
    if (auth) {
      const genderValue = convertSexToGender(auth.sex)
      const birthDateValue = convertDateTimeToDate(auth.dateOfBirth)

      form.reset({
        avatarUrl: auth.avatar || '',
        fullName: auth.fullName || '',
        gender: genderValue,
        birthDate: birthDateValue,
        phone: auth.phone || '',
        email: auth.email || '',
        password: '************',
      })
    }
  }, [auth])

  const onSubmit = async (data: PersonalInfoForm) => {
    try {
      setIsLoading(true)
      const payload = {
        avatar: data.avatarUrl,
        fullName: data.fullName,
        sex: convertGenderToSex(data.gender),
        dateOfBirth: convertDateToDateTime(data.birthDate),
        email: data.email,
        phone: data.phone,
      }

      const result = await authenticationapi.updateProfile(payload)

      const updatedUser = {
        code: result.userCode,
        avatar: result.avatar,
        fullName: result.fullName,
        sex: result.sex,
        phone: result.phone,
        email: result.email,
        userName: result.userName,
        dateOfBirth: result.dateOfBirth,
        isActivated: result.isActivated,
        defaultAddress: auth?.defaultAddress,
        defaultPaymentMethod: auth?.defaultPaymentMethod,
        rank: result.rank,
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
        message:
          error.message || 'Có lỗi xảy ra khi cập nhật thông tin cá nhân',
        type: 'error',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUploadAvatar = async (file: File) => {
    try {
      const response = await authenticationapi.uploadAvatar(file)
      if (response && response.length > 0) {
        const avatarUrl = `${process.env.NEXT_PUBLIC_FILE_URL}/${response[0]}`
        setPreviewAvatar(avatarUrl)
        form.setValue('avatarUrl', avatarUrl, { shouldDirty: true })
      }
    } catch (error) {
      showCustomToast({
        message: error.message || 'Có lỗi xảy ra khi chọn ảnh đại diện',
        type: 'error',
      })
    }
  }

  const handleVerifyEmail = () => {
    console.log('Verify email clicked')
  }

  const handleShowModalChangePassWord = () => {
    dispatch(openChangePassword())
  }

  return (
    <div className="flex flex-col items-center rounded-md bg-white">
      <div className="flex w-full p-4">
        <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6 ">
          Thông tin cá nhân
        </h2>
      </div>

      <hr className="h-[1px] w-full bg-[#E5E5E5]" />

      <div className="flex w-full flex-col gap-6 px-4 py-4 md:w-[450px] md:px-0">
        <div className="flex justify-center">
          <div className="relative">
            <div className="relative h-[80px] w-[80px] overflow-hidden rounded-full border border-[#FDDDC9] shadow-sm">
              <Image
                src={previewAvatar || auth?.avatar || appImages.userDefault.src}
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
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    handleUploadAvatar(file)
                  }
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
                  <FormLabel className=" text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Họ và tên
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2">
                        <UserIcon className="h-4 w-4 text-[#737373]" />
                      </div>
                      <Input
                        {...field}
                        placeholder="Tên khách hàng"
                        className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 pl-10 font-nunito text-sm placeholder:text-[#A3A3A3] focus-visible:border-[#EB5E25] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB5E25]"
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
                    <FormLabel className=" text-sm font-medium leading-[100%] text-[#0A0A0A]">
                      Giới tính
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-9 rounded-lg border-[#E5E5E5] font-nunito text-sm text-[#737373] focus:border-[#EB5E25] focus:ring-1 focus:ring-[#EB5E25]">
                          <SelectValue placeholder="Giới tính" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="male">Nam</SelectItem>
                        <SelectItem value="female">Nữ</SelectItem>
                        <SelectItem value="other">Khác</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="birthDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col gap-2 space-y-0">
                    <FormLabel className=" text-sm font-medium leading-[100%] text-[#0A0A0A]">
                      Ngày sinh
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2">
                          <Calendar className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          type="date"
                          max={new Date().toISOString().split('T')[0]}
                          placeholder="Ngày/Tháng/Năm"
                          className="flex h-9 w-full rounded-lg border border-[#E5E5E5] bg-white px-4 py-2 pl-10 font-nunito text-sm placeholder:text-[#A3A3A3] focus-visible:border-[#EB5E25] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB5E25]"
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2 space-y-0">
                  <FormLabel className=" text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Số điện thoại
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2">
                        <Phone className="h-4 w-4 text-[#737373]" />
                      </div>
                      <Input
                        {...field}
                        disabled
                        value={maskPhoneNumber(field.value)}
                        className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 font-nunito text-sm text-[#737373] placeholder:text-[#A3A3A3] disabled:cursor-not-allowed"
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
                <FormItem className="flex flex-col gap-2 space-y-0">
                  <FormLabel className="text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Email
                  </FormLabel>
                  <div className="flex items-center gap-3 ">
                    <FormControl>
                      <div className="relative flex-1">
                        <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2">
                          <Mail className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          type="email"
                          value={maskEmail(field.value)}
                          disabled
                          placeholder="khachhang@gmail.com"
                          className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 text-sm placeholder:text-[#A3A3A3] focus-visible:border-[#EB5E25] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB5E25]"
                        />
                      </div>
                    </FormControl>
                    {/* <button
                      type="button"
                      onClick={handleVerifyEmail}
                      className="whitespace-nowrap font-nunito text-sm font-normal text-[#EB5E25] hover:underline"
                    >
                      Xác minh ngay
                    </button> */}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="flex flex-col gap-2 space-y-0">
                  <FormLabel className=" text-sm font-medium leading-[100%] text-[#0A0A0A]">
                    Mật khẩu
                  </FormLabel>
                  <div className="flex items-center gap-3">
                    <FormControl>
                      <div className="relative flex-1">
                        <div className="absolute left-3 top-1/2 z-10 -translate-y-1/2">
                          <KeyRound className="h-4 w-4 text-[#737373]" />
                        </div>
                        <Input
                          {...field}
                          disabled
                          type="password"
                          placeholder="***********"
                          className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 font-nunito text-sm text-[#737373] placeholder:text-[#A3A3A3] disabled:cursor-not-allowed"
                        />
                      </div>
                    </FormControl>
                    <button
                      type="button"
                      onClick={handleShowModalChangePassWord}
                      className="whitespace-nowrap font-nunito text-sm font-normal text-[#EB5E25] hover:underline"
                    >
                      Đổi mật khẩu
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-center">
              <Button
                type="submit"
                className="h-10 w-full cursor-pointer rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white hover:bg-[#d44c1a] md:w-fit"
                disabled={!form.formState.isDirty || isLoading}
              >
                {isLoading ? 'Đang lưu...' : 'Lưu thay đổi'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default PersonalInformation
