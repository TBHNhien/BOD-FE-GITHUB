import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { LOCALE_COOKIE, USER_TOKEN } from '@/constants/cookies'

import { env } from '@/env.mjs'

import { addLanguageParam } from './helper'

const isSuccessfulResponse = (response: Response) => response.ok

export async function fetchSever(
  url: string,
  options?:
    | RequestInit
    | {
        next: {
          revalidate: 0
        }
      },
  isJsonType: boolean = true
) {
  const cookieStore = await cookies()
  const token = cookieStore.get(USER_TOKEN)
  const locale = cookieStore.get(LOCALE_COOKIE)?.value ?? 'en'
  const myHeaders = new Headers()

  if (isJsonType) {
    myHeaders.append('Content-Type', 'application/json')
  }

  if (token?.value) {
    myHeaders.append('Authorization', `Bearer ${token.value}`)
  }
  const response = await fetch(addLanguageParam(url, locale), {
    headers: myHeaders,
    ...options,
    cache: 'no-cache',
  })

  if (!isSuccessfulResponse(response)) {
    const errorData: any = await response.json()
    console.log('errorData:', errorData)

    if (errorData.error === 'Unauthorized') {
    }

    return errorData
  }

  return await response.json()
}
