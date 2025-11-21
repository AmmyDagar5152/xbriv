'use client'

import { memo } from 'react'
import { Campaign } from '@/lib/mock-data'
import Status from '@/components/status'

interface Ccpr {
  campaign: Campaign
}

const CampaignCard = memo(function CampaignCard({ campaign }: Ccpr) {
  return (
    <div className="rounded-2xl campaign  bg-purple-500 p-6 text-white transition-colors hover:border-border-light">
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-bold text-black">{campaign.name}</h3>
        <Status status={campaign.status} />
      </div>

      <div className="mt-6 space-y-4">
        <MetricRow label="Impressions" value={campaign.impressions.toLocaleString()} />
        <MetricRow label="Clicks" value={campaign.clicks.toLocaleString()} />
        <MetricRow label="CTR" value={`${campaign.ctr}%`} highlight={campaign.ctr > 3} />
        <MetricRow          label="Conversion"          value={campaign.conversions.toLocaleString()}
          highlight={campaign.conversions > 100}
        />
      </div>
    </div>
  )
})

export default CampaignCard

function MetricRow({  label,  value,  highlight,}: {  label: string , value: string , highlight?: boolean}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-text-tertiary">{label}</span>
      <span className={`font-medium ${highlight ? 'text-success' : 'text-white'}`}>
        {value}
      </span>
    </div>
  )
}
