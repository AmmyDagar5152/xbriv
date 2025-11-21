'use client'

import { memo, useState } from 'react'

interface PromptIP {
  onSubmit: (prompt: string) => void
}

const PromptInput = memo(function PromptInput({ onSubmit }: PromptIP) {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      onSubmit(input)
    }
  }

  return (
    <div className="rounded-lg prompt w-full flex flex-col gap-5 border border-border-main bg-bg-secondary p-6">
      <h3 className="mb-4 text-lg font-semibold text-white">Write something to get the campaign results</h3>

      <form onSubmit={handleSubmit} className="space-y-4 flex flex-col">
        <div>
       
              <textarea
                id="prompt-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g., 'High CTR '"
                  className="mt-2 w-full rounded-full border   px-4 py-3 text-white placeholder-text-tertiary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  rows={4}
                aria-describedby="prompt-help"
          />
    
        </div>

        <button
          type="submit"
          disabled={!input.trim()}
          className=" self-center submit-btn rounded-lg w-60 px-4 py-3 font-medium text-white transition-colors hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Submit Query
        </button>
      </form>

      <div className="mt-6 space-y-3  pt-6">
        <p className="text-sm font-medium text-white">You can use one of these or like these :</p>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>• Show top campaigns by CTR</li>
          <li>• paused campaigns</li>
       
        </ul>
      </div>
    </div>
  )
})

export default PromptInput;
