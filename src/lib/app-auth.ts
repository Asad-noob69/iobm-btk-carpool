import 'server-only'

import { cookies } from 'next/headers'
import { getPayloadClient } from '@/lib/payload'

const APP_COOKIE = 'app-session'

export async function getCurrentUser() {
  const token = (await cookies()).get(APP_COOKIE)?.value
  if (!token) return null

  const payload = await getPayloadClient()
  const { user } = await payload.auth({
    headers: new Headers({ Authorization: `JWT ${token}` }),
  })

  return user?.collection === 'users' ? user : null
}

export async function setAppSession(token: string) {
  const store = await cookies()
  store.set(APP_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function clearAppSession() {
  ;(await cookies()).delete(APP_COOKIE)
}
