'use client'
import dynamic from 'next/dynamic'
import Guard from '@/app/(protected)/guard'
import Shell from '@/components/Shell'

const Tree = dynamic(() => import('react-d3-tree').then(mod => mod.Tree), { ssr: false })

const orgData = {
  name: 'CEO',
  children: [
    {
      name: 'Engineering',
      children: [
        { name: 'Frontend Lead' },
        { name: 'Backend Lead' }
      ]
    },
    {
      name: 'HR',
      children: [
        { name: 'Recruiter' }
      ]
    }
  ]
}

export default function OrgChartPage() {
  return (
    <Guard>
      <Shell active="/hris/orgchart">
        <h2 className="text-lg font-semibold mb-4">Org Chart</h2>
        <div style={{ width: '100%', height: '600px' }}>
          <Tree data={orgData} orientation="vertical" translate={{ x: 300, y: 50 }} />
        </div>
      </Shell>
    </Guard>
  )
}
