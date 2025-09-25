'use client'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend
} from 'chart.js'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend)

export default function ChartWidget({ title }) {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Applications', data: [20, 35, 28, 50, 62, 70] },
      { label: 'Hires', data: [2, 4, 3, 6, 7, 9] }
    ]
  }
  const options = { responsive: true, maintainAspectRatio: false }

  return (
    <div className="h-64">
      <Line data={data} options={options} />
    </div>
  )
}
