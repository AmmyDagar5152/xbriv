'use client'

import { Dispatch, SetStateAction } from 'react'

type StatusFilter = 'all' | 'active' | 'paused'

interface CampaignFiltersProps {
  statusFilter: StatusFilter
  setStatusFilter: Dispatch<SetStateAction<StatusFilter>>
}

export default function CampaignFilters({
  statusFilter,
  setStatusFilter,
}: CampaignFiltersProps) {
  return (
    <div className="rounded-lg  w-50 place-self-end flex flex-col gap-1 items-center bg-bg-secondary p-6">
      <label htmlFor="status-filter" className="block text-sm font-medium text-white">
        Filter by Status
      </label>
      <select
        id="status-filter"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
        className="mt-3 w-full rounded-lg border border-border-light bg-bg-tertiary px-4 py-2 text-white placeholder-text-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <option className='text-black' value="all">All Campaigns</option>
        <option className='text-black' value="active">Active Only</option>
        <option className='text-black' value="paused">Paused Only</option>
      </select>
    </div>
  )
}
