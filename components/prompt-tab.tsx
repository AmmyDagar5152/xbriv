'use client'

import { useState } from 'react'
import PromptInput from '@/components/prompt-input'
import PromptResults from '@/components/prompt-results'
import { mockCampaigns } from '@/lib/mock-data'
import { interpretPrompt } from '@/lib/prompt-parser'

export default function PromptTab() {
  const [results, setResults] = useState<typeof mockCampaigns | null>(null)

  const inputSubmit = (text: string) => {
    const { filteredCampaigns } = interpretPrompt(text, mockCampaigns)
    setResults(filteredCampaigns)
  }

  return (
    <section className="space-y-8  w-[70%] mx-auto flex flex-col gap-4 ">


      <div className='max-w-7xl'>


        <h2 className="text-3xl font-bold text-white">Write your prompt here :</h2>

                          <p className="mt-2 text-text-secondary">
                            Filter out the campaigns based on your prompt and see the results instantl :
          </p>
      </div>

      <div className="grid w-full gap-8 grid-cols-1 lg:grid-cols-1">
        <PromptInput onSubmit={inputSubmit} />
        <PromptResults campaigns={results}  />
      </div>
    </section>
  )
}
