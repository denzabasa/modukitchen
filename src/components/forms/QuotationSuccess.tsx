
import Link from 'next/link'

type QuotationSuccessProps = {
  referenceNumber: string
}

export function QuotationSuccess({
  referenceNumber,
}: QuotationSuccessProps) {
  return (
    <div
      role="status"
      className="space-y-6 py-12 text-center"
    >
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-sand text-4xl text-primary">
        <span aria-hidden="true">✓</span>
      </div>

      <h2 className="font-heading text-4xl">
        Thank You!
      </h2>

      <p className="leading-relaxed text-muted">
        Your quotation request has been
        successfully submitted. Our team will
        review your requirements and contact
        you to discuss the next steps.
      </p>

      <div className="border border-sand bg-background p-6">
        <p className="text-sm text-muted">
          Your Inquiry Reference
        </p>

        <p className="mt-2 break-all font-mono text-lg font-semibold text-primary">
          {referenceNumber}
        </p>
      </div>

      <p className="text-sm text-muted">
        Please keep this reference number for
        future correspondence.
      </p>

      <Link
        href="/kitchen-designs"
        className="inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
      >
        Continue Exploring
      </Link>
    </div>
  )
}
