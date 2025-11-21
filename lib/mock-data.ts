export interface Campaign {
  id: string
  name: string
  impressions: number
  clicks: number
  ctr: number
  conversions: number
  status: 'Active' | 'Paused'
}

export const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Amritsar Meta Ads',
    impressions: 125000,
    clicks: 4250,
    ctr: 3.4,
    conversions: 425,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Opal Email Marketing',
    impressions: 89000,
    clicks: 2670,
    ctr: 3.0,
    conversions: 267,
    status: 'Active',
  },
  {
    id: '3',
    name: 'App Download Campaign',
    impressions: 250000,
    clicks: 3750,
    ctr: 1.5,
    conversions: 188,
    status: 'Paused',
  },
  {
    id: '4',
    name: 'Clearance Sale Campaign',
    impressions: 75000,
    clicks: 3600,
    ctr: 4.8,
    conversions: 612,
    status: 'Active',
  },
  {
    id: '5',
    name: 'Googel Ads Campaign',
    impressions: 45000,
    clicks: 2700,
    ctr: 6.0,
    conversions: 378,
    status: 'Active',
  },
  {
    id: '6',
    name: 'Festive Offers Campaign',
    impressions: 120000,
    clicks: 1800,
    ctr: 1.5,
    conversions: 54,
    status: 'Paused',
  },


]
