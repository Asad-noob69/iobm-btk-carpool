import { AuthShell } from '@/components/auth-shell'
import Link from 'next/link'

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Password reset link required"
      description="Open the secure reset link provided by community support."
    >
      <div className="alert-error mt-8">This reset link is missing or no longer valid.</div>
      <Link className="button-primary mt-5 h-11 w-full" href="/forgot-password">
        Request help
      </Link>
    </AuthShell>
  )
}
