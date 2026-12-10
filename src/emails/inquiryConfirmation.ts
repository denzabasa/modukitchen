
import { baseEmail } from './layouts/baseEmail'
import { escapeHtml } from '../utilities/escapeHtml'

type InquiryConfirmationProps = {
  fullName: string
  referenceNumber: string
}

export function inquiryConfirmation({
  fullName,
  referenceNumber,
}: InquiryConfirmationProps) {
  const name = escapeHtml(fullName)
  const reference = escapeHtml(referenceNumber)

  const subject =
    `ModuKitchen — Inquiry ${referenceNumber}`

  const content = `
    <h2 style="
      margin-top: 0;
      color: #80532E;
      font-family: Georgia, serif;
      font-size: 26px;
    ">
      Thank you for your inquiry!
    </h2>

    <p>Hi ${name},</p>

    <p>
      We've received your quotation request and
      look forward to helping you create your
      dream kitchen.
    </p>

    <div style="
      background-color: #F7F4EF;
      border-left: 4px solid #80532E;
      padding: 20px;
      margin: 24px 0;
    ">
      <p style="
        margin: 0 0 8px;
        color: #706960;
        font-size: 13px;
      ">
        Your inquiry reference
      </p>

      <strong style="
        color: #80532E;
        font-size: 18px;
        word-break: break-word;
      ">
        ${reference}
      </strong>
    </div>

    <p>
      Our team will review your requirements
      and contact you to discuss the next steps.
    </p>

    <p>
      Warm regards,<br>
      <strong>The ModuKitchen Team</strong>
    </p>
  `

  return {
    subject,

    html: baseEmail({
      title: subject,
      content,
    }),

    text: `
Hi ${fullName},

Thank you for your quotation request.

Your inquiry reference is ${referenceNumber}.

Our team will review your requirements and
contact you to discuss the next steps.

Warm regards,
The ModuKitchen Team
    `.trim(),
  }
}
