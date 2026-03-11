'use client'

import { appImages } from '@/constants/appInfo'
import { User } from '@/interface/auth'
import { RootState } from '@/redux/store/store'
import { useBreadcrumbStore } from '@/zustand/breadcrumb/store'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    Calendar,
    Camera,
    Key,
    Mail,
    Phone,
    User as UserIcon,
} from 'lucide-react'
import Image from 'next/image'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'

import Breadcrumb from '@/components/layout/breadcrumb'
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

import {
    PersonalInfoForm,
    personalInfoSchema,
} from './PersonalInfoSchema'

const PersonalInformation = () => {
  const setCrumb = useBreadcrumbStore((state) => state.setCrumb)
  const auth: User = useSelector((state: RootState) => state.auth.user)
  const form = useForm<PersonalInfoForm>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      fullName: auth?.fullName || '',
      gender: auth?.sex as "male" | "female" | "other",
      birthDate: auth?.dateOfBirth || '',
      phone: auth?.phone || '',
      email: auth?.email || '',
      password: '',
    },
  })

  useEffect(() => {
    setCrumb({
      name: 'Thông tin cá nhân',
      pathname: '/account',
    })
  }, [setCrumb])

  const onSubmit = (data: PersonalInfoForm) => {
    console.log('Form data:', data)
  }

  const handleVerifyEmail = () => {
    console.log('Verify email clicked')
  }

  const handleChangePassword = () => {
    console.log('Change password clicked')
  }

  return (
    <div className="w-full bg-[#FFF8F5] p-4">
      <div className="container-page flex flex-col gap-3 !px-0">
        <Breadcrumb />
        <div className="flex w-full gap-6">
          <div className="hidden h-[580px] w-[256px] rounded-lg border border-red-800 p-4 md:block">

          </div>

          <div className="flex h-fit flex-1 flex-col items-center rounded-md bg-white ">
            <div className="flex w-full p-4">
              <h2 className="font-nunito text-sm font-bold leading-5 text-[#0A0A0A] md:text-base md:leading-6 ">
                Thông tin cá nhân
              </h2>
            </div>

            <hr className="h-[1px] w-full bg-[#E5E5E5]" />

            <div className="flex w-full flex-col gap-6 pt-4 md:w-[450px] md:px-0 md:py-4">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="relative h-[80px] w-[80px] overflow-hidden rounded-full border border-[#FDDDC9] shadow-sm">
                    <Image
                      src={auth?.avatar || appImages.userDefault.src}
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
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="h-9 rounded-lg border-[#E5E5E5] font-nunito text-sm focus:border-[#EB5E25] focus:ring-1 focus:ring-[#EB5E25]">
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
                                placeholder="khachhang@gmail.com"
                                className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 text-sm placeholder:text-[#A3A3A3] focus-visible:border-[#EB5E25] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#EB5E25]"
                              />
                            </div>
                          </FormControl>
                          <button
                            type="button"
                            onClick={handleVerifyEmail}
                            className="whitespace-nowrap font-nunito text-sm font-normal text-[#EB5E25] hover:underline"
                          >
                            Xác minh ngay
                          </button>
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
                                <Key className="h-4 w-4 text-[#737373]" />
                              </div>
                              <Input
                                {...field}
                                type="password"
                                className="flex h-10 w-full rounded-lg border border-[#E5E5E5] bg-[#F4F4F5] px-4 py-2 pl-10 font-nunito text-sm text-[#737373] placeholder:text-[#A3A3A3] disabled:cursor-not-allowed"
                              />
                            </div>
                          </FormControl>
                          <button
                            type="button"
                            onClick={handleChangePassword}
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
                      className="w-full md:w-fit h-10 rounded-lg bg-[#EB5E25] px-4 py-2 text-sm font-medium text-white hover:bg-[#d44c1a] cursor-pointer"
                      disabled
                    >
                      Lưu thay đổi
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalInformation
