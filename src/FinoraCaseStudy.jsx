import { useEffect } from 'react'
import './FinoraCaseStudy.css'
import PortfolioImage from './PortfolioImage.jsx'

const figmaUrl =
  'https://www.figma.com/design/Yf7UvmIM8QJUaUq06czB0E/FINORA?node-id=0-1'
const githubUrl =
  'https://github.com/kesavakumar2006/FINORA-Product-Design'

const designAreas = [
  'Dashboard',
  'Transactions',
  'Budgets',
  'Recurring Payments',
  'Analytics and Insights',
  'Settings',
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="finora-arrow"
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
    <figure className={`finora-shot ${variant}`}>
      <PortfolioImage
        src={src}
        alt={alt}
        placeholder={label}
        className="finora-shot-frame"
        loading={variant === 'finora-cover-shot' ? 'eager' : 'lazy'}
      />
      <figcaption>{label}</figcaption>
    </figure>
  )
}

function CaseSection({ number, title, children, className = '' }) {
  const headingId = `finora-section-${number}`

  return (
    <section className={`finora-section ${className}`} aria-labelledby={headingId}>
      <div className="finora-section-heading">
        <span>{number}</span>
        <h2 id={headingId}>{title}</h2>
      </div>
      <div className="finora-section-content">{children}</div>
    </section>
  )
}

function FINORANavigation() {
  return (
    <header className="finora-header">
      <a className="finora-back-link" href="/" aria-label="Back to portfolio home">
        <ArrowIcon />
        <span>Back to portfolio</span>
      </a>
      <a className="finora-header-brand" href="/" aria-label="Kesava Kumar S home">
        Kesava Kumar S
      </a>
      <a className="finora-header-home" href="/#work">
        All work
      </a>
    </header>
  )
}

