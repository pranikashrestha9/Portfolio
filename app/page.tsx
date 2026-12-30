import SiteHeader from "@/components/SiteHeader";
import TechIcon, { featuredStack } from "@/components/TechIcon";
import {
  contact,
  education,
  experience,
  metrics,
  principles,
  projects,
  skillGroups,
} from "@/data/portfolio";

function SectionHead({
  code,
  title,
}: {
  code: string;
  title: string;
}) {
  return (
    <div className="section-head">
      <span className="section-index">{code}</span>
      <span className="section-title">{title}</span>
      <span className="section-rule" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-name">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability">
                <span className="status-dot" />
                AVAILABLE FOR .NET BACKEND ROLES
              </div>
              <p className="hero-kicker">HELLO, I&apos;M</p>
              <h1 id="hero-name">
                PRANIKA
                <span>SHRESTHA</span>
              </h1>
              <p className="hero-role">Backend .NET Software Engineer</p>
              <p className="hero-tagline">
                Building reliable backend systems with C# and ASP.NET Core — from RESTful
                APIs and data flows to modular business workflows.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#projects">
                  EXPLORE PROJECTS <span aria-hidden="true">↗</span>
                </a>
                <a className="btn btn-secondary" href="/Pranika_Shrestha_CV.pdf" download>
                  DOWNLOAD CV <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="hero-stats">
                <div>
                  <strong>1+</strong>
                  <span>YEARS EXPERIENCE</span>
                </div>
                <div>
                  <strong>02</strong>
                  <span>INDUSTRY ROLES</span>
                </div>
                <div>
                  <strong>03</strong>
                  <span>SELECTED PROJECTS</span>
                </div>
                <div>
                  <strong>&lt;24H</strong>
                  <span>RESPONSE TIME</span>
                </div>
              </div>
            </div>

            <div className="portrait-stage">
              <div className="portrait-front">
                <div className="portrait-bar">
                  <span>FRONT / 01</span>
                  <span>PRANIKA.SHRESTHA</span>
                </div>
                <div className="portrait-art" aria-hidden="true">
                  <div className="portrait-halo" />
                  <span className="portrait-ring" />
                  <span className="portrait-monogram">PS</span>
                  <span className="portrait-mark">.NET</span>
                </div>
                <div className="portrait-caption">
                  <strong>Pranika Shrestha</strong>
                  <span>Backend .NET Engineer · Kathmandu, Nepal</span>
                </div>
              </div>
              <div className="portrait-back">
                <div className="portrait-bar">
                  <span>BACK / 02</span>
                  <span>CV SNAPSHOT</span>
                </div>
                <dl className="back-meta">
                  <div>
                    <dt>LOCATION</dt>
                    <dd>Kathmandu, Nepal</dd>
                  </div>
                  <div>
                    <dt>TIMEZONE</dt>
                    <dd>GMT+5:45</dd>
                  </div>
                  <div>
                    <dt>STACK</dt>
                    <dd>C# · ASP.NET Core · MSSQL</dd>
                  </div>
                  <div>
                    <dt>EMAIL</dt>
                    <dd>
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </dd>
                  </div>
                </dl>
                <div className="back-status">
                  <span className="status-dot" />
                  ONLINE / OPEN TO WORK
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="container">
            <SectionHead code="002" title="BIOGRAPHY" />
            <h2 className="big-heading" id="about-heading">
              ENGINEERING CLARITY THROUGH BACKEND SYSTEMS AND APIS.
            </h2>
            <div className="about-columns">
              <p>
                I&apos;m a .NET Software Engineer based in Kathmandu, Nepal, focused on backend
                development with C# and ASP.NET Core. I enjoy problem-solving across the
                full flow of a system — from building RESTful APIs and handling data to
                integrating business workflows.
              </p>
              <p>
                Much of my work is collaborative: designing modular, scalable solutions
                with teammates, debugging production issues, and looking for ways to
                improve performance. I value clean code and continuous learning, and
                I&apos;m always looking to sharpen the way I build and maintain reliable
                software.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="principles" aria-labelledby="principles-heading">
          <div className="container">
            <SectionHead code="003" title="PRINCIPLES" />
            <h2 className="visually-hidden" id="principles-heading">Principles</h2>
            <ol className="principles">
              {principles.map((item, index) => (
                <li key={item}>
                  <span className="principle-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="principle-text">{item}</span>
                  <span className="principle-arrow" aria-hidden="true">↗</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" id="metrics" aria-labelledby="metrics-heading">
          <div className="container">
            <SectionHead code="004" title="AT A GLANCE" />
            <h2 className="visually-hidden" id="metrics-heading">Key numbers</h2>
            <div className="metrics-grid">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="container">
            <SectionHead code="005" title="EXPERIENCE" />
            <h2 className="visually-hidden" id="experience-heading">Experience</h2>
            <div className="grid-2">
              {experience.map((job, index) => (
                <article className="card exp-card" key={job.company}>
                  <div className="card-top">
                    <span className="card-date">{job.period}</span>
                    <span className="card-code">
                      {String(index + 1).padStart(2, "0")} / {job.code}
                    </span>
                  </div>
                  <h3>{job.role}</h3>
                  <p className="card-company">{job.company}</p>
                  <ul className="log-list">
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="projects" aria-labelledby="projects-heading">
          <div className="container">
            <SectionHead code="006" title="SELECTED PROJECTS" />
            <h2 className="visually-hidden" id="projects-heading">Projects</h2>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="card project-card" key={project.title}>
                  <div className="project-preview" aria-hidden="true">
                    <div className="preview-grid" />
                    <span className="preview-code">{project.code}</span>
                    <span className="preview-prompt">&gt; BUILD {project.code}</span>
                  </div>
                  <div className="card-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul className="tags" aria-label="Technologies">
                      {project.tags.map((tag) => (
                        <li className="tag" key={tag}>{tag}</li>
                      ))}
                    </ul>
                    {(project.repoUrl || project.demoUrl) && (
                      <div className="card-footer">
                        {project.repoUrl && (
                          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                            VIEW REPOSITORY ↗
                          </a>
                        )}
                        {project.demoUrl && (
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                            VIEW DEMO ↗
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills" aria-labelledby="skills-heading">
          <div className="container">
            <SectionHead code="007" title="SKILLS & TOOLS" />
            <h2 className="visually-hidden" id="skills-heading">Skills</h2>
            <div className="stack-strip">
              {featuredStack().map((item) => (
                <div className="stack-item" key={item}>
                  <TechIcon name={item} size={30} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <div className="skill-group" key={group.title}>
                  <div className="skill-head">
                    <span>{String(group.items.length).padStart(2, "0")} ITEMS</span>
                    <span className="skill-module">0{index + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <ul className="skill-list">
                    {group.items.map((item) => (
                      <li key={item}>
                        <TechIcon name={item} size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education" aria-labelledby="education-heading">
          <div className="container">
            <SectionHead code="008" title="EDUCATION" />
            <h2 className="visually-hidden" id="education-heading">Education</h2>
            <div className="edu-panel">
              <div>
                <span className="edu-code">DEGREE_01</span>
                <h3>{education.degree}</h3>
                <p>{education.school}</p>
                <p className="muted">{education.affiliation}</p>
              </div>
              <span className="edu-period">{education.period}</span>
            </div>
            <div className="status-strip">
              <span className="status-dot" />
              <span>BUILDING IN PUBLIC AND CONTRIBUTING TO THE ECOSYSTEM.</span>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-heading">
          <div className="container">
            <SectionHead code="009" title="CONTACT" />
            <div className="contact-panel">
              <div className="contact-copy">
                <h2 className="big-heading" id="contact-heading">
                  LET&apos;S BUILD SOMETHING USEFUL.
                </h2>
                <p className="contact-intro">
                  Reach out for .NET Software Engineer opportunities, collaborations, or a
                  conversation about backend engineering.
                </p>
                <p className="contact-note">
                  Available for remote roles, product collaborations, and technical consulting.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                    SEND MESSAGE <span aria-hidden="true">→</span>
                  </a>
                  <a className="btn btn-secondary" href="/Pranika_Shrestha_CV.pdf" download>
                    DOWNLOAD CV <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
              <div className="contact-links">
                <div className="contact-row">
                  <span className="contact-label">EMAIL</span>
                  <a className="contact-value" href={`mailto:${contact.email}`}>
                    {contact.email} ↗
                  </a>
                </div>
                <div className="contact-row">
                  <span className="contact-label">LINKEDIN</span>
                  <a
                    className="contact-value"
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {contact.linkedinLabel} ↗
                  </a>
                </div>
                <div className="contact-row">
                  <span className="contact-label">LOCATION</span>
                  <span className="contact-value">Kathmandu, Nepal · GMT+5:45</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 PRANIKA SHRESTHA · BACKEND .NET ENGINEER · KATHMANDU, NP</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
