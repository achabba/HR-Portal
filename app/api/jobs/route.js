import prisma from '@/lib/db'
import { NextResponse } from 'next/server'

export async function POST(request) {
  const fd = await request.formData()
  const title = fd.get('title')
  const location = fd.get('location')
  const department = fd.get('department')
  const job = await prisma.job.create({ data: { title, location, department } })
  return NextResponse.redirect('/ats/jobs')
}
