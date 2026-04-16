'use client'

import { appImages, appVideo } from '@/constants/appInfo'
import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import PhoneInput from 'react-phone-input-2'
import { Loader2 } from 'lucide-react'
import { useMemo, useState } from 'react'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import SuccessModal from '@/components/modal/SuccessModal'

import 'react-phone-input-2/lib/style.css'

import { useLocale, useTranslations } from 'next-intl'

import { createPartnerSchema } from '../schema'
import { PartnerFormValues } from '../types'
import { submitPartnerForm } from '../service/partner.service'
import { showCustomToast } from '@/components/toast/CustomToast'

const PartnerFormSection = () => {
  const t = useTranslations('about')
  const [successOpen, setSuccessOpen] = useState(false)

  const partnerSchema = useMemo(
    () =>
      createPartnerSchema({
        nameMin: t('partner_errors.full_name_min'),
        nameMax: t('partner_errors.full_name_max'),
        countryCode: t('partner_errors.country_code'),
        countryCodeInvalid: t('partner_errors.country_code_invalid'),
        phoneRequired: t('partner_errors.phone_required'),
        phoneDigitsOnly: t('partner_errors.phone_digits_only'),
        phoneInvalid: t('partner_errors.phone_invalid'),
        emailRequired: t('partner_errors.email_required'),
        emailInvalid: t('partner_errors.email_invalid'),
        emailMax: t('partner_errors.email_max'),
        messageMax: t('partner_errors.message_max'),
      }),
    [t],
  )

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      name: '',
      countryCode: 'vn',
      phone: '',
      email: '',
      message: '',
    },
  })

  const { isSubmitting } = form.formState

  const handleSubmit = async (values: PartnerFormValues) => {

    try {
      await submitPartnerForm(values)

      setSuccessOpen(true)
      form.reset({
        name: '',
        countryCode: 'vn',
        phone: '',
        email: '',
        message: '',
      })
    } catch {
      showCustomToast({
        message: t('partner_errors.toast_submit_failed'),
        type: 'error',
      })
    }
  }

  const handleCloseSuccess = () => {
    setSuccessOpen(false)
  }

  return (
    <div className="absolute left-1/2 top-[16px] z-30 flex h-fit w-[calc(100%-32px)] max-w-[400px] -translate-x-1/2 transform flex-col gap-4 rounded-[24px] bg-white p-8 md:top-[80px] md:max-w-[600px]">
      <SuccessModal
        open={successOpen}
        onClose={handleCloseSuccess}
        title={t('partner_success.title')}
        subTitle={t('partner_success.subtitle')}
        textButton={t('button.partner_close')}
        widthIcon={50}
        heightIcon={50}
      />
      <div className="relative">
        {isSubmitting && (
          <div
            className="absolute inset-0 z-20 flex items-center justify-center rounded-[24px] bg-white/75"
            aria-busy="true"
            aria-live="polite"
          >
            <Loader2
              className="h-9 w-9 animate-spin text-[#EB5E25]"
              aria-hidden
            />
          </div>
        )}
        <div>
          <h2 className="style-bold text-center text-[30px] font-bold leading-[38px] text-[#FF5F00]">
            {t('label.title_partner')}
          </h2>
          <p className="text-4 text-center font-bold leading-[24px] text-[#1E293B] md:text-[20px] md:leading-[28px]">
            {t('label.sub_title_partner')}
          </p>
        </div>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4 mt-3"
          >
            <div className="flex flex-col gap-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder={t('placeholder.full_name')}
                        {...field}
                        disabled={isSubmitting}
                        autoComplete="name"
                        className="h-8 rounded-[6px] border border-[#DEE4ED] px-3 placeholder:text-[#94A3B8] focus-visible:border-[#EB5E25] focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60"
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
                    render={() => (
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
                                  disabled={isSubmitting}
                                  onChange={(value, data) => {
                                    phoneField.onChange(value)
                                    const code =
                                      data &&
                                      'countryCode' in data &&
                                      typeof data.countryCode === 'string'
                                        ? data.countryCode
                                        : 'vn'
                                    form.setValue(
                                      'countryCode',
                                      code.toLowerCase(),
                                      { shouldValidate: true },
                                    )
                                  }}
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
                            disabled={isSubmitting}
                            autoComplete="email"
                            className="h-8 rounded-[6px] border border-[#E2E2E2] px-3 placeholder:text-[#94A3B8] focus-visible:border-[#EB5E25] focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60"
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
                        disabled={isSubmitting}
                        className="min-h-[93px] resize-none rounded-[6px] border border-[#E2E2E2] px-[12px] py-[5px] placeholder:text-[#94A3B8] focus-visible:border-[#EB5E25] focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-[32px] min-w-[120px] items-center justify-center gap-2 rounded-[6px] bg-[#EB5E25] px-4 text-sm font-normal text-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 shrink-0 animate-spin"
                      aria-hidden
                    />
                    <span>{t('button.partner_submitting')}</span>
                  </>
                ) : (
                  <span>{t('button.register_partner')}</span>
                )}
              </button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}

const PartnerMebiFarm = () => {
  const locale = useLocale()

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
      <PartnerFormSection key={locale} />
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
