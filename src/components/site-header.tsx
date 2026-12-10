import Link from 'next/link'
import { CarFront, Menu } from 'lucide-react'

export function Brand() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-semibold tracking-tight text-slate-950"
    >
      <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white shadow-sm">
        <CarFront size={19} strokeWidth={2.2} />
      </span>
      <span>Carpool Connect</span>
    </Link>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 whitespace-nowrap text-sm font-medium text-slate-600 lg:flex"
        >
          <Link href="/">Home</Link>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/guidelines">Community guidelines</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <div className="hidden items-center gap-2 whitespace-nowrap lg:flex">
          <Link href="/login" className="button-secondary">
            Log in
          </Link>
          <Link href="/register" className="button-primary">
            Register
          </Link>
        </div>
        <details className="relative lg:hidden">
          <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-xl border border-slate-200 text-slate-700">
            <Menu size={20} />
          </summary>
          <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
            <nav className="grid gap-1 text-sm font-medium text-slate-700">
              <Link className="rounded-lg px-3 py-2 hover:bg-slate-50" href="/#how-it-works">
                How it works
              </Link>
              <Link className="rounded-lg px-3 py-2 hover:bg-slate-50" href="/guidelines">
                Community guidelines
              </Link>
              <Link className="rounded-lg px-3 py-2 hover:bg-slate-50" href="/#contact">
                Contact
              </Link>
              <Link
                className="mt-2 rounded-lg border border-slate-200 px-3 py-2 text-center"
                href="/login"
              >
                Log in
              </Link>
              <Link
                className="rounded-lg bg-blue-600 px-3 py-2 text-center text-white"
                href="/register"
              >
                Register
              </Link>
            </nav>
          </div>
        </details>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="[&_a]:text-white">
            <Brand />
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">
            A safer, accountable carpool community for eligible residents of Bahria Town Karachi.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Community</p>
          <div className="mt-4 grid gap-3 text-sm">
            <Link href="/guidelines">Community guidelines</Link>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of use</Link>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Bahria Town Karachi, Pakistan
            <br />
            Community support is available through the member portal.
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800 px-5 py-5 text-center text-xs text-slate-500">
        © 2026 Carpool Connect. Community verification, not a ride-booking service.
      </div>
    </footer>
  )
}
