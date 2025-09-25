import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import prisma from '@/lib/db'
import { auth } from '@/lib/auth'

export default async function PTOPage() {
  const session = await auth()
  const me = session?.user?.email ? await prisma.employee.findFirst({ where: { email: session.user.email } }) : null
  const requests = me ? await prisma.pTORequest.findMany({ where: { employeeId: me.id }, orderBy: { createdAt: 'desc' }}) : []

  return (
    <Guard>
      <Shell active="/pto">
        <h2 className="text-lg font-semibold mb-4">PTO</h2>
        {me ? (
          <>
            <form action="/api/pto" method="post" className="mb-6 flex gap-2">
              <input type="date" name="start" className="border rounded p-2" />
              <input type="date" name="end" className="border rounded p-2" />
              <button className="rounded bg-black text-white px-4">Request</button>
            </form>
            <ul className="space-y-2">
              {requests.map(r => (
                <li key={r.id} className="border rounded-lg p-3 bg-white">
                  <div>{new Date(r.startDate).toDateString()} → {new Date(r.endDate).toDateString()}</div>
                  <div className="text-sm text-gray-600">Status: {r.status}</div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="text-sm text-gray-600">No employee record linked to your account yet.</div>
        )}
      </Shell>
    </Guard>
  )
}
