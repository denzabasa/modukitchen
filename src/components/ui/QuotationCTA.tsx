
import Link from 'next/link'

type QuotationCTAProps = {
  heading?: string
  description?: string
  href?: string
  label?: string
}

export function QuotationCTA({
  heading = 'Your dream kitchen starts here.',
  description = 'Tell us about your vision and let our team bring it to life.',
  href = '/quotation',
  label = 'Request a Free Quotation',
}: QuotationCTAProps) {
  return (
    <section className="bg-foreground py-20 text-background">
      <div className="container-site text-center">
        <h2 className="font-heading text-4xl md:text-5xl">
          {heading}
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-relaxed text-sand">
          {description}
        </p>

        <Link
          href={href}
          className="mt-8 inline-flex bg-primary px-8 py-4 text-sm font-medium text-white hover:bg-primary-dark"
        >
          {label}
        </Link>
      </div>
    </section>
  )
}
