import Link from 'next/link'
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Building2,
  Check,
  GraduationCap,
  MessageSquareWarning,
  ScrollText,
  ShieldCheck,
  UserRoundCheck,
  UsersRound,
} from 'lucide-react'
import { SiteFooter, SiteHeader } from '@/components/site-header'
import { getGuidelines } from '@/lib/guidelines'

// Rebuilt when an administrator edits the guidelines; the timer is a fallback.
export const revalidate = 300

const steps = [
  ['01', 'Register online', 'Create your member account with basic contact details.'],
  ['02', 'Submit verification', 'Share the affiliation proof required for your member category.'],
  ['03', 'Admin review', 'Our team checks your details and may request more information.'],
  ['04', 'Join WhatsApp', 'Approved members receive the official community invitation.'],
]

const eligible = [
  [
    GraduationCap,
    'University students',
    'Currently enrolled students with a valid RFID or student ID card.',
  ],
  [Building2, 'Teachers & staff', 'Teachers and university employees with institutional proof.'],
  [BriefcaseBusiness, 'Office employees', 'Employees who can verify their workplace affiliation.'],
  [
    UserRoundCheck,
    'Working professionals',
    'Professionals with valid company or employment proof.',
  ],
]

export default async function HomePage() {
  const { rules } = await getGuidelines()
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#f8fbff_0%,#eef5ff_55%,#f8fafc_100%)]">
          <div className="hero-grid absolute inset-0 opacity-50" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-28">
            <div>
              <div className="eyebrow">
                <ShieldCheck size={16} /> Verified community · Bahria Town Karachi
              </div>
              <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-0.045em] text-slate-950 sm:text-6xl lg:text-7xl">
                Your commute.
                <br />
                <span className="text-blue-600">A more trusted</span> community.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Carpool Connect verifies eligible students and professionals before they join the
                official Bahria Town Karachi carpool community.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className="button-primary h-12 px-6">
                  Register now <ArrowRight size={18} />
                </Link>
                <Link href="/#how-it-works" className="button-secondary h-12 px-6">
                  How it works
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-slate-600">
                <span className="flex items-center gap-2">
                  <Check className="text-emerald-600" size={17} /> No booking fees
                </span>
                <span className="flex items-center gap-2">
                  <Check className="text-emerald-600" size={17} /> Private verification
                </span>
                <span className="flex items-center gap-2">
                  <Check className="text-emerald-600" size={17} /> Admin reviewed
                </span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg">
              <div className="card relative overflow-hidden p-3 shadow-2xl shadow-blue-950/10">
                <div className="rounded-2xl bg-slate-950 p-7 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-300">
                      Community trust framework
                    </span>
                    <BadgeCheck className="text-blue-400" />
                  </div>
                  <div className="mt-12 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <UsersRound className="text-blue-400" />
                      <p className="mt-6 text-2xl font-semibold">Verified</p>
                      <p className="mt-1 text-xs text-slate-400">Members only</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                      <Banknote className="text-blue-400" />
                      <p className="mt-6 text-2xl font-semibold">Fare</p>
                      <p className="mt-1 text-xs text-slate-400">Set by administrators</p>
                    </div>
                    <div className="col-span-2 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
                      <span className="grid size-11 place-items-center rounded-full bg-blue-500/15 text-blue-400">
                        <MessageSquareWarning size={20} />
                      </span>
                      <div>
                        <p className="font-semibold">Confidential support</p>
                        <p className="mt-1 text-xs text-slate-400">
                          Private reporting with administrator follow-up
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section">
          <div className="section-heading">
            <span>Simple process</span>
            <h2>Four steps to a more accountable commute</h2>
            <p>We keep verification straightforward while protecting the information you submit.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <div className="card p-6" key={number}>
                <span className="text-sm font-bold text-blue-600">{number}</span>
                <h3 className="mt-8 text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-slate-50">
          <div className="section">
            <div className="section-heading">
              <span>Who can join</span>
              <h2>Built for students and professionals</h2>
              <p>
                Membership is limited to people who can verify a current university or workplace
                affiliation.
              </p>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {eligible.map(([Icon, title, description]) => {
                const ItemIcon = Icon as typeof GraduationCap
                return (
                  <div className="card flex gap-5 p-6" key={title as string}>
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                      <ItemIcon size={22} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-950">{title as string}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {description as string}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section id="guidelines" className="section grid items-center gap-14 lg:grid-cols-2">
          <div>
            <div className="eyebrow">
              <ScrollText size={16} /> Community guidelines
            </div>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-slate-950">
              Reliability and respect are not optional.
            </h2>
            <p className="mt-5 text-base leading-7 text-slate-600">
              Every member agrees to these rules before joining. Fares and guidelines are set by
              the community administrators.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
              href="/guidelines"
            >
              Read full community guidelines <ArrowRight size={16} />
            </Link>
          </div>
          <div className="card divide-y divide-slate-100 p-2">
            {rules.slice(0, 4).map((rule, index) => (
              <div key={rule.title} className="flex items-start gap-4 p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{rule.title}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{rule.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-blue-600 px-6 py-12 text-center text-white sm:px-12">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to join a more trusted community?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              Create your account and complete the secure verification form in a few minutes.
            </p>
            <Link
              href="/register"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-blue-700 shadow-sm"
            >
              Start registration <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
