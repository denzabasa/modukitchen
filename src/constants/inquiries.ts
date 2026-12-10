
export const INQUIRY_STATUS_OPTIONS = [
  {
    label: 'New',
    value: 'new',
  },
  {
    label: 'Contacted',
    value: 'contacted',
  },
  {
    label: 'Quotation Sent',
    value: 'quotation-sent',
  },
  {
    label: 'Approved',
    value: 'approved',
  },
  {
    label: 'Closed',
    value: 'closed',
  },
] as const

export type InquiryStatus =
  (typeof INQUIRY_STATUS_OPTIONS)[number]['value']

export const INQUIRY_BUDGET_OPTIONS = [
  {
    label: 'Below ₱100,000',
    value: 'below-100k',
  },
  {
    label: '₱100,000 – ₱149,999',
    value: '100k-150k',
  },
  {
    label: '₱150,000 – ₱299,999',
    value: '150k-300k',
  },
  {
    label: '₱300,000 – ₱499,999',
    value: '300k-500k',
  },
  {
    label: '₱500,000 and above',
    value: '500k-plus',
  },
  {
    label: 'Not sure yet',
    value: 'not-sure',
  },
] as const

export type InquiryBudget =
  (typeof INQUIRY_BUDGET_OPTIONS)[number]['value']
