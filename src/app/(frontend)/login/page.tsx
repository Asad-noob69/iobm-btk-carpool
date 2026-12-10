import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Log in to track your verification and access community information."
    >
      <AuthForm mode="login" />
    </AuthShell>
  )
}
