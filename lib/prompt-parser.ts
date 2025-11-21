import { Campaign } from './mock-data'

interface ParseResult {
  filteredCampaigns: Campaign[]
  intent: string
}

export function interpretPrompt(prompt: string, campaigns: Campaign[]): ParseResult {
  const lowerPrompt = prompt.toLowerCase()
  let result = [...campaigns]
  let intent = ''

  // Filter by status
  if (lowerPrompt.includes('paused')) {
    result = result.filter(c => c.status === 'Paused')
    intent = 'Show paused campaigns'
  } else if (lowerPrompt.includes('active')) {
    result = result.filter(c => c.status === 'Active')
    intent = 'Show active campaigns'
  }

  // Sort by metric
  if (lowerPrompt.includes('ctr') || lowerPrompt.includes('click-through')) {
    result = result.sort((a, b) => b.ctr - a.ctr)
    if (!intent.includes('Sorted')) intent += ' sorted by CTR'
  } else if (lowerPrompt.includes('conversions') || lowerPrompt.includes('converting')) {
    result = result.sort((a, b) => b.conversions - a.conversions)
    if (!intent.includes('Sorted')) intent += ' sorted by conversions'
  } else if (lowerPrompt.includes('impressions')) {
    result = result.sort((a, b) => b.impressions - a.impressions)
    if (!intent.includes('Sorted')) intent += ' sorted by impressions'
  } else if (lowerPrompt.includes('clicks')) {
    result = result.sort((a, b) => b.clicks - a.clicks)
    if (!intent.includes('Sorted')) intent += ' sorted by clicks'
  }

  // Top/Best/Highest queries
  if (lowerPrompt.match(/\b(top|best|highest)\b/)) {
    if (lowerPrompt.includes('ctr')) {
      result = result.slice(0, 1)
      intent = 'Top campaign by CTR'
    } else if (lowerPrompt.includes('conversions')) {
      result = result.sort((a, b) => b.conversions - a.conversions).slice(0, 1)
      intent = 'Top campaign by conversions'
    } else {
      result = result.slice(0, 3)
      intent = 'Top 3 campaigns'
    }
  }

  if (!intent) {
    intent = 'Show all campaigns'
  }

  return { filteredCampaigns: result, intent }
}
