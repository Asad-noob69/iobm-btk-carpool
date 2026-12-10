import { AuthForm } from '@/components/auth-form'
import { AuthShell } from '@/components/auth-shell'

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your member account"
      description="Start with your contact details. We’ll collect verification information next."
    >
      <AuthForm mode="register" />
    </AuthShell>
  )
}
