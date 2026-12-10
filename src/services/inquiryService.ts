
import type { Payload } from 'payload'

import type { InquirySubmission } from '../validation/inquiry'
import { sendInquiryNotifications } from './inquiryNotificationService'

export class InquirySubmissionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'InquirySubmissionError'
  }
}

export async function createInquiry(
  payload: Payload,
  submission: InquirySubmission,
) {
  if (submission.kitchenLayout !== undefined) {
    const layouts = await payload.find({
      collection: 'categories',
      overrideAccess: false,
      depth: 0,
      limit: 1,
      where: {
        and: [
          {
            id: {
              equals: submission.kitchenLayout,
            },
          },
          {
            type: {
              equals: 'kitchen-layout',
            },
          },
          {
            isActive: {
              equals: true,
            },
          },
        ],
      },
    })

    if (layouts.totalDocs === 0) {
      throw new InquirySubmissionError(
        'The selected kitchen layout is unavailable.',
      )
    }
  }

  if (submission.kitchenDesign !== undefined) {
    const designs = await payload.find({
      collection: 'kitchen-designs',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1,
      where: {
        and: [
          {
            id: {
              equals: submission.kitchenDesign,
            },
          },
          {
            _status: {
              equals: 'published',
            },
          },
        ],
      },
    })

    if (designs.totalDocs === 0) {
      throw new InquirySubmissionError(
        'The selected kitchen design is unavailable.',
      )
    }
  }

  const inquiry = await payload.create({
    collection: 'inquiries',

    overrideAccess: true,

    depth: 0,

    data: {
      referenceNumber: '',
      fullName: submission.fullName,
      email: submission.email,
      phone: submission.phone,
      location: submission.location,
      kitchenLayout: submission.kitchenLayout,
      kitchenDesign: submission.kitchenDesign,
      budget: submission.budget,
      requirements: submission.requirements,
      privacyConsent: submission.privacyConsent,
      status: 'new',
    },
  })

  try {
    await sendInquiryNotifications(payload, {
      fullName: inquiry.fullName,
      email: inquiry.email,
      referenceNumber: inquiry.referenceNumber,
    })
  } catch {
    payload.logger.warn({
      msg: 'Unable to complete inquiry notifications.',
      referenceNumber: inquiry.referenceNumber,
    })
  }

  return {
    referenceNumber: inquiry.referenceNumber,
  }
}
