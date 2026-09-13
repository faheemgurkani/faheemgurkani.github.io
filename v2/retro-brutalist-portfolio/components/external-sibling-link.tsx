interface ExternalSiblingLinkProps {
  href: string
  label: string
  hint: string
  prefix?: string
}

export function ExternalSiblingLink({
  href,
  label,
  hint,
  prefix,
}: ExternalSiblingLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="portfolio-sibling-link"
      aria-label={`Open ${label}`}
    >
      <span className="portfolio-sibling-link-body">
        <span className="portfolio-sibling-link-bracket" aria-hidden>
          [
        </span>
        {prefix ? (
          <>
            <span className="portfolio-sibling-link-prefix">{prefix}</span>
            <span className="portfolio-sibling-link-sep" aria-hidden>
              /
            </span>
          </>
        ) : null}
        <span className="portfolio-sibling-link-label">{label}</span>
        <span className="portfolio-sibling-link-arrow" aria-hidden>
          ↗
        </span>
        <span className="portfolio-sibling-link-bracket" aria-hidden>
          ]
        </span>
      </span>
      <span className="sr-only">{hint}</span>
    </a>
  )
}
