import { NextResponse } from 'next/server'
import LRU from 'lru-cache'

const rateLimiter = new LRU<string, { tokens: number; last: number }>({
  max: 10000,
})

const WINDOW = 60_000; // 1 minute
const CAP = 60;        // 60 requests/min per ip

export function middleware(request: Request) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0] || '127.0.0.1'
  const now = Date.now()
  const key = `rl:${ip}`
  const rec = rateLimiter.get(key) || { tokens: CAP, last: now }
  const elapsed = now - rec.last
  const refill = Math.floor(elapsed / WINDOW) * CAP
  const tokens = Math.min(CAP, rec.tokens + (refill > 0 ? refill : 0)) - 1

  if (tokens < 0) {
    return new NextResponse('Too Many Requests', { status: 429 })
  }
  rateLimiter.set(key, { tokens, last: now })

  // Basic CSP
  const res = NextResponse.next()
  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'",
  ].join('; ')

  res.headers.set('Content-Security-Policy', csp)
  return res
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/auth).*)',
  ],
}
