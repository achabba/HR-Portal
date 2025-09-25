import Link from 'next/link'
import { clsx } from 'clsx'

const items = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/ats/jobs', label: 'ATS: Jobs' },
  { href: '/ats/candidates', label: 'ATS: Candidates' },
  { href: '/hris/employees', label: 'HRIS: Directory' },
  { href: '/pto', label: 'PTO' },
  { href: '/performance', label: 'Performance' },
  { href: '/settings', label: 'Settings' },
]

export default function Nav({ active }) {
  return (
    <nav className="w-64 min-h-screen border-r p-4 space-y-2 bg-white">
      <h1 className="text-xl font-bold mb-4">HR Portal</h1>
      {items.map(it => (
        <Link key={it.href} href={it.href} className={clsx(
          "block rounded px-3 py-2 hover:bg-gray-100",
          active === it.href ? "bg-gray-100 font-medium" : ""
        )}>{it.label}</Link>
      ))}
      <a href="/api/auth/signout" className="block mt-6 text-sm text-gray-600 hover:underline">Sign out</a>
    </nav>
  )
}
