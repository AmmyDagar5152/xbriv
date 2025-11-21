'use client'

import { useState, Suspense } from 'react'
import Header from '@/components/header'
import DashboardTab from '@/components/dashboard-tab'
import PromptTab from '@/components/prompt-tab'

type TabType = 'dashboard' | 'playground'

function MainContent({ activeTab }: { activeTab: TabType }) {
  return (
    <Suspense fallback={<div className=" mx-auto px-4 py-8 max-w-7xl text-text-secondary">Any Streaming Component Skeleton - we can use here </div>}>
      {activeTab === 'dashboard' && <DashboardTab />}
      {activeTab === 'playground' && <PromptTab />}
    </Suspense>
  )
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard')

  return (
    <> 
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main id="main-content" className="min-h-screen bg-bg-primary w-full">
        <div className="container mx-auto px-4 py-8 w-full flex justify-center">
          <MainContent activeTab={activeTab} />
        </div>
      </main>
    </>
  )
}
