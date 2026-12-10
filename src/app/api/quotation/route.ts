
import config from '@payload-config'

import { getPayload } from 'payload'

import {
  createInquiry,
  InquirySubmissionError,
} from '../../../services/inquiryService'

import {
  inquirySubmissionSchema,
} from '../../../validation/inquiry'

import {
  checkRateLimit,
} from '../../../utilities/rateLimiter'

import {
  readJsonBody,
  RequestBodyTooLargeError,
} from '../../../utilities/readJsonBody'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'production') {
    return Response.json(
      {
        success: false,
        message:
          'Quotation submissions are temporarily unavailable.',
      },
      { status: 503 },
    )
  }

  const rateLimit = checkRateLimit(
    'quotation:local-development',
    {
      limit: 5,
      windowMs: 10 * 60 * 1000,
    },
  )

  if (!rateLimit.allowed) {
    return Response.json(
      {
        success: false,
        message:
          'Too many submission attempts. Please try again later.',
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(
            rateLimit.retryAfter,
          ),
        },
      },
    )
  }

  const contentType = request.headers
    .get('content-type')
    ?.split(';')[0]
    .trim()
    .toLowerCase()

  if (contentType !== 'application/json') {
    return Response.json(
      {
        success: false,
        message: 'Content type must be application/json.',
      },
      { status: 415 },
    )
  }

  let body: unknown

  try {
    body = await readJsonBody(request)
  } catch (error) {
    if (error instanceof RequestBodyTooLargeError) {
      return Response.json(
        {
          success: false,
          message: 'Request body is too large.',
        },
        { status: 413 },
      )
    }

    return Response.json(
      {
        success: false,
        message: 'Invalid JSON request.',
      },
      { status: 400 },
    )
  }

  const validation =
    inquirySubmissionSchema.safeParse(body)

  if (!validation.success) {
    return Response.json(
      {
        success: false,
        message:
          'Please check your submission details.',
        errors: validation.error.flatten().fieldErrors,
      },
      { status: 400 },
    )
  }

  if (validation.data.website.trim() !== '') {
    return Response.json(
      {
        success: false,
        message: 'Unable to process submission.',
      },
      { status: 400 },
    )
  }

  try {
    const payload = await getPayload({ config })

    const result = await createInquiry(
      payload,
      validation.data,
    )

    return Response.json(
      {
        success: true,
        message:
          'Your quotation request has been received.',
        referenceNumber: result.referenceNumber,
      },
      {
        status: 201,
        headers: {
          'Cache-Control': 'no-store',
        },
      },
    )
  } catch (error) {
    if (error instanceof InquirySubmissionError) {
      return Response.json(
        {
          success: false,
          message: error.message,
        },
        { status: 400 },
      )
    }

    console.error(
      '[Quotation] Inquiry creation failed.',
    )

    return Response.json(
      {
        success: false,
        message:
          'Unable to submit your inquiry. Please try again later.',
      },
      { status: 500 },
    )
  }
}
