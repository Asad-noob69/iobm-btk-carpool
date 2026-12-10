import { redirect } from 'next/navigation'
import { VerificationForm } from '@/components/verification-form'
import { MemberShell } from '@/components/member-shell'
import { getCurrentUser } from '@/lib/app-auth'

export default async function VerificationPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  if (user.membershipStatus && user.membershipStatus !== 'incomplete') redirect('/dashboard')

  return (
    <MemberShell name={user.fullName}>
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Verification profile</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
          Complete your application
        </h1>
        <p className="mt-3 leading-7 text-slate-500">
          We only collect information needed to confirm your eligibility and commute context.
        </p>
      </div>
      <VerificationForm />
    </MemberShell>
  )
}
