import { LINKEDIN_DETAIL_LINKS, resumeData } from "@/lib/portfolio-data"
import { ExternalSiblingLink } from "@/components/external-sibling-link"

interface EducationSectionProps {
  data?: typeof resumeData
}

export function EducationSection({ data = resumeData }: EducationSectionProps) {
  return (
    <div className="section-stack">
      <header className="section-heading-block">
        <h2 className="section-title">Education</h2>
        <ExternalSiblingLink
          href={LINKEDIN_DETAIL_LINKS.education}
          prefix="For more details"
          label="Education"
          hint="View full education history on LinkedIn"
        />
      </header>
      <div className="timeline">
        {data.education.map((item, index) => (
          <div key={index} className="timeline-item">
            <span className="project-tag">{item.code}</span>
            <h4 className="timeline-title">{item.institution}</h4>
            <p className="timeline-meta">{item.degree}</p>
            <p className="timeline-period">{item.period}</p>
            {item.bullets?.length ? (
              <ul className="timeline-bullets">
                {item.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
