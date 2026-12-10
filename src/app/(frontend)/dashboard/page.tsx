import Link from 'next/link'
import { redirect } from 'next/navigation'
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileCheck2,
  Info,
  MapPin,
  MessageSquareWarning,
  Scale,
} from 'lucide-react'
import { MemberShell } from '@/components/member-shell'
import { getCurrentUser } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'

const statusInfo: Record<string, { label: string; description: string; tone: string }> = {
  incomplete: {
    label: 'Profile incomplete',
    description: 'Complete your verification profile to submit an application.',
    tone: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  submitted: {
    label: 'Submitted',
    description: 'Your application is safely received and waiting in the review queue.',
    tone: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  'under-review': {
    label: 'Under review',
    description: 'An administrator is currently checking your information.',
    tone: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  'additional-info': {
    label: 'Additional information required',
    description: 'Review the administrator note and provide the requested details.',
    tone: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  approved: {
    label: 'Approved',
    description: 'Your identity and affiliation have been verified.',
    tone: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  rejected: {
    label: 'Rejected',
    description:
      'Your application could not be approved. Contact support if you need clarification.',
    tone: 'bg-rose-50 text-rose-800 border-rose-200',
  },
  suspended: {
    label: 'Suspended',
    description:
      'Your community access is temporarily suspended. Contact administration for support.',
    tone: 'bg-rose-50 text-rose-800 border-rose-200',
  },
}

export default async function DashboardPage() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  const payload = await getPayloadClient()
  const applications = await payload.find({
    collection: 'member-applications',
    where: { owner: { equals: user.id } },
    limit: 1,
    depth: 1,
    user,
    overrideAccess: false,
  })
  const application = applications.docs[0]
  const status: string = application?.status ?? user.membershipStatus ?? 'incomplete'
  const info = statusInfo[status] ?? statusInfo.submitted
  const complaints = await payload.find({
    collection: 'complaints',
    where: { owner: { equals: user.id } },
    limit: 5,
    sort: '-createdAt',
    user,
    overrideAccess: false,
  })
  const fares =
    status === 'approved'
      ? await payload.find({
          collection: 'fare-guidelines',
          where: { published: { equals: true } },
          limit: 20,
          sort: '-effectiveDate',
          user,
          overrideAccess: false,
        })
      : null
  const settings =
    status === 'approved'
      ? await payload.findGlobal({ slug: 'community-settings', user, overrideAccess: false })
      : null

  return (
    <MemberShell name={user.fullName}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-blue-700">Welcome back</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-950">
            {user.fullName}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Track your verification and access community resources.
          </p>
        </div>
        {application && (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Application reference
            </p>
            <p className="mt-1 font-mono text-sm font-semibold text-slate-800">
              {application.referenceNumber}
            </p>
          </div>
        )}
      </div>

      <section className={`mt-8 rounded-2xl border p-6 ${info.tone}`}>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            {status === 'approved' ? (
              <CheckCircle2 className="mt-0.5 shrink-0" />
            ) : (
              <Clock3 className="mt-0.5 shrink-0" />
            )}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-70">
                Verification status
              </p>
              <h2 className="mt-1 text-xl font-semibold">{info.label}</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 opacity-80">{info.description}</p>
            </div>
          </div>
          {status === 'incomplete' && (
            <Link href="/verification" className="button-primary shrink-0">
              Complete profile <ArrowRight size={16} />
            </Link>
          )}
          {status === 'additional-info' && (
            <Link href="/verification" className="button-primary shrink-0">
              Update application <ArrowRight size={16} />
            </Link>
          )}
        </div>
        {application?.adminMessage && (
          <div className="mt-5 rounded-xl bg-white/70 p-4 text-sm">
            <strong>Administrator note:</strong> {application.adminMessage}
          </div>
        )}
      </section>

      {status === 'approved' && (
        <section className="mt-6 overflow-hidden rounded-2xl bg-slate-950 p-6 text-white sm:p-8">
          <div className="flex gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-emerald-400/10 text-emerald-400">
              <BadgeCheck />
            </span>
            <div>
              <p className="text-sm font-semibold text-emerald-400">Verification successful</p>
              <h2 className="mt-1 text-2xl font-semibold">Join the official WhatsApp community</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                {settings?.joiningInstructions ||
                  'Use the official invitation and introduce yourself using your approved profile name.'}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                An administrator accepts your request to join. Please do not share this link,
                because people who are not verified are removed from the group.
              </p>
              {settings?.whatsappInviteURL ? (
                <a
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-semibold text-white"
                  href={settings.whatsappInviteURL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open WhatsApp invitation <ArrowRight size={17} />
                </a>
              ) : (
                <p className="mt-5 rounded-lg bg-white/5 p-3 text-sm text-slate-300">
                  Your administrator is preparing the official invitation. Please check back
                  shortly.
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <section id="application" className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-950">Application details</h2>
              <p className="mt-1 text-sm text-slate-500">
                Information visible only to you and administrators.
              </p>
            </div>
            <FileCheck2 className="text-slate-400" size={21} />
          </div>
          {application ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Detail
                icon={BadgeCheck}
                label="Verified category"
                value={String(application.category).replaceAll('-', ' ')}
              />
              <Detail icon={MapPin} label="Residential area" value={application.residentialArea} />
              <Detail
                icon={MapPin}
                label="Commute route"
                value={`${application.commute.startingArea} → ${application.commute.destination}`}
              />
              <Detail
                icon={CalendarDays}
                label="Schedule"
                value={`${application.commute.days} · ${application.commute.timings}`}
              />
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-dashed border-slate-200 p-8 text-center">
              <Info className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm text-slate-500">No application submitted yet.</p>
              <Link
                href="/verification"
                className="mt-4 inline-flex text-sm font-semibold text-blue-700"
              >
                Start verification
              </Link>
            </div>
          )}
        </section>
        <section className="card p-6">
          <MessageSquareWarning className="text-blue-600" />
          <h2 className="mt-5 font-semibold text-slate-950">Need to report a concern?</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Send a private report to authorized administrators. Complaints are never shown publicly.
          </p>
          <Link href="/complaints/new" className="button-secondary mt-5 w-full">
            Report an issue
          </Link>
          {complaints.docs.length > 0 && (
            <p className="mt-4 text-center text-xs text-slate-400">
              {complaints.totalDocs} confidential report{complaints.totalDocs === 1 ? '' : 's'}{' '}
              submitted
            </p>
          )}
        </section>
      </div>

      <section id="fares" className="card mt-6 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-950">Community fare guidelines</h2>
            <p className="mt-1 text-sm text-slate-500">
              Follow published rates and report unauthorized additional charges.
            </p>
          </div>
          <Scale className="text-slate-400" size={21} />
        </div>
        {status !== 'approved' ? (
          <p className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
            Fare guidelines become available after approval.
          </p>
        ) : fares && fares.docs.length ? (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="pb-3">Route</th>
                  <th className="pb-3">Suggested fare</th>
                  <th className="pb-3">Basis</th>
                  <th className="pb-3">Effective</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {fares.docs.map((fare) => (
                  <tr key={fare.id}>
                    <td className="py-4 font-medium text-slate-800">{fare.route}</td>
                    <td className="py-4 text-slate-600">PKR {fare.suggestedFare}</td>
                    <td className="py-4 capitalize text-slate-600">
                      {fare.fareBasis.replaceAll('-', ' ')}
                    </td>
                    <td className="py-4 text-slate-600">
                      {new Date(fare.effectiveDate).toLocaleDateString('en-PK')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-7 text-center">
            <Scale className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm text-slate-500">
              No fare guidelines have been published yet.
            </p>
          </div>
        )}
      </section>
      <div className="h-16 lg:hidden" />
    </MemberShell>
  )
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof AlertCircle
  label: string
  value: string
}) {
  return (
    <div className="flex gap-3 rounded-xl bg-slate-50 p-4">
      <Icon className="mt-0.5 shrink-0 text-slate-400" size={18} />
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
        <p className="mt-1 text-sm font-medium capitalize text-slate-700">{value}</p>
      </div>
    </div>
  )
}
