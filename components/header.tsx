'use client'

import { memo, Dispatch, SetStateAction } from 'react'

type TabType = 'dashboard' | 'playground'

interface HeaderProps {
  activeTab: TabType
  setActiveTab: Dispatch<SetStateAction<TabType>>
}

const Header = memo(function Header({ activeTab, setActiveTab }: HeaderProps) {
  return (
<header className="sticky top-head top-5 z-40 border-gray-300 py-10 w-[80%] bg-[#9e9aed] rounded-xl mx-auto  backdrop-blur-md shadow-lg">
      <nav className=" flex items-center justify-center mx-auto px-4 py-6" role="navigation" aria-label="Main navigation">
        <div className="flex items-center justify-between self-center  w-[90%]">
          <h1 className="text-2xl  font-bold text-black">
            Brivx Marketing Intelligence
          </h1>

          <div className="flex gap-8" role="tablist">
            <button
              role="tab"
              onClick={() => setActiveTab('dashboard')}
              className={`relative px-4 py-2 font-medium transition-colors cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'text-black font-semibold'
                  : 'text-text-secondary hover:text-white'
              }`}
              aria-selected={activeTab === 'dashboard'}
              aria-controls="dashboard-panel"
            >
              Dashboard
              {activeTab === 'dashboard' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" aria-hidden="true" />
              )}
            </button>

            <button
              role="tab"
              onClick={() => setActiveTab('playground')}
              className={`relative px-4 py-2 font-medium transition-colors cursor-pointer ${
                activeTab === 'playground'
                  ? 'text-black font-semibold'
                  : 'text-text-secondary hover:text-white'
              }`}
              aria-selected={activeTab === 'playground'}
              aria-controls="playground-panel"
            >
              Prompt Playground
              {activeTab === 'playground' && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
})

export default Header
