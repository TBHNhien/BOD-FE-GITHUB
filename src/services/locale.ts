'use server'

import { cookies } from 'next/headers'
import { LOCALE_COOKIE } from '@/constants/cookies'

const defaultLocale = 'en'

export async function getCurrentLocale() {
  const cookieStore = await cookies()
  const locale = cookieStore.get(LOCALE_COOKIE)?.value
  return locale === 'en' || locale === 'vn' || locale === 'de'
    ? locale
    : defaultLocale
}

export async function setLocale(locale: string) {
  const cookieStore = await cookies()
  cookieStore.set(LOCALE_COOKIE, locale)
}
