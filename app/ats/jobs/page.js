import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import prisma from '@/lib/db'

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: 'desc' } })
  return (
    <Guard>
      <Shell active="/ats/jobs">
        <h2 className="text-lg font-semibold mb-4">Jobs</h2>
        <form action="/api/jobs" method="post" className="mb-6 flex gap-2">
          <input name="title" placeholder="Title" className="border rounded p-2" />
          <input name="location" placeholder="Location" className="border rounded p-2" />
          <input name="department" placeholder="Department" className="border rounded p-2" />
          <button className="rounded bg-black text-white px-4">Add</button>
        </form>
        <ul className="space-y-2">
          {jobs.map(j => (
            <li key={j.id} className="border rounded-lg p-3 bg-white">
              <div className="font-medium">{j.title}</div>
              <div className="text-sm text-gray-600">{j.department} • {j.location} • {j.status}</div>
            </li>
          ))}
        </ul>
      </Shell>
    </Guard>
  )
}
