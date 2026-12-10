
import type { Payload } from 'payload'

import { inquiryConfirmation } from '../emails/inquiryConfirmation'
import { newInquiryNotification } from '../emails/newInquiryNotification'

type InquiryNotificationData = {
  fullName: string
  email: string
  referenceNumber: string
}

export async function sendInquiryNotifications(
  payload: Payload,
  inquiry: InquiryNotificationData,
) {
  const staffEmail =
    process.env.INQUIRY_NOTIFICATION_EMAIL

  const [customerResult, staffResult] =
    await Promise.allSettled([
      Promise.resolve().then(() =>
        payload.sendEmail({
          to: inquiry.email,
          ...inquiryConfirmation(inquiry),
        }),
      ),

      Promise.resolve().then(() => {
        if (!staffEmail) {
          throw new Error(
            'Staff notification email is not configured.',
          )
        }

        return payload.sendEmail({
          to: staffEmail,
          ...newInquiryNotification(inquiry),
        })
      }),
    ])

  const customerSent =
    customerResult.status === 'fulfilled'

  const staffSent =
    staffResult.status === 'fulfilled'

  if (!customerSent || !staffSent) {
    payload.logger.warn({
      msg: 'Inquiry notification delivery incomplete.',
      referenceNumber: inquiry.referenceNumber,
      customerSent,
      staffSent,
    })
  }

  return {
    customerSent,
    staffSent,
  }
}
