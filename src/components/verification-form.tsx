'use client'

import { useActionState, useState } from 'react'
import { FileUp, LoaderCircle, ShieldCheck } from 'lucide-react'
import { submitApplicationAction, type ActionState } from '@/app/(frontend)/actions'

const categories = [
  ['student', 'University student'],
  ['university-staff', 'Teacher or university staff'],
  ['office-employee', 'Office employee'],
  ['professional', 'Working professional'],
]

export function VerificationForm() {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(
    submitApplicationAction,
    {},
  )
  const [category, setCategory] = useState('student')
  const student = category === 'student'
  const staff = category === 'university-staff'
  const organizationLabel = student
    ? 'University or college name'
    : staff
      ? 'Institution name'
      : 'Company or organization'
  const titleLabel = student
    ? 'Department or faculty'
    : staff
      ? 'Department or designation'
      : 'Job title'
  const uploadLabel = student
    ? 'Upload University RFID Card or Student ID Card'
    : staff
      ? 'Upload institutional ID or employment proof'
      : 'Upload employment proof or company ID'

  return (
    <form action={formAction} className="grid gap-6">
      <section className="form-section">
        <div>
          <span className="step-number">1</span>
          <h2>Personal information</h2>
          <p>Tell us where you live within the community.</p>
        </div>
        <label className="field-label">
          Residential area
          <input
            className="field"
            name="residentialArea"
            required
            placeholder="e.g. Precinct 10-A"
          />
        </label>
      </section>
      <section className="form-section">
        <div>
          <span className="step-number">2</span>
          <h2>Member category</h2>
          <p>Select the category that best describes you.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {categories.map(([value, label]) => (
            <label
              key={value}
              className={`choice-card ${category === value ? 'choice-card-active' : ''}`}
            >
              <input
                type="radio"
                name="category"
                value={value}
                checked={category === value}
                onChange={() => setCategory(value)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </section>
      <section className="form-section">
        <div>
          <span className="step-number">3</span>
          <h2>Affiliation verification</h2>
          <p>Only administrators can access your submitted document.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="field-label">
            {organizationLabel}
            <input className="field" name="organization" required />
          </label>
          <label className="field-label">
            {titleLabel}
            <input className="field" name="departmentOrTitle" required />
          </label>
        </div>
        <label className="field-label">
          {student ? 'Student ID number (optional)' : 'Employee or ID number (optional)'}
          <input className="field" name="identityNumber" />
        </label>
        <label className="upload-zone">
          <FileUp className="text-blue-600" size={26} />
          <span className="font-semibold text-slate-900">{uploadLabel}</span>
          <span className="text-sm text-slate-500">
            {student
              ? 'The card must be readable and show enough information to verify university affiliation.'
              : 'Upload a clear, readable document showing your affiliation.'}
          </span>
          <span className="text-xs font-medium text-slate-400">
            JPG, PNG, WebP or PDF · maximum 5 MB
          </span>
          <input
            type="file"
            name="verificationDocument"
            accept=".jpg,.jpeg,.png,.webp,.pdf"
            required
          />
        </label>
      </section>
      <section className="form-section">
        <div>
          <span className="step-number">4</span>
          <h2>Commute information</h2>
          <p>Help administrators understand your regular route.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="field-label">
            Starting area
            <input className="field" name="startingArea" required />
          </label>
          <label className="field-label">
            Destination or preferred route
            <input className="field" name="destination" required />
          </label>
          <label className="field-label">
            Usual commute days
            <input className="field" name="days" required placeholder="e.g. Monday to Friday" />
          </label>
          <label className="field-label">
            Preferred timings
            <input className="field" name="timings" required placeholder="e.g. 8:00 AM / 6:00 PM" />
          </label>
        </div>
        <label className="field-label">
          I am
          <select className="field" name="preference" required>
            <option value="looking-for-ride">Looking for a ride</option>
            <option value="offering-ride">Offering a ride</option>
            <option value="both">Open to both</option>
          </select>
        </label>
      </section>
      <section className="form-section">
        <div>
          <span className="step-number">5</span>
          <h2>Consent and submission</h2>
          <p>Review these statements before submitting.</p>
        </div>
        <div className="grid gap-3">
          <label className="check-row">
            <input type="checkbox" name="guidelinesAccepted" required />I agree to follow the
            community guidelines.
          </label>
          <label className="check-row">
            <input type="checkbox" name="verificationConsent" required />I agree to identity and
            affiliation verification.
          </label>
          <label className="check-row">
            <input type="checkbox" name="privacyConsent" required />I consent to the handling of
            submitted information under the privacy policy.
          </label>
        </div>
        <div className="flex gap-3 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
          <ShieldCheck className="mt-0.5 shrink-0" size={20} />
          Your identity document is private and is never shared with ordinary members.
        </div>
        {state.error && (
          <p role="alert" className="alert-error">
            {state.error}
          </p>
        )}
        <button className="button-primary h-12 w-full sm:w-auto sm:px-8" disabled={pending}>
          {pending && <LoaderCircle className="animate-spin" size={18} />}
          {pending ? 'Submitting securely…' : 'Submit application'}
        </button>
      </section>
    </form>
  )
}
