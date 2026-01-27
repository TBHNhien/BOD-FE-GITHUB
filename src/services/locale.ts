'use server'

import { cookies } from 'next/headers'
import { LOCALE_COOKIE } from '@/constants/cookies'

const defaultLocale = 'en'

export async function getCurrentLocale() {
  return (cookies().get(LOCALE_COOKIE)?.value as string) || defaultLocale
}

export async function setLocale(locale: string) {
  cookies().set(LOCALE_COOKIE, locale)
}
