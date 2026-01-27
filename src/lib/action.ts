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
  const token = cookies().get(USER_TOKEN)
  const locale = cookies().get(LOCALE_COOKIE) ?? 'en'
  const myHeaders = new Headers()

  if (isJsonType) {
    myHeaders.append('Content-Type', 'application/json')
  }

  if (token?.value) {
    myHeaders.append('Authorization', `Bearer ${token.value}`)
  }
  const response = await fetch(addLanguageParam(url, locale.toString()), {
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
