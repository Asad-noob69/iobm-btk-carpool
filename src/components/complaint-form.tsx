'use client'

import { useActionState } from 'react'
import { LoaderCircle, LockKeyhole } from 'lucide-react'
import { submitComplaintAction, type ActionState } from '@/app/(frontend)/actions'

export function ComplaintForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    submitComplaintAction,
    {},
  )
  return (
    <form action={formAction} className="card grid gap-5 p-6 sm:p-8">
      <div className="flex gap-3 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
        <LockKeyhole className="mt-0.5 shrink-0" size={19} />
        Your report is confidential. Only authorized administrators can access complaint records and
        evidence.
      </div>
      <label className="field-label">
        Complaint category
        <select className="field" name="category" required>
          <option value="">Select a category</option>
          <option value="ride-not-provided">A confirmed ride was not provided</option>
          <option value="unauthorized-charges">Unauthorized additional charges</option>
          <option value="inappropriate-behavior">Inappropriate communication or behavior</option>
          <option value="harassment-safety">Harassment or safety concerns</option>
          <option value="unsafe-commuting">Unsafe commuting behavior</option>
          <option value="misleading-information">Misleading information</option>
          <option value="last-minute-cancellation">Last-minute cancellation</option>
          <option value="other">Other</option>
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field-label">
          Person being reported (if known)
          <input className="field" name="reportedPerson" />
        </label>
        <label className="field-label">
          Date and time of incident
          <input className="field" type="datetime-local" name="incidentDate" required />
        </label>
      </div>
      <label className="field-label">
        Describe the incident
        <textarea
          className="field min-h-32 resize-y"
          name="description"
          minLength={20}
          required
          placeholder="Include the facts and relevant context…"
        />
      </label>
      <label className="field-label">
        Evidence (optional)
        <input
          className="field file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:font-medium file:text-blue-700"
          type="file"
          name="evidence"
          accept=".jpg,.jpeg,.png,.webp,.pdf"
        />
        <span className="text-xs font-normal text-slate-400">Image or PDF, up to 5 MB.</span>
      </label>
      {state.error && (
        <p className="alert-error" role="alert">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="alert-success" role="status">
          {state.success}
        </p>
      )}
      <button className="button-primary h-12 sm:w-fit sm:px-8" disabled={pending}>
        {pending && <LoaderCircle className="animate-spin" size={18} />}
        {pending ? 'Submitting…' : 'Submit confidential complaint'}
      </button>
    </form>
  )
}
