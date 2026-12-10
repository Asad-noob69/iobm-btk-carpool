import { redirect } from 'next/navigation'
import { ComplaintForm } from '@/components/complaint-form'
import { MemberShell } from '@/components/member-shell'
import { getCurrentUser } from '@/lib/app-auth'

export default async function NewComplaintPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return (
    <MemberShell name={user.fullName}>
      <div className="mb-8 max-w-2xl">
        <p className="eyebrow">Community safety</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">
          Report a concern privately
        </h1>
        <p className="mt-3 leading-7 text-slate-500">
          Share what happened so an authorized administrator can investigate and respond
          appropriately.
        </p>
      </div>
      <ComplaintForm />
      <div className="h-16 lg:hidden" />
    </MemberShell>
  )
}
