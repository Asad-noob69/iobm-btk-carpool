import Link from 'next/link'
import { SiteFooter, SiteHeader } from '@/components/site-header'
import { getGuidelines } from '@/lib/guidelines'

// Rebuilt when an administrator edits the guidelines; the timer is a fallback.
export const revalidate = 300

export const metadata = { title: 'Community guidelines' }

export default async function GuidelinesPage() {
  const { introduction, rules } = await getGuidelines()

  return (
    <>
      <SiteHeader />
      <main className="section prose-page">
        <p className="eyebrow">Community guidelines</p>
        <h1>The rules every member agrees to.</h1>
        <p>{introduction}</p>
        <ol className="mt-10 grid gap-3">
          {rules.map((rule, index) => (
            <li key={rule.title} className="card flex items-start gap-4 p-5">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                {index + 1}
              </span>
              <div className="min-w-0">
                <h2 className="!mt-0 !text-base">{rule.title}</h2>
                <p className="!mt-1 !leading-7">{rule.description}</p>
              </div>
            </li>
          ))}
        </ol>
        <h2>Fares</h2>
        <p>
          Ride fares are set by the community administrators. Approved members can see the current
          fares in the{' '}
          <Link className="font-semibold text-blue-700" href="/dashboard#fares">
            member portal
          </Link>
          .
        </p>
        <h2>Who can stay in the group</h2>
        <p>
          Only verified students and working people may stay in the WhatsApp group. Anyone who is
          not verified, or who breaks these rules, is removed by the administrators.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
