
import { randomBytes } from 'node:crypto'

export function generateInquiryReference(): string {
  const date = new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, '')

  const identifier = randomBytes(6)
    .toString('hex')
    .toUpperCase()

  return `MK-${date}-${identifier}`
}
