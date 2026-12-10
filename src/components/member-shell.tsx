import type { ReactNode } from 'react'
import Link from 'next/link'
import {
  CircleHelp,
  FileCheck2,
  LayoutDashboard,
  LogOut,
  MessageSquareWarning,
  Scale,
} from 'lucide-react'
import { Brand } from '@/components/site-header'
import { logoutAction } from '@/app/(frontend)/actions'

const items = [
  [LayoutDashboard, 'Overview', '/dashboard'],
  [FileCheck2, 'My application', '/dashboard#application'],
  [Scale, 'Fare guidelines', '/dashboard#fares'],
  [MessageSquareWarning, 'Report an issue', '/complaints/new'],
]

export function MemberShell({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="hidden border-r border-slate-200 bg-white p-5 lg:flex lg:flex-col">
        <Brand />
        <nav className="mt-10 grid gap-1">
          {items.map(([Icon, label, href]) => {
            const NavIcon = Icon as typeof LayoutDashboard
            return (
              <Link
                key={label as string}
                href={href as string}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              >
                <NavIcon size={18} />
                {label as string}
              </Link>
            )
          })}
        </nav>
        <div className="mt-auto border-t border-slate-100 pt-5">
          <Link
            href="/#contact"
            className="flex items-center gap-3 px-3 py-2 text-sm text-slate-500"
          >
            <CircleHelp size={18} />
            Get help
          </Link>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-3 px-3 py-2 text-sm text-slate-500">
              <LogOut size={18} />
              Log out
            </button>
          </form>
        </div>
      </aside>
      <div>
        <header className="flex h-17 items-center justify-between border-b border-slate-200 bg-white px-5 lg:px-8">
          <div className="lg:hidden">
            <Brand />
          </div>
          <p className="hidden text-sm text-slate-500 lg:block">Member portal</p>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {name.charAt(0).toUpperCase()}
            </span>
            <span className="hidden text-sm font-medium text-slate-700 sm:block">{name}</span>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-5 py-8 lg:px-8 lg:py-10">{children}</main>
        <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-slate-200 bg-white px-2 py-2 lg:hidden">
          {items.slice(0, 4).map(([Icon, label, href]) => {
            const NavIcon = Icon as typeof LayoutDashboard
            return (
              <Link
                key={label as string}
                href={href as string}
                className="flex min-w-16 flex-col items-center gap-1 py-1 text-[10px] font-medium text-slate-500"
              >
                <NavIcon size={19} />
                {label as string}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
