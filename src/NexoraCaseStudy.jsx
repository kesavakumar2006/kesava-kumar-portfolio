import { useEffect } from 'react'
import './NexoraCaseStudy.css'
import PortfolioImage from './PortfolioImage.jsx'

const figmaUrl =
  'https://www.figma.com/design/x5Ym9xbkTqJKxFFHgudkgk/nexora?node-id=0-1'
const githubUrl =
  'https://github.com/kesavakumar2006/NEXORA-Product-Design'

const modules = [
  'Executive Dashboard',
  'Project Management',
  'Task Management',
  'Team Management',
  'Analytics and Reports',
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="nexora-arrow"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function ProjectScreenshot({ label, src, alt = label, variant = '' }) {
  return (
    <figure className={`nexora-shot ${variant}`}>
      <PortfolioImage
        src={src}
        alt={alt}
        placeholder={label}
        className="nexora-shot-frame"
        loading={variant === 'nexora-cover-shot' ? 'eager' : 'lazy'}
      />
      <figcaption>{label}</figcaption>
    </figure>
  )
}

function CaseSection({ number, title, children, className = '' }) {
  const headingId = `nexora-section-${number}`

  return (
    <section className={`nexora-section ${className}`} aria-labelledby={headingId}>
      <div className="nexora-section-heading">
        <span>{number}</span>
        <h2 id={headingId}>{title}</h2>
      </div>
      <div className="nexora-section-content">{children}</div>
    </section>
  )
}

function NEXORANavigation() {
  return (
    <header className="nexora-header">
      <a className="nexora-back-link" href="/" aria-label="Back to portfolio home">
        <ArrowIcon />
        <span>Back to portfolio</span>
      </a>
      <a className="nexora-header-brand" href="/" aria-label="Kesava Kumar S home">
        Kesava Kumar S
      </a>
      <a className="nexora-header-home" href="/#work">
        All work
      </a>
    </header>
  )
}

function NEXORACaseStudy() {
  useEffect(() => {
    const title = 'NEXORA Case Study | Kesava Kumar S'
    const description =
      'Independent conceptual product design case study exploring an enterprise operations platform. Not a client product or deployed SaaS.'
    const homeTitle = 'Kesava Kumar S | Product Designer'
    const homeDescription =
      'Portfolio of Kesava Kumar, Product Designer and UI/UX Designer.'
    const setMetaContent = (selector, content) => {
      document.querySelector(selector)?.setAttribute('content', content)
    }

    document.title = title
    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)

    return () => {
      document.title = homeTitle
      setMetaContent('meta[name="description"]', homeDescription)
      setMetaContent('meta[property="og:title"]', homeTitle)
      setMetaContent('meta[property="og:description"]', homeDescription)
      setMetaContent('meta[name="twitter:title"]', homeTitle)
      setMetaContent('meta[name="twitter:description"]', homeDescription)
    }
  }, [])

  return (
    <div className="nexora-case-page">
      <NEXORANavigation />
      <main>
        <section className="nexora-hero">
          <div className="nexora-container">
            <p className="nexora-eyebrow">Independent conceptual project</p>
            <h1>NEXORA</h1>
            <p className="nexora-hero-description">
              Exploring a centralized product experience for enterprise
              operations.
            </p>
            <p className="nexora-concept-note">
              A concept design project — not a client product or deployed SaaS.
            </p>
            <dl className="nexora-meta">
              <div>
                <dt>Domain</dt>
                <dd>Enterprise Operations SaaS</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>Product Designer</dd>
              </div>
              <div>
                <dt>Tool</dt>
                <dd>Figma</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>Less than one month</dd>
              </div>
            </dl>
            <div className="nexora-hero-links">
              <a className="nexora-button nexora-button-primary" href={figmaUrl} target="_blank" rel="noreferrer">
                Open Figma file <ArrowIcon diagonal />
              </a>
              <a className="nexora-button nexora-button-secondary" href={githubUrl} target="_blank" rel="noreferrer">
                View GitHub repository <ArrowIcon diagonal />
              </a>
            </div>
            <ProjectScreenshot
              label="Executive dashboard with illustrative sample data"
              alt="NEXORA executive dashboard showing active projects, on-time delivery, overdue tasks, and team utilization with illustrative sample values"
              src="/images/nexora/executive-dashboard-hero.png"
              variant="nexora-cover-shot"
            />
          </div>
        </section>

        <div className="nexora-container nexora-case-content">
          <CaseSection number="01" title="Project Overview">
            <p>
              NEXORA is an independent conceptual enterprise operations
              platform designed to bring project management, task management,
              team management and operational analytics into one centralized
              experience.
            </p>
            <p>
              The concept is organized around five areas: an executive
              dashboard, project management, task management, team management,
              and analytics and reports.
            </p>
          </CaseSection>

          <CaseSection number="02" title="Problem Statement" className="nexora-tinted">
            <div className="nexora-statement">
              <p>
                When project information, task assignments, team activities
                and reports are managed separately, understanding overall
                progress can become difficult. Managers may need to move
                between places to check project status, track responsibilities
                and review ongoing work.
              </p>
              <h3>Design Challenge</h3>
              <p>
                How might we create a centralized workspace that helps teams
                manage projects, coordinate tasks, and gain clear visibility
                into operational progress?
              </p>
              <span>
                The problem is a design assumption from the report, not a
                finding from formal user research. The design challenge is a
                working framing for this portfolio.
              </span>
            </div>
          </CaseSection>

          <CaseSection number="03" title="Project Goals">
            <div className="nexora-goal-grid">
              <article>
                <span>01</span>
                <h3>Centralize essential information</h3>
                <p>
                  Bring core operational activity into one concept.
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>Support project and task tracking</h3>
                <p>
                  Make project work and task status easier to review.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>Clarify responsibilities and progress</h3>
                <p>
                  Give responsibility and progress a clear place in the
                  interface.
                </p>
              </article>
              <article>
                <span>04</span>
                <h3>Use consistent navigation</h3>
                <p>
                  Keep module navigation recognizable throughout the concept.
                </p>
              </article>
              <article>
                <span>05</span>
                <h3>Establish reusable components</h3>
                <p>
                  Explore repeatable interface patterns across operational
                  areas.
                </p>
              </article>
            </div>
          </CaseSection>

          <CaseSection number="04" title="Intended Audience and Research Approach" className="nexora-tinted">
            <p>
              The report identifies Operations Managers, Project Managers and
              Team Leaders as intended audiences. These groups and their
              needs are assumptions for the concept, not validated user
              findings.
            </p>
            <ul className="nexora-check-list">
              <li>Research consisted of personal design exploration.</li>
              <li>No formal interviews or surveys were conducted.</li>
              <li>Hypotheses: managers may want a quick overview before detail, clear status indicators and consistent navigation between modules.</li>
            </ul>
          </CaseSection>

          <CaseSection number="05" title="Information Architecture">
            <p>
              The report groups the concept into five primary modules, with
              sign-in, settings and profile as supporting interfaces.
            </p>
            <ul className="nexora-module-list">
              {modules.map((module) => (
                <li key={module}>{module}</li>
              ))}
            </ul>
            <p className="nexora-caption">
              Notifications are listed as pending confirmation and are not
              presented here as a completed module.
            </p>
          </CaseSection>

          <CaseSection number="06" title="Main User Flows" className="nexora-tinted">
            <p>
              These are the primary routes described in the report. The
              prototype connections for these journeys still need verification.
            </p>
            <div className="nexora-flow-list">
              <p><span>01</span> Sign in <ArrowIcon /> Executive Dashboard <ArrowIcon /> Projects</p>
              <p><span>02</span> Tasks <ArrowIcon /> Select task <ArrowIcon /> Task detail</p>
              <p><span>03</span> Tasks <ArrowIcon /> Team members <ArrowIcon /> Team Management</p>
            </div>
          </CaseSection>

          <CaseSection number="07" title="Visual Design and Design System" className="nexora-tinted">
            <p>
              The report specifies a light interface palette and reusable
              interface patterns. It does not include a separate design-system
              capture, and the Figma font name and type scale remain to be
              confirmed.
            </p>
            <p className="nexora-caption">
              Separate wireframe screens are not included in the report. The
              portfolio therefore presents the available final-interface
              screens rather than recreating or implying any additional
              wireframe work.
            </p>
            <div className="nexora-token-grid" aria-label="NEXORA colors from the case-study report">
              <div><span className="nexora-swatch" style={{ backgroundColor: '#2457D6' }} /><strong>Primary blue</strong><code>#2457D6</code></div>
              <div><span className="nexora-swatch" style={{ backgroundColor: '#15243C' }} /><strong>Dark text</strong><code>#15243C</code></div>
              <div><span className="nexora-swatch" style={{ backgroundColor: '#FFFFFF' }} /><strong>Cards</strong><code>#FFFFFF</code></div>
              <div><span className="nexora-swatch" style={{ backgroundColor: '#F8FAFC' }} /><strong>Background</strong><code>#F8FAFC</code></div>
              <div><span className="nexora-swatch" style={{ backgroundColor: '#E2E8F2' }} /><strong>Borders</strong><code>#E2E8F2</code></div>
            </div>
            <p className="nexora-caption">
              Reusable patterns named in the report include sidebar navigation,
              buttons, dashboard and task cards, status labels, tables and
              progress bars.
            </p>
          </CaseSection>

          <CaseSection number="08" title="Sign-in and Executive Dashboard" className="nexora-tinted nexora-wide-section">
            <p>
              The sign-in screen introduces the workspace. The dashboard
              brings together project activity, task status and team indicators.
              Figures in the dashboard are illustrative sample data.
            </p>
            <div className="nexora-shot-grid nexora-screen-grid">
              <ProjectScreenshot label="Sign in" alt="NEXORA sign-in screen with product introduction and workspace authentication form" src="/images/nexora/sign-in.png" />
              <ProjectScreenshot label="Executive dashboard · illustrative sample data" alt="NEXORA executive dashboard showing active projects, on-time delivery, overdue tasks, and team utilization with illustrative sample values" src="/images/nexora/executive-dashboard-home.png" />
            </div>
          </CaseSection>

          <CaseSection number="09" title="Project Management and Task Management" className="nexora-wide-section">
            <p>
              The project and task screens show the concept's tabular project
              view, active work and assigned tasks. People, dates, status and
              progress shown in these interfaces are sample content.
            </p>
            <div className="nexora-shot-grid nexora-screen-grid">
              <ProjectScreenshot label="Projects · detail view" alt="NEXORA projects table with project names, due dates and status" src="/images/nexora/project-management.png" />
              <ProjectScreenshot label="Active Tasks · detail view" alt="NEXORA active tasks screen with priority work cards and sample progress charts" src="/images/nexora/active-tasks-featured.png" />
              <ProjectScreenshot label="Task assignments · sample data" alt="NEXORA task assignment table with sample owners, projects, dates and progress" src="/images/nexora/task-details.png" />
            </div>
          </CaseSection>

          <CaseSection number="10" title="Team Management and Settings" className="nexora-tinted nexora-wide-section">
            <p>
              Team Management presents sample members, responsibilities and
              progress. Settings and the profile menu represent supporting
              workspace and account interfaces.
            </p>
            <div className="nexora-shot-grid nexora-screen-grid">
              <ProjectScreenshot label="Team Management · sample data" alt="NEXORA team management screen showing sample team members and assigned work" src="/images/nexora/team-management.png" />
              <ProjectScreenshot label="Settings and profile menu" alt="NEXORA workspace settings screen with profile menu open" src="/images/nexora/settings-screen.png" />
            </div>
          </CaseSection>

          <CaseSection number="11" title="Analytics and Reports" className="nexora-wide-section">
            <p>
              The current Analytics &amp; Reports screen contains summary
              cards only. Chart views and operational reporting are still to
              be designed; they are not presented as completed features.
            </p>
            <ProjectScreenshot
              label="Current Analytics & Reports screen · summary cards only"
              alt="NEXORA current analytics and reports screen showing summary cards; chart views are not yet designed"
              src="/images/nexora/analytics-reports.png"
            />
          </CaseSection>

          <CaseSection number="12" title="Prototype and Self-Review" className="nexora-tinted">
            <p>
              The report describes an interactive Figma prototype that I
              reviewed by clicking through it to check navigation and
              interactions. The prototype journeys still need verification,
              and the concept is not a deployed product.
            </p>
            <a className="nexora-inline-link" href={figmaUrl} target="_blank" rel="noreferrer">
              Open the NEXORA Figma file <ArrowIcon diagonal />
            </a>
            <blockquote className="nexora-disclosure">
              No external users took part. This was a self-review and
              prototype walkthrough, not formal usability testing or user
              validation. The report identifies visual inconsistencies,
              duplicate content, navigation differences and unfinished
              elements; fixes are not claimed as complete here.
            </blockquote>
          </CaseSection>

          <CaseSection number="13" title="Design Challenges and Learnings">
            <p>
              The report identifies navigation consistency, clear analytics,
              balancing information density with readability and reusable
              components as design challenges.
            </p>
            <ul className="nexora-learning-list">
              <li>
                A clear information architecture supports navigation across
                enterprise dashboard modules.
              </li>
              <li>
                Reusable components and cross-screen consistency help keep
                distinct product areas visually connected.
              </li>
              <li>
                Feedback from people in the intended roles is a next step
                before treating the design assumptions as validated.
              </li>
            </ul>
          </CaseSection>

          <CaseSection number="14" title="Conclusion" className="nexora-tinted">
            <p>
              NEXORA is a self-initiated desktop concept exploring how
              project, task and team activity might be brought together. Its
              assumptions and current analytics limitations remain explicit;
              the next step described in the report is validation with people
              in the intended roles.
            </p>
            <div className="nexora-hero-links nexora-conclusion-links">
              <a className="nexora-button nexora-button-primary" href={figmaUrl} target="_blank" rel="noreferrer">
                Open Figma file <ArrowIcon diagonal />
              </a>
              <a className="nexora-button nexora-button-secondary" href={githubUrl} target="_blank" rel="noreferrer">
                View GitHub repository <ArrowIcon diagonal />
              </a>
            </div>
          </CaseSection>
        </div>
      </main>
      <footer className="nexora-footer">
        <div className="nexora-container">
          <a href="/" className="nexora-back-link">
            <ArrowIcon /> Back to portfolio
          </a>
          <span>Kesava Kumar S · NEXORA Concept Case Study</span>
        </div>
      </footer>
    </div>
  )
}

export default NEXORACaseStudy