function FINORACaseStudy() {
  useEffect(() => {
    const title = 'FINORA Case Study | Kesava Kumar S'
    const description =
      'Independent conceptual personal finance product design case study. FINORA is not a real financial service.'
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
    <div className="finora-case-page">
      <FINORANavigation />
      <main>
        <section className="finora-hero">
          <div className="finora-container">
            <p className="finora-eyebrow">Independent conceptual project</p>
            <h1>FINORA</h1>
            <p className="finora-hero-description">
              Exploring a more considered way to understand and manage
              personal finances.
            </p>
            <p className="finora-concept-note">
              A product design concept — not a real financial service. No live
              bank or UPI integrations are represented.
            </p>
            <dl className="finora-meta">
              <div>
                <dt>Domain</dt>
                <dd>Personal Finance Management</dd>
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
                <dt>Platforms</dt>
                <dd>Desktop and mobile</dd>
              </div>
            </dl>
            <div className="finora-hero-links">
              <a className="finora-button finora-button-primary" href={figmaUrl} target="_blank" rel="noreferrer">
                Open Figma file <ArrowIcon diagonal />
              </a>
              <a className="finora-button finora-button-secondary" href={githubUrl} target="_blank" rel="noreferrer">
                View GitHub repository <ArrowIcon diagonal />
              </a>
            </div>
            <ProjectScreenshot
              label="Analytics, desktop · illustrative sample data"
              alt="FINORA desktop analytics screen showing monthly expense trends and payment-method mix with illustrative figures"
              src="/images/finora/desktop-02.png"
              variant="finora-cover-shot"
            />
          </div>
        </section>

        <div className="finora-container finora-case-content">
          <CaseSection number="01" title="Project Overview">
            <p>
              FINORA is an independent conceptual personal finance management
              product design project. It explores how budgeting, expense
              tracking, dashboards, analytics and financial insights could
              come together across desktop and mobile experiences.
            </p>
            <p>
              FINORA is a design concept, not a financial service. Its
              interface figures are illustrative sample data; it does not
              connect to real accounts or represent live banking or UPI
              integrations.
            </p>
          </CaseSection>

          <CaseSection number="02" title="Problem Statement" className="finora-tinted">
            <div className="finora-statement">
              <p>
                Managing personal finances involves tracking expenses,
                understanding spending habits, planning budgets and reviewing
                activity across categories. When this information is hard to
                organize, it can be difficult to keep an overview of spending
                and budget progress.
              </p>
              <h3>Design Challenge</h3>
              <p>
                How might we design an intuitive financial platform that helps
                people track expenses, manage budgets, and understand their
                financial habits?
              </p>
              <span>
                The problem is the report's design assumption, not a finding
                from formal user research. The design challenge is a working
                framing supplied for this portfolio.
              </span>
            </div>
          </CaseSection>

          <CaseSection number="03" title="Project Goals">
            <div className="finora-goal-grid">
              <article>
                <span>01</span>
                <h3>Make finances easier to scan</h3>
                <p>
                  Explore a dashboard that organizes budgets, expenses and
                  summaries clearly.
                </p>
              </article>
              <article>
                <span>02</span>
                <h3>Support budgeting awareness</h3>
                <p>
                  Present budgeting concepts and expense activity in a way that
                  is easy to understand.
                </p>
              </article>
              <article>
                <span>03</span>
                <h3>Design across devices</h3>
                <p>
                  Create complementary desktop and mobile experiences with
                  attention to accessibility.
                </p>
              </article>
              <article>
                <span>04</span>
                <h3>Organize transaction activity</h3>
                <p>
                  Make expense and recurring-payment activity easier to review.
                </p>
              </article>
              <article>
                <span>05</span>
                <h3>Surface spending patterns</h3>
                <p>
                  Explore visual summaries that help people review their
                  financial activity.
                </p>
              </article>
              <article>
                <span>06</span>
                <h3>Use a clear visual hierarchy</h3>
                <p>
                  Keep key finance information legible and organized across
                  the interface.
                </p>
              </article>
            </div>
          </CaseSection>

          <CaseSection number="04" title="Intended Audience and Research Approach" className="finora-tinted">
            <p>
              The report names young professionals, students and early earners,
              and budget-conscious people as intended audiences. These are
              assumptions, not validated user segments.
            </p>
            <ul className="finora-learning-list">
              <li>Research consisted of personal exploration; no formal interviews or surveys were conducted.</li>
              <li>Hypotheses include the value of clear financial overviews, understandable budget progress, expense categories and visual summaries.</li>
              <li>The report identifies feedback from people who regularly manage budgets and expenses as a next step.</li>
            </ul>
          </CaseSection>

          <CaseSection number="05" title="Information Architecture">
            <p>
              The report organizes the concept into these connected product
              areas:
            </p>
            <ul className="finora-module-list">
              {designAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <p>
              The dashboard groups balance, savings, cash flow, categories and
              upcoming bills. Transactions provide search and filters;
              budgets show category progress; recurring payments group
              scheduled bills and AutoPay; analytics and insights summarize
              activity; settings cover profile and preferences.
            </p>
          </CaseSection>

          <CaseSection number="06" title="Main User Flows" className="finora-tinted">
            <p>
              These routes are described in the report. The prototype
              connections still need verification.
            </p>
            <div className="finora-flow-list">
              <p><span>01</span> Dashboard <ArrowIcon /> Financial summary</p>
              <p><span>02</span> Dashboard <ArrowIcon /> Transactions <ArrowIcon /> Payment detail</p>
              <p><span>03</span> Dashboard <ArrowIcon /> Budgets <ArrowIcon /> Budget progress</p>
              <p><span>04</span> Dashboard <ArrowIcon /> Analytics <ArrowIcon /> Insights</p>
            </div>
          </CaseSection>

          <CaseSection number="07" title="Visual Design and Design System">
            <p>
              The report describes a clean light interface, a blue-led
              palette, amber and green status labels, and reusable patterns.
              It does not include a separate design-system screenshot; the
              Figma font name and type scale remain to be confirmed.
            </p>
            <p className="finora-caption">
              Separate wireframe screens are not included in the report.
              Available desktop and mobile interface screens are shown below;
              no additional wireframe stages are invented.
            </p>
            <div className="finora-token-grid" aria-label="FINORA colors from the case-study report">
              <div><span className="finora-swatch" style={{ backgroundColor: '#1746C7' }} /><strong>Primary blue</strong><code>#1746C7</code></div>
              <div><span className="finora-swatch" style={{ backgroundColor: '#14213D' }} /><strong>Dark text</strong><code>#14213D</code></div>
              <div><span className="finora-swatch" style={{ backgroundColor: '#FFFFFF' }} /><strong>Cards</strong><code>#FFFFFF</code></div>
              <div><span className="finora-swatch" style={{ backgroundColor: '#F5F8FE' }} /><strong>Background</strong><code>#F5F8FE</code></div>
              <div><span className="finora-swatch" style={{ backgroundColor: '#E9F0FF' }} /><strong>Blue tint</strong><code>#E9F0FF</code></div>
            </div>
            <p className="finora-caption">
              Reusable components named in the report include sidebar and
              bottom-bar navigation, summary cards, buttons, filters, progress
              bars, status labels, transaction rows and charts.
            </p>
          </CaseSection>

          <CaseSection number="08" title="Financial Dashboard" className="finora-tinted finora-wide-section">
            <p>
              The desktop dashboard brings together remaining balance,
              monthly savings and expenses, savings progress, category
              spending, recent transactions and upcoming bills. The mobile
              concept adapts the financial overview for a smaller screen.
              Displayed amounts and listed services are illustrative sample
              content, not live financial data or connected integrations.
            </p>
            <div className="finora-shot-grid finora-screen-grid finora-dashboard-grid">
              <ProjectScreenshot
                label="Desktop cash flow dashboard · illustrative sample data"
                alt="FINORA desktop cash flow dashboard showing remaining balance, monthly savings and expenses, savings progress, a six-month cash-flow chart, spending by category, recent transactions and upcoming bills"
                src="/images/finora/dashboard-desktop.png"
                variant="finora-desktop-dashboard-shot"
              />
              <ProjectScreenshot
                label="Mobile dashboard · upper section"
                alt="FINORA mobile dashboard concept with balance, savings, expenses, cash flow, categories and upcoming bills"
                src="/images/finora/mobile-01.png"
                variant="finora-mobile-dashboard-shot"
              />
            </div>
          </CaseSection>

          <CaseSection number="09" title="Transactions and Budgets" className="finora-wide-section">
            <p>
              The report shows the transaction list on desktop and mobile,
              plus a mobile category-budget view. Values and entries are
              illustrative, not live financial data.
            </p>
            <div className="finora-shot-grid finora-screen-grid">
              <ProjectScreenshot label="Transactions, desktop" alt="FINORA desktop transactions table with sample payment dates, categories and methods" src="/images/finora/desktop-05.png" />
              <ProjectScreenshot label="Transactions, mobile" alt="FINORA mobile transaction list with sample amounts and categories" src="/images/finora/mobile-02.png" />
              <ProjectScreenshot label="Budgets, mobile" alt="FINORA mobile budgets view with category limits and progress indicators" src="/images/finora/mobile-03.png" />
            </div>
          </CaseSection>

          <CaseSection number="10" title="Recurring Payments" className="finora-tinted finora-wide-section">
            <p>
              The recurring-payment screens organize scheduled items, due
              dates, AutoPay methods and reminders across the desktop and
              mobile concepts. They do not represent connected payment
              services.
            </p>
            <div className="finora-shot-grid finora-screen-grid">
              <ProjectScreenshot label="Recurring payments, desktop" alt="FINORA desktop recurring payments screen with scheduled sample payments and reminders" src="/images/finora/desktop-01.png" />
              <ProjectScreenshot label="Recurring payments, mobile" alt="FINORA mobile recurring payments view with scheduled sample items" src="/images/finora/mobile-04.png" />
            </div>
          </CaseSection>

          <CaseSection number="11" title="Analytics and Insights" className="finora-wide-section">
            <p>
              Analytics presents monthly expense patterns and payment-method
              mix. Insights are plain-language summaries based on recorded
              sample data; no prediction algorithm or forecasting engine has
              been built.
            </p>
            <div className="finora-shot-grid finora-screen-grid">
              <ProjectScreenshot label="Analytics, desktop · illustrative sample data" alt="FINORA desktop analytics screen with illustrative monthly expenses and payment-method mix" src="/images/finora/desktop-02.png" />
              <ProjectScreenshot label="Insights, desktop · sample-data summaries" alt="FINORA desktop insights screen showing plain-language highlights based on sample data" src="/images/finora/desktop-03.png" />
            </div>
          </CaseSection>

          <CaseSection number="12" title="Responsive Desktop and Mobile Design" className="finora-tinted finora-wide-section">
            <p>
              The report pairs desktop and mobile versions of transactions,
              recurring payments and analytics. These comparisons show the
              design direction across screen sizes, not usability outcomes.
              The report also includes desktop settings and mobile insights.
            </p>
            <div className="finora-shot-grid finora-responsive-grid">
              <ProjectScreenshot label="Transactions, desktop" alt="FINORA desktop transactions screen for cross-device comparison" src="/images/finora/desktop-05.png" />
              <ProjectScreenshot label="Transactions, mobile" alt="FINORA mobile transactions screen for cross-device comparison" src="/images/finora/mobile-02.png" />
              <ProjectScreenshot label="Analytics, desktop · illustrative sample data" alt="FINORA desktop analytics screen for cross-device comparison" src="/images/finora/desktop-02.png" />
              <ProjectScreenshot label="Analytics, mobile · illustrative sample data" alt="FINORA mobile analytics screen showing compact expense summaries" src="/images/finora/mobile-07.png" />
              <ProjectScreenshot label="Settings, desktop · email hidden" alt="FINORA desktop settings screen with email hidden in the report" src="/images/finora/desktop-04.png" />
              <ProjectScreenshot label="Insights, mobile · sample-data summaries" alt="FINORA mobile insights screen with plain-language sample-data summaries" src="/images/finora/mobile-06.png" />
            </div>
          </CaseSection>

          <CaseSection number="13" title="Prototype and Self-Review">
            <p>
              The report states that I created the FINORA design and
              interactive prototype in Figma and tested it to demonstrate
              navigation between screens. It does not specify the review
              method or paths checked, and the prototype connections still
              need verification.
            </p>
            <a className="finora-inline-link" href={figmaUrl} target="_blank" rel="noreferrer">
              Open the FINORA Figma file <ArrowIcon diagonal />
            </a>
            <blockquote className="finora-disclosure">
              The report does not document the testing method, areas reviewed,
              issues found or changes made. No formal usability testing or
              external user validation is claimed. FINORA is not a live
              financial service and does not connect to real accounts.
            </blockquote>
          </CaseSection>

          <CaseSection number="14" title="Design Challenges and Learnings" className="finora-tinted">
            <p>
              The report identifies information overcrowding, navigation,
              understandable charts and summaries, and desktop/mobile
              consistency as design challenges.
            </p>
            <ul className="finora-learning-list">
              <li>
                Clear structure and hierarchy matter when presenting personal
                finance information.
              </li>
              <li>
                Responsive layouts need consistent priorities across desktop
                and mobile.
              </li>
              <li>
                Validation with people who manage budgets and expenses remains
                a next step, not a completed research outcome.
              </li>
            </ul>
          </CaseSection>

          <CaseSection number="15" title="Conclusion">
            <p>
              FINORA explores how budgets, expenses, recurring payments,
              analytics and insights might be organized across desktop and
              mobile. The figures are sample data; the report's screen count,
              type scale and prototype/testing details remain to be confirmed
              or documented.
            </p>
            <div className="finora-hero-links finora-conclusion-links">
              <a className="finora-button finora-button-primary" href={figmaUrl} target="_blank" rel="noreferrer">
                Open Figma file <ArrowIcon diagonal />
              </a>
              <a className="finora-button finora-button-secondary" href={githubUrl} target="_blank" rel="noreferrer">
                View GitHub repository <ArrowIcon diagonal />
              </a>
            </div>
          </CaseSection>
        </div>
      </main>
      <footer className="finora-footer">
        <div className="finora-container">
          <a href="/" className="finora-back-link">
            <ArrowIcon /> Back to portfolio
          </a>
          <span>Kesava Kumar S · FINORA Concept Case Study</span>
        </div>
      </footer>
    </div>
  )
}

export default FINORACaseStudy
