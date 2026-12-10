import Link from 'next/link'
import { Mail } from 'lucide-react'
import { AuthShell } from '@/components/auth-shell'

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      description="Password recovery requests are handled securely by community support."
    >
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-blue-50 text-blue-600">
          <Mail />
        </span>
        <p className="mt-4 text-sm leading-6 text-slate-600">
          Contact community support using the same email or mobile number on your account. An
          administrator will verify your identity before helping restore access.
        </p>
        <Link href="/login" className="button-primary mt-6 h-11 w-full">
          Return to login
        </Link>
      </div>
    </AuthShell>
  )
}
