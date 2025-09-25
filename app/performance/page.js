import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import prisma from '@/lib/db'

export default async function PerformancePage() {
  const cycles = await prisma.reviewCycle.findMany({
    include: { reviews: true },
    orderBy: { startDate: 'desc' }
  })
  return (
    <Guard>
      <Shell active="/performance">
        <h2 className="text-lg font-semibold mb-4">Performance Review Cycles</h2>
        <ul className="space-y-3">
          {cycles.map(c => (
            <li key={c.id} className="border rounded-lg p-3 bg-white">
              <div className="font-medium">{c.name}</div>
              <div className="text-sm text-gray-600">{new Date(c.startDate).toDateString()} → {new Date(c.endDate).toDateString()}</div>
              <div className="text-sm">{c.reviews.length} reviews</div>
            </li>
          ))}
        </ul>
      </Shell>
    </Guard>
  )
}
