'use client'

import { memo } from 'react'
import { Campaign } from '@/lib/mock-data'
import CampaignCard from '@/components/campaign-card'

interface Promptpr {
  campaigns: Campaign[] | null
}

const PromptResults = memo(function PromptResults({ campaigns }: Promptpr) {
  if (!campaigns) {
    return (
      <div className="rounded-2xl result-tab border border-border-main bg-bg-secondary p-6">
        <h3 className="text-lg font-semibold text-white">See your results here</h3>
      </div>
    )
  }

  return (
    <div className="space-y-4">
  

      {campaigns.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2" role="region" aria-live="polite" aria-label="Query results">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-border-main bg-bg-secondary py-12 text-center">
          <p className="text-text-secondary" role="status">No campaigns match your query</p>
        </div>
      )}
    </div>
  )
})

export default PromptResults
