import { certificationData, LINKEDIN_DETAIL_LINKS } from "@/lib/portfolio-data"
import { ExternalSiblingLink } from "@/components/external-sibling-link"

interface CertificationSectionProps {
  data?: typeof certificationData
}

export function CertificationSection({ data = certificationData }: CertificationSectionProps) {
  return (
    <div className="section-stack">
      <header className="section-heading-block">
        <h2 className="section-title">Certification</h2>
        <ExternalSiblingLink
          href={LINKEDIN_DETAIL_LINKS.certifications}
          prefix="For more details"
          label="Certifications"
          hint="View full certification history on LinkedIn"
        />
      </header>

      <div className="timeline">
        {data.items.map((item, index) => (
          <div key={index} className="timeline-item">
            <span className="project-tag">{item.code}</span>
            <h4 className="timeline-title">{item.title}</h4>
            <p className="timeline-period">{item.period}</p>
            <p className="timeline-description">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
