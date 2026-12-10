'use server'

import { redirect } from 'next/navigation'
import { clearAppSession, getCurrentUser, setAppSession } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

export type ActionState = { error?: string; success?: string }

const text = (data: FormData, key: string) => String(data.get(key) ?? '').trim()

export async function registerAction(_: ActionState, data: FormData): Promise<ActionState> {
  const fullName = text(data, 'fullName')
  const email = text(data, 'email').toLowerCase()
  const mobile = text(data, 'mobile')
  const password = text(data, 'password')
  const confirmPassword = text(data, 'confirmPassword')

  if (!fullName || !email || !mobile || password.length < 8) {
    return { error: 'Complete all fields. Passwords must be at least 8 characters.' }
  }
  if (password !== confirmPassword) return { error: 'Passwords do not match.' }

  try {
    const payload = await getPayloadClient()
    await payload.create({
      collection: 'users',
      data: { fullName, email, mobile, password },
      overrideAccess: false,
    })
    const login = await payload.login({ collection: 'users', data: { email, password } })
    if (!login.token) return { error: 'Account created, but sign-in could not be completed.' }
    await setAppSession(login.token)
  } catch {
    return { error: 'An account with these details may already exist. Try signing in.' }
  }
  redirect('/verification')
}

export async function loginAction(_: ActionState, data: FormData): Promise<ActionState> {
  const identifier = text(data, 'identifier').toLowerCase()
  const password = text(data, 'password')
  if (!identifier || !password) return { error: 'Enter your email and password.' }

  try {
    const payload = await getPayloadClient()
    let email = identifier
    if (!identifier.includes('@')) {
      const users = await payload.find({
        collection: 'users',
        overrideAccess: true,
        where: { mobile: { equals: identifier } },
        limit: 1,
      })
      email = users.docs[0]?.email ?? ''
    }
    if (!email) return { error: 'Incorrect email, mobile number, or password.' }
    const login = await payload.login({ collection: 'users', data: { email, password } })
    if (!login.token) return { error: 'Sign-in could not be completed.' }
    await setAppSession(login.token)
  } catch {
    return { error: 'Incorrect email, mobile number, or password.' }
  }
  redirect('/dashboard')
}

export async function logoutAction() {
  await clearAppSession()
  redirect('/')
}

export async function submitApplicationAction(
  _: ActionState,
  data: FormData,
): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session expired. Please sign in again.' }

  const required = [
    'residentialArea',
    'category',
    'organization',
    'departmentOrTitle',
    'startingArea',
    'destination',
    'days',
    'timings',
    'preference',
  ]
  if (required.some((key) => !text(data, key))) return { error: 'Complete all required fields.' }
  if (
    !data.get('guidelinesAccepted') ||
    !data.get('verificationConsent') ||
    !data.get('privacyConsent')
  ) {
    return { error: 'All consent statements are required.' }
  }

  const document = data.get('verificationDocument')
  if (!(document instanceof File) || !document.size)
    return { error: 'Upload your verification document.' }
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
  if (!allowedTypes.includes(document.type) || document.size > 5 * 1024 * 1024) {
    return { error: 'Use a JPG, PNG, WebP, or PDF file up to 5 MB.' }
  }

  try {
    const payload = await getPayloadClient()
    const existing = await payload.find({
      collection: 'member-applications',
      where: { owner: { equals: user.id } },
      limit: 1,
      depth: 0,
      user,
      overrideAccess: false,
    })
    const previous = existing.docs[0]
    if (previous && previous.status !== 'additional-info') {
      return { error: 'Your application is already submitted. Check its status on your dashboard.' }
    }

    const upload = await payload.create({
      collection: 'secure-files',
      data: { label: `${user.fullName} verification`, purpose: 'verification', owner: user.id },
      file: {
        data: Buffer.from(await document.arrayBuffer()),
        mimetype: document.type,
        name: document.name,
        size: document.size,
      },
      user,
      overrideAccess: false,
    })

    const details = {
      residentialArea: text(data, 'residentialArea'),
      category: text(data, 'category') as 'student',
      affiliation: {
        organization: text(data, 'organization'),
        departmentOrTitle: text(data, 'departmentOrTitle'),
        identityNumber: text(data, 'identityNumber'),
        verificationDocument: upload.id,
      },
      commute: {
        startingArea: text(data, 'startingArea'),
        destination: text(data, 'destination'),
        days: text(data, 'days'),
        timings: text(data, 'timings'),
        preference: text(data, 'preference') as 'both',
      },
    }

    if (previous) {
      // The administrators asked for more information: replace the details and
      // send the application back into the review queue.
      await payload.update({
        collection: 'member-applications',
        id: previous.id,
        data: details,
        user,
        overrideAccess: false,
      })
      await payload.update({
        collection: 'member-applications',
        id: previous.id,
        data: { status: 'submitted', adminMessage: '' },
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'member-applications',
        data: {
          referenceNumber: 'pending',
          owner: user.id,
          applicantName: user.fullName,
          contactNumber: user.mobile,
          emailAddress: user.email,
          ...details,
          guidelinesAccepted: true,
          verificationConsent: true,
          privacyConsent: true,
          status: 'submitted',
        },
        user,
        overrideAccess: false,
      })
    }
  } catch {
    return { error: 'We could not submit your application. Check the form and try again.' }
  }
  redirect('/dashboard?submitted=1')
}

export async function submitComplaintAction(_: ActionState, data: FormData): Promise<ActionState> {
  const user = await getCurrentUser()
  if (!user) return { error: 'Your session expired. Please sign in again.' }
  const category = text(data, 'category')
  const incidentDate = text(data, 'incidentDate')
  const description = text(data, 'description')
  if (!category || !incidentDate || description.length < 20) {
    return {
      error: 'Choose a category, add the incident date, and provide at least 20 characters.',
    }
  }

  try {
    const payload = await getPayloadClient()
    let evidence: string | undefined
    const file = data.get('evidence')
    if (file instanceof File && file.size) {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
      if (!allowedTypes.includes(file.type) || file.size > 5 * 1024 * 1024)
        return { error: 'Evidence must be an image or PDF up to 5 MB.' }
      const upload = await payload.create({
        collection: 'secure-files',
        data: {
          label: 'Confidential complaint evidence',
          purpose: 'complaint-evidence',
          owner: user.id,
        },
        file: {
          data: Buffer.from(await file.arrayBuffer()),
          mimetype: file.type,
          name: file.name,
          size: file.size,
        },
        user,
        overrideAccess: false,
      })
      evidence = upload.id
    }
    await payload.create({
      collection: 'complaints',
      data: {
        referenceNumber: 'pending',
        owner: user.id,
        category: category as 'other',
        reportedPerson: text(data, 'reportedPerson'),
        incidentDate,
        description,
        evidence,
        status: 'submitted',
      },
      user,
      overrideAccess: false,
    })
  } catch {
    return { error: 'Your complaint could not be submitted. Please try again.' }
  }
  return { success: 'Your confidential complaint has been submitted.' }
}
