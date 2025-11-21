'use client'

import { memo } from 'react'
import { Campaign } from '@/lib/mock-data'
import CampaignCard from '@/components/campaign-card'

interface CampaignGridProps {
  campaigns: Campaign[]
  isLoading: boolean
}

const CampaignGrid = memo(function CampaignGrid({ campaigns, isLoading }: CampaignGridProps) {
  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-64 campaign animate-pulse rounded-lg border border-border-main bg-bg-secondary"
            aria-label="Loading skeleton"
          />
        ))}
      </div>
    )
  }

  if (campaigns.length === 0) {
    return (
      <div className="rounded-lg border border-border-main bg-bg-secondary py-12 text-center">
        <p className="text-text-secondary" role="status">No campaigns match your filters</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {campaigns.map((campaign) => (
        <CampaignCard key={campaign.id} campaign={campaign} />
      ))}
    </div>
  )
})

export default CampaignGrid
