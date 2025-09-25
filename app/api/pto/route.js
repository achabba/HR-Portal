import prisma from '@/lib/db'
import { auth } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST(request) {
  const session = await auth()
  const fd = await request.formData()
  const start = fd.get('start')
  const end = fd.get('end')
  const emp = await prisma.employee.findFirst({ where: { email: session?.user?.email || '' } })
  if (!emp) return new NextResponse('No employee record', { status: 400 })
  await prisma.pTORequest.create({
    data: { employeeId: emp.id, startDate: new Date(start), endDate: new Date(end) }
  })
  return NextResponse.redirect('/pto')
}
