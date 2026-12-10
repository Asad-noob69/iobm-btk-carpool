'use client'

import { useActionState, useState } from 'react'
import { Eye, EyeOff, LoaderCircle } from 'lucide-react'
import Link from 'next/link'
import { loginAction, registerAction, type ActionState } from '@/app/(frontend)/actions'

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const action = mode === 'login' ? loginAction : registerAction
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, {})
  const [showPassword, setShowPassword] = useState(false)

  return (
    <form action={formAction} className="mt-8 grid gap-5">
      {mode === 'register' && (
        <label className="field-label">
          Full name
          <input
            className="field"
            name="fullName"
            autoComplete="name"
            required
            placeholder="Your full name"
          />
        </label>
      )}
      <label className="field-label">
        {mode === 'login' ? 'Email or mobile number' : 'Email address'}
        <input
          className="field"
          name={mode === 'login' ? 'identifier' : 'email'}
          type={mode === 'login' ? 'text' : 'email'}
          autoComplete="email"
          required
          placeholder={mode === 'login' ? 'you@example.com or 03XX...' : 'you@example.com'}
        />
      </label>
      {mode === 'register' && (
        <label className="field-label">
          Mobile number
          <input
            className="field"
            name="mobile"
            autoComplete="tel"
            required
            placeholder="03XX XXXXXXX"
          />
        </label>
      )}
      <label className="field-label">
        Password
        <span className="relative">
          <input
            className="field pr-12"
            name="password"
            type={showPassword ? 'text' : 'password'}
            minLength={8}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            required
            placeholder="At least 8 characters"
          />
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        </span>
      </label>
      {mode === 'register' && (
        <label className="field-label">
          Confirm password
          <input
            className="field"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            minLength={8}
            autoComplete="new-password"
            required
          />
        </label>
      )}
      {state.error && (
        <p role="alert" className="alert-error">
          {state.error}
        </p>
      )}
      <button className="button-primary h-12 w-full" disabled={pending}>
        {pending && <LoaderCircle className="animate-spin" size={18} />}
        {pending ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
      </button>
      {mode === 'login' && (
        <Link className="text-center text-sm font-medium text-blue-700" href="/forgot-password">
          Forgot password?
        </Link>
      )}
      <p className="text-center text-sm text-slate-500">
        {mode === 'login' ? 'New to the community?' : 'Already have an account?'}{' '}
        <Link
          className="font-semibold text-blue-700"
          href={mode === 'login' ? '/register' : '/login'}
        >
          {mode === 'login' ? 'Register' : 'Log in'}
        </Link>
      </p>
    </form>
  )
}
