
import Link from 'next/link'

type CMSLinkProps = {
  label: string
  url: string
  openInNewTab?: boolean | null
  className?: string
}

export function CMSLink({
  label,
  url,
  openInNewTab,
  className,
}: CMSLinkProps) {
  const isInternal =
    url.startsWith('/') &&
    !url.startsWith('//') &&
    !url.includes('\\') &&
    !/[\s\u0000-\u001f\u007f]/.test(url)

  if (!isInternal) {
    try {
      const parsed = new URL(url)

      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return null
      }
    } catch {
      return null
    }
  }

  const target = openInNewTab ? '_blank' : undefined

  const rel = openInNewTab
    ? 'noopener noreferrer'
    : undefined

  if (isInternal) {
    return (
      <Link
        href={url}
        className={className}
        target={target}
        rel={rel}
      >
        {label}
      </Link>
    )
  }

  return (
    <a
      href={url}
      className={className}
      target={target}
      rel={rel}
    >
      {label}
    </a>
  )
}
