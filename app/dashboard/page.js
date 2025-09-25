import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'
import Card from '@/components/Card'
import ChartWidget from '@/components/ChartWidget'

export default async function Dashboard() {
  return (
    <Guard>
      <Shell active="/dashboard">
        <div className="grid md:grid-cols-3 gap-4">
          <Card title="Open Jobs"><div className="text-2xl font-bold">12</div></Card>
          <Card title="Active Candidates"><div className="text-2xl font-bold">87</div></Card>
          <Card title="Employees"><div className="text-2xl font-bold">132</div></Card>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <Card title="ATS Pipeline"><ChartWidget /></Card>
          <Card title="PTO Balance vs Used"><ChartWidget /></Card>
        </div>
      </Shell>
    </Guard>
  )
}
