'use client'

import { useState, useMemo, Suspense } from 'react'
import { mockCampaigns } from '@/lib/mock-data'
import CampaignFilters from '@/components/campaign-filters'
import CampaignGrid from '@/components/campaign-grid'
import CampaignChart from '@/components/campaign-chart'

type StatusFilter = 'all' | 'active' | 'paused'

function DashboardContent({ statusFilter }: { statusFilter: StatusFilter }) {
  const filteredCampaigns = useMemo(() => {
    return mockCampaigns.filter(campaign => {
      if (statusFilter === 'all') return true
      return campaign.status.toLowerCase() === statusFilter
    })
  }, [statusFilter])

  return (
    <>
      <CampaignChart campaigns={filteredCampaigns} />
      <CampaignGrid campaigns={filteredCampaigns} isLoading={false} />
    </>
  )
}

export default function DashboardTab() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const stats = useMemo(() => {
    return {
      totalCampaigns: mockCampaigns.length,
      activeCampaigns: mockCampaigns.filter(c => c.status === 'Active').length,
      avgCTR: (mockCampaigns.reduce((sum, c) => sum + c.ctr, 0) / mockCampaigns.length).toFixed(2),
      totalConversions: mockCampaigns.reduce((sum, c) => sum + c.conversions, 0),
    }
  }, [])

  return (
    <section className="space-y-8 max-w-7xl mx-auto flex flex-col gap-4 ">
      <div className='flex flex-col gap-2'>
        <h2 className="text-3xl font-bold text-white">Campaign Dashboard </h2>
        <p className="mt-2 text-text-secondary">
          Reat Time Data BY Amrender
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4 ">
        <StatCard label="Total Campaigns" value={stats.totalCampaigns} />
        <StatCard label="Active Campaigns" value={stats.activeCampaigns} />
        <StatCard label="Avg CTR" value={`${stats.avgCTR}%`} />
        <StatCard label="Total Conversions" value={stats.totalConversions} />
      </div>

      <CampaignFilters statusFilter={statusFilter} setStatusFilter={setStatusFilter} />

      <Suspense fallback={<div className="text-text-secondary">Loading campaign data...</div>}>
        <DashboardContent statusFilter={statusFilter} />
      </Suspense>
    </section>
  )
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-full bg-[#6a2e98a7] stat-bx  bg-bg-secondary p-6 items-center  flex flex-col shadow-md ">
      <p className="text-sm font-medium text-text-tertiary">{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
    </div>
  )
}
