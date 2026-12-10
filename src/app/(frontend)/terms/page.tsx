import { SiteFooter, SiteHeader } from '@/components/site-header'

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="section prose-page">
        <p className="eyebrow">Terms of use</p>
        <h1>Clear expectations for every member.</h1>
        <p>
          Carpool Connect is a verification and community-management service. It is not a
          ride-booking marketplace and does not guarantee rides.
        </p>
        <h2>Reliability</h2>
        <p>
          Honor confirmed arrangements. If plans change, communicate as early as possible and do not
          repeatedly leave other members without notice.
        </p>
        <h2>Fares</h2>
        <p>
          Follow the fares set by the community administrators. Do not add unauthorized fees or
          misrepresent the agreed cost. The full rules are on the{' '}
          <a className="font-semibold text-blue-700" href="/guidelines">
            community guidelines
          </a>{' '}
          page.
        </p>
        <h2>Respect and safety</h2>
        <p>
          Communicate professionally, protect personal information, and avoid harassment,
          discrimination, unsafe conduct, or misleading claims.
        </p>
        <h2>Accountability</h2>
        <p>
          Administrators may investigate reports and issue warnings, temporary suspensions, or
          removal after review. Complaints remain confidential.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
