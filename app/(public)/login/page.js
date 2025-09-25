'use client'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('password123')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm border rounded-2xl p-6 bg-white">
        <h1 className="text-xl font-semibold mb-4">Sign in</h1>
        <form method="post" action="/api/auth/callback/credentials" className="space-y-3">
          <input type="hidden" name="callbackUrl" value="/dashboard" />
          <label className="block text-sm">Email</label>
          <input name="email" className="w-full border rounded p-2" value={email} onChange={e=>setEmail(e.target.value)} />
          <label className="block text-sm">Password</label>
          <input name="password" type="password" className="w-full border rounded p-2" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="w-full mt-2 rounded-lg bg-black text-white py-2">Sign in</button>
        </form>
        <div className="text-xs text-gray-500 mt-3">Demo: admin@example.com / password123 (after seeding)</div>
      </div>
    </div>
  )
}
