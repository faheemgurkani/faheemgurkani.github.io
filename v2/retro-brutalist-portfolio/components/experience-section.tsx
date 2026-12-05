import { resumeData, LINKEDIN_DETAIL_LINKS } from "@/lib/portfolio-data"
import { ExpandableBullets } from "@/components/expandable-bullets"
import { ExternalSiblingLink } from "@/components/external-sibling-link"

interface ExperienceSectionProps {
  data?: typeof resumeData
}

type FlatExperienceEntry = {
  code: string
  title: string
  organization: string
  employmentType: string
  period: string
  duration?: string
  location: string
}

function FlatExperienceItem({ item }: { item: FlatExperienceEntry }) {
  return (
    <article className="timeline-item timeline-org">
      <span className="project-tag">{item.code}</span>
      <h4 className="timeline-title">{item.title}</h4>
      <p className="timeline-meta" suppressHydrationWarning>
        {item.organization} · {item.employmentType}
      </p>
      <p className="timeline-period" suppressHydrationWarning>
        {item.period}
        {item.duration ? ` · ${item.duration}` : ""}
      </p>
      <p className="timeline-location">{item.location}</p>
    </article>
  )
}

export function ExperienceSection({ data = resumeData }: ExperienceSectionProps) {
  const { jobs, societies, volunteerExperiences } = data.experience

  return (
    <div className="section-stack experience-section">
      <h2 className="section-title">Experience</h2>

      <div className="experience-group">
        <div className="subsection-heading-block">
          <h3 className="subsection-title">Jobs & Internships</h3>
          <ExternalSiblingLink
            href={LINKEDIN_DETAIL_LINKS.experience}
            prefix="For more details"
            label="Experience"
            hint="View full work history on LinkedIn"
          />
        </div>
        <div className="timeline">
          {jobs.map((item) => (
            <article key={item.code} className="timeline-item timeline-job">
              <span className="project-tag">{item.code}</span>
              {"roles" in item && item.roles ? (
                <>
                  <h4 className="timeline-title">{item.company}</h4>
                  <p className="timeline-meta" suppressHydrationWarning>{item.duration}</p>
                  <p className="timeline-period" suppressHydrationWarning>{item.period}</p>
                  <p className="timeline-location">{item.location}</p>
                  <div className="timeline-nested">
                    {item.roles.map((role, index) => (
                      <div
                        key={`${item.code}-${index}`}
                        className="timeline-nested-item"
                      >
                        <span className="timeline-nested-dot" aria-hidden />
                        <div className="timeline-nested-content">
                          <h5 className="timeline-nested-title">{role.title}</h5>
                          {"employmentType" in role && role.employmentType ? (
                            <p className="timeline-nested-meta">
                              {role.employmentType}
                            </p>
                          ) : null}
                          <p className="timeline-nested-period" suppressHydrationWarning>
                            {role.period}
                            {role.duration ? ` · ${role.duration}` : ""}
                          </p>
                          {role.bullets?.length ? (
                            <ExpandableBullets
                              bullets={role.bullets}
                              id={`${item.code}-${index}`}
                            />
                          ) : null}
                          {role.skills?.length ? (
                            <p className="timeline-skills">
                              ◇ {role.skills.join(", ")}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <h4 className="timeline-title">{item.title}</h4>
                  <p className="timeline-meta" suppressHydrationWarning>
                    {item.company} · {item.employmentType}
                  </p>
                  <p className="timeline-period" suppressHydrationWarning>
                    {item.period}
                    {item.duration ? ` · ${item.duration}` : ""}
                  </p>
                  <p className="timeline-location">{item.location}</p>
                  <ExpandableBullets bullets={item.bullets} id={item.code} />
                  {item.skills?.length ? (
                    <p className="timeline-skills">◇ {item.skills.join(", ")}</p>
                  ) : null}
                </>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="experience-group">
        <div className="subsection-heading-block">
          <h3 className="subsection-title">Societies</h3>
          <ExternalSiblingLink
            href={LINKEDIN_DETAIL_LINKS.experience}
            prefix="For more details"
            label="Experience"
            hint="View full work history on LinkedIn"
          />
        </div>
        <div className="timeline">
          {societies.map((org) => (
            <article key={org.code} className="timeline-item timeline-org">
              <span className="project-tag">{org.code}</span>
              <h4 className="timeline-title">{org.organization}</h4>
              <p className="timeline-meta" suppressHydrationWarning>
                {org.employmentType} · {org.duration}
              </p>
              <p className="timeline-period" suppressHydrationWarning>{org.period}</p>
              <p className="timeline-location">{org.location}</p>

              <div className="timeline-nested">
                {org.roles.map((role, index) => (
                  <div
                    key={`${org.code}-${index}`}
                    className="timeline-nested-item"
                  >
                    <span className="timeline-nested-dot" aria-hidden />
                    <div className="timeline-nested-content">
                      <h5 className="timeline-nested-title">{role.title}</h5>
                      <p className="timeline-nested-period" suppressHydrationWarning>
                        {role.period}
                        {role.duration ? ` · ${role.duration}` : ""}
                      </p>
                      {role.bullets?.length ? (
                        <ExpandableBullets
                          bullets={role.bullets}
                          id={`${org.code}-${index}`}
                        />
                      ) : null}
                      {role.skills?.length ? (
                        <p className="timeline-skills">
                          ◇ {role.skills.join(", ")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="experience-group">
        <div className="subsection-heading-block">
          <h3 className="subsection-title">Volunteer Experiences</h3>
          <ExternalSiblingLink
            href={LINKEDIN_DETAIL_LINKS.volunteering}
            prefix="For more details"
            label="Volunteer Experiences"
            hint="View volunteer history on LinkedIn"
          />
        </div>
        <div className="timeline">
          {volunteerExperiences.map((item) => (
            <FlatExperienceItem key={item.code} item={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
