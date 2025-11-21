'use client'

import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend } from 'chart.js'
import { Campaign } from '@/lib/mock-data'

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend)

interface Props {
  campaigns: Campaign[]
}

export default function CampaignChart({ campaigns }: Props) {
  if (!campaigns || campaigns.length === 0) return null

  const data = {
    labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
    datasets: [
      {
        label: 'Conversions',
        data: campaigns.map(c => c.conversions),
        borderWidth: 2,
        tension: 0.4,
      },
      {
        label: 'Clicks',
        data: campaigns.map(c => c.clicks),
        borderWidth: 2,
        tension: 0.4,
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
    }
  }

  return (
    <div className="rounded-lg bg-bg-secondary border p-6 h-80">
      <Line data={data} options={options} />
    </div>
  )
}





// NOte 


// i think this npm package is not working here for chart js 
