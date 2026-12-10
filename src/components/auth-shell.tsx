import type { ReactNode } from 'react'
import Link from 'next/link'
import { Check, ShieldCheck } from 'lucide-react'
import { Brand } from '@/components/site-header'

export function AuthShell({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-[.9fr_1.1fr]">
        <section className="flex items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <Brand />
            <div className="mt-12">
              <h1 className="text-3xl font-semibold tracking-tight text-slate-950">{title}</h1>
              <p className="mt-3 leading-7 text-slate-500">{description}</p>
              {children}
            </div>
            <Link className="mt-8 block text-center text-sm text-slate-500" href="/">
              ← Back to home
            </Link>
          </div>
        </section>
        <aside className="relative hidden overflow-hidden bg-slate-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="hero-grid absolute inset-0 opacity-10" />
          <div className="relative">
            <div className="eyebrow border-white/10 bg-white/5 text-blue-300">
              <ShieldCheck size={16} /> Private by design
            </div>
          </div>
          <div className="relative max-w-xl">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight">
              A trusted community starts with verified members.
            </h2>
            <div className="mt-9 grid gap-4">
              {[
                'Your documents stay private',
                'Applications are reviewed by authorized admins',
                'Complaints remain confidential',
              ].map((item) => (
                <p className="flex items-center gap-3 text-sm text-slate-300" key={item}>
                  <span className="grid size-7 place-items-center rounded-full bg-blue-500/15 text-blue-400">
                    <Check size={15} />
                  </span>
                  {item}
                </p>
              ))}
            </div>
          </div>
          <p className="relative text-sm text-slate-500">
            Bahria Town Karachi · Community-managed verification
          </p>
        </aside>
      </div>
    </main>
  )
}
