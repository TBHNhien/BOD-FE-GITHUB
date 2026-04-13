'use client'

import { appImages, appVideo } from '@/constants/appInfo'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import PhoneInput from 'react-phone-input-2'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

import 'react-phone-input-2/lib/style.css'

import { useTranslations } from 'next-intl'

import { partnerSchema } from '../schema'
import { PartnerFormValues } from '../types'

const PartnerMebiFarm = () => {
  const t = useTranslations('about')

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      fullName: '',
      countryCode: '',
      phone: '',
      email: '',
      message: '',
    },
  })

  return (
    <div className="relative flex min-h-[714px] w-full flex-col md:min-h-[800px]">
      <div className="relative z-20 h-[200px] w-full md:h-[260px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center bottom' }}
        >
          <source src={appVideo.SkyVideo} type="video/mp4" />
        </video>
        <div className="pointer-events-none absolute bottom-0 left-0 z-30 h-[40px] w-full bg-gradient-to-t from-white via-white/10 to-transparent" />
      </div>
      <div className="absolute left-1/2 top-[16px] z-30 flex h-fit w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 transform flex-col gap-4 rounded-[24px] bg-white p-8 md:top-[80px] md:max-w-[600px]">
        <div>
          <h2 className="style-bold text-center text-[30px] font-bold leading-[38px] text-[#FF5F00]">
            {t('label.title_partner')}
          </h2>
          <p className="text-4 text-center font-bold leading-[24px] text-[#1E293B] md:text-[20px] md:leading-[28px]">
            {t('label.sub_title_partner')}
          </p>
        </div>
        <Form {...form}>
          <form className="space-y-4">
            <div className="flex flex-col gap-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder={t('placeholder.full_name')}
                        {...field}
                        className="h-8 rounded-[6px] border border-[#DEE4ED] px-3 placeholder:text-[#94A3B8] focus-visible:border-[#EB5E25] focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col gap-[10px] md:flex-row">
                <div className="flex-1">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Controller
                            name="phone"
                            control={form.control}
                            render={({ field: phoneField }) => (
                              <div className="flex h-8 w-full items-center rounded-[6px] border border-[#DEE4ED] bg-white transition-colors focus-within:border-[#EB5E25]">
                                <PhoneInput
                                  country={'vn'}
                                  preferredCountries={['vn']}
                                  localization={{ vn: 'Việt Nam' }}
                                  specialLabel=""
                                  placeholder={t('placeholder.phone')}
                                  value={phoneField.value}
                                  onChange={phoneField.onChange}
                                  containerStyle={{
                                    width: '100%',
                                    height: '100%',
                                  }}
                                  inputStyle={{
                                    width: '100%',
                                    height: '100%',
                                    fontSize: '14px',
                                    paddingLeft: '64px',
                                    border: 'none',
                                    outline: 'none',
                                    background: 'transparent',
                                  }}
                                  buttonStyle={{
                                    border: 'none',
                                    background: 'transparent',
                                    borderRight: '1px solid #DEE4ED',
                                    borderRadius: '6px 0 0 6px',
                                    height: '100%',
                                    width: '52px',
                                    paddingRight: '8px',
                                    paddingLeft: '4px',
                                  }}
                                  dropdownStyle={{
                                    maxWidth: '263px',
                                    boxShadow:
                                      '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
                                    borderRadius: '6px',
                                    border: '1px solid #DEE4ED',
                                    marginTop: '6px',
                                  }}
                                />
                              </div>
                            )}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="flex-1">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder={t('placeholder.email')}
                            {...field}
                            className="h-8 rounded-[6px] border border-[#E2E2E2] px-3 placeholder:text-[#94A3B8] focus-visible:border-[#EB5E25] focus-visible:ring-0 focus-visible:ring-offset-0"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder={t('placeholder.message')}
                        {...field}
                        className="min-h-[93px] resize-none rounded-[6px] border border-[#E2E2E2] px-[12px] py-[5px] placeholder:text-[#94A3B8] focus-visible:border-[#EB5E25] focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="relative flex h-[65px] w-full max-w-[300px] flex-col justify-center border border-[#E0E0E0] bg-[#FAFAFA] px-3"></div>

              <button
                type="submit"
                className="h-[32px] rounded-[6px] bg-[#EB5E25] px-4 text-sm font-normal text-white"
              >
                {t('button.register_partner')}
              </button>
            </div>
          </form>
        </Form>
      </div>
      <div
        className="relative z-20 flex h-[540px] w-full justify-center bg-cover bg-[52%_top] lg:bg-top"
        style={{
          backgroundImage: `url(${appImages.bgMark.src})`,
        }}
      >
        <div className="absolute left-0 top-0 z-10 h-[50px] w-full bg-gradient-to-b from-white to-transparent" />
      </div>
    </div>
  )
}

export default PartnerMebiFarm
