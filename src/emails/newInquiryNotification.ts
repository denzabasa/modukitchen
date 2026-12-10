
import { baseEmail } from './layouts/baseEmail'
import { escapeHtml } from '../utilities/escapeHtml'

type NewInquiryNotificationProps = {
  fullName: string
  referenceNumber: string
}

export function newInquiryNotification({
  fullName,
  referenceNumber,
}: NewInquiryNotificationProps) {
  const name = escapeHtml(fullName)
  const reference = escapeHtml(referenceNumber)

  const adminURL = new URL(
    '/admin/collections/inquiries',
    process.env.APP_URL || 'http://localhost:3000',
  )

  if (!['http:', 'https:'].includes(adminURL.protocol)) {
    throw new Error('Invalid application URL.')
  }

  const adminLink = escapeHtml(adminURL.toString())

  const subject =
    `New ModuKitchen inquiry — ${referenceNumber}`

  const content = `
    <h2 style="
      margin-top: 0;
      color: #80532E;
      font-family: Georgia, serif;
      font-size: 26px;
    ">
      New quotation request
    </h2>

    <p>
      A prospective customer has submitted
      a new quotation request.
    </p>

    <div style="
      background-color: #F7F4EF;
      padding: 20px;
      margin: 24px 0;
    ">
      <p>
        <strong>Reference:</strong><br>
        ${reference}
      </p>

      <p>
        <strong>Customer:</strong><br>
        ${name}
      </p>

      <p>
        <strong>Status:</strong><br>
        New
      </p>
    </div>

    <p>
      Please review the inquiry in Payload Admin
      and contact the customer.
    </p>

    <table role="presentation" cellspacing="0"
      cellpadding="0">
      <tr>
        <td style="
          background-color: #80532E;
          border-radius: 4px;
        ">
          <a href="${adminLink}" style="
            display: inline-block;
            padding: 14px 24px;
            color: #FFFFFF;
            text-decoration: none;
            font-weight: bold;
          ">
            View inquiries
          </a>
        </td>
      </tr>
    </table>
  `

  return {
    subject,

    html: baseEmail({
      title: subject,
      content,
    }),

    text: `
A new quotation request has been received.

Reference: ${referenceNumber}
Customer: ${fullName}
Status: New

Review the inquiry in Payload Admin:
${adminURL.toString()}
    `.trim(),
  }
}
