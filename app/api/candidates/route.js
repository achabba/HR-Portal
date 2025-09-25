import prisma from '@/lib/db'
import { NextResponse } from 'next/server'

export async function POST(request) {
  const fd = await request.formData()
  const name = fd.get('name')
  const email = fd.get('email')
  const resumeUrl = fd.get('resumeUrl')
  await prisma.candidate.create({ data: { name, email, resumeUrl: resumeUrl || null } })
  return NextResponse.redirect('/ats/candidates')
}
