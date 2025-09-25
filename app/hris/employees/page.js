import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import prisma from '@/lib/db'

export default async function EmployeesPage() {
  const employees = await prisma.employee.findMany({ orderBy: { lastName: 'asc' } })
  return (
    <Guard>
      <Shell active="/hris/employees">
        <h2 className="text-lg font-semibold mb-4">Employee Directory</h2>
        <ul className="grid md:grid-cols-2 gap-3">
          {employees.map(e => (
            <li key={e.id} className="border rounded-lg p-3 bg-white">
              <div className="font-medium">{e.firstName} {e.lastName}</div>
              <div className="text-sm text-gray-600">{e.title || '—'} • {e.department || '—'}</div>
              <div className="text-sm">{e.email}</div>
            </li>
          ))}
        </ul>
      </Shell>
    </Guard>
  )
}
