import './globals.css'
import { auth } from '@/lib/auth'

export const metadata = {
  title: 'HR Portal',
  description: 'Recruiting & People Operations',
}

export default async function RootLayout({ children }) {
  await auth() // ensure next-auth initializes on layout
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
