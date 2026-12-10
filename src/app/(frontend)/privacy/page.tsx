import { SiteFooter, SiteHeader } from '@/components/site-header'

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="section prose-page">
        <p className="eyebrow">Privacy policy</p>
        <h1>Your information stays within the verification process.</h1>
        <p>
          Carpool Connect collects only the identity, affiliation, commute, and contact information
          needed to verify community eligibility and handle safety reports.
        </p>
        <h2>How information is used</h2>
        <p>
          Verification documents are stored privately and are accessible only to authorized
          administrators and the member who submitted them. Ordinary members cannot view another
          member’s application, documents, or complaints.
        </p>
        <h2>Data sharing</h2>
        <p>
          We do not publish identity documents, complaint allegations, or a public blacklist.
          Approved profile information is used only to operate the community and enforce its
          guidelines.
        </p>
        <h2>Your choices</h2>
        <p>
          Contact community administration to request corrections, account support, or information
          about your submitted records.
        </p>
      </main>
      <SiteFooter />
    </>
  )
}
