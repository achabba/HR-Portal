import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import prisma from '@/lib/db'

export default async function CandidatesPage() {
  const candidates = await prisma.candidate.findMany({ orderBy: { createdAt: 'desc' } })
  return (
    <Guard>
      <Shell active="/ats/candidates">
        <h2 className="text-lg font-semibold mb-4">Candidates</h2>
        <form action="/api/candidates" method="post" className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-2">
          <input name="name" placeholder="Name" className="border rounded p-2" />
          <input name="email" placeholder="Email" className="border rounded p-2" />
          <input name="resumeUrl" placeholder="Resume URL" className="border rounded p-2" />
          <button className="rounded bg-black text-white px-4 py-2 col-span-1 md:col-span-3">Add</button>
        </form>
        <ul className="space-y-2">
          {candidates.map(c => (
            <li key={c.id} className="border rounded-lg p-3 bg-white">
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-gray-600">{c.email}</div>
              {c.resumeUrl ? <a className="text-xs text-blue-600" href={c.resumeUrl} target="_blank">Resume</a> : null}
            </li>
          ))}
        </ul>
      </Shell>
    </Guard>
  )
}
