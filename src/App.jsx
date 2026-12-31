import { useState } from 'react'
import './App.css'
import FinoraCaseStudy from './FinoraCaseStudy.jsx'
import NexoraCaseStudy from './NexoraCaseStudy.jsx'
import PortfolioImage from './PortfolioImage.jsx'

const projects = [
  {
    name: 'NEXORA',
    category: 'Enterprise operations · Product design',
    description:
      'A self-initiated desktop concept exploring a centralized workspace for project information, task assignments, team activity and operational reporting.',
    role: 'Product Designer',
    tool: 'Figma',
    projectType: 'Independent conceptual project',
    figmaUrl:
      'https://www.figma.com/design/x5Ym9xbkTqJKxFFHgudkgk/nexora?node-id=0-1',
    githubUrl:
      'https://github.com/kesavakumar2006/NEXORA-Product-Design',
    caseStudyUrl: '/projects/nexora',
    image: '/images/nexora/task-analytics-featured.png',
    visualProblem:
      'When project information, task assignments, team activities and reports are managed separately, understanding overall progress can become difficult.',
    visualTransition:
      'A centralized experience for operational visibility.',
    solutionLabel: 'Active tasks · illustrative sample data',
    supportingScreens: [
      {
        label: 'Projects',
        src: '/images/nexora/project-management.png',
        alt: 'NEXORA project management screen',
      },
      {
        label: 'Active tasks',
        src: '/images/nexora/active-tasks-featured.png',
        alt: 'NEXORA active tasks screen',
      },
      {
        label: 'Team',
        src: '/images/nexora/team-management.png',
        alt: 'NEXORA team management screen',
      },
    ],
    theme: 'nexora',
  },
  {
    name: 'FINORA',
    category: 'Personal finance · Product design',
    description:
      'A self-initiated personal-finance concept exploring budgeting, expense tracking, dashboards, analytics and insights across desktop and mobile.',
    role: 'Product Designer',
    tool: 'Figma',
    projectType: 'Independent conceptual project',
    figmaUrl:
      'https://www.figma.com/design/Yf7UvmIM8QJUaUq06czB0E/FINORA?node-id=0-1',
    githubUrl:
      'https://github.com/kesavakumar2006/FINORA-Product-Design',
    caseStudyUrl: '/projects/finora',
    image: '/images/finora/desktop-02.png',
    visualProblem:
      'When financial activity is difficult to organize, it can be harder to keep an overview of spending and budget progress.',
    visualTransition:
      'A clearer structure for reviewing spending and budgets.',
    solutionLabel: 'Analytics · illustrative sample data',
    supportingScreens: [
      {
        label: 'Transactions',
        src: '/images/finora/desktop-05.png',
        alt: 'FINORA transactions screen',
      },
      {
        label: 'Recurring',
        src: '/images/finora/desktop-01.png',
        alt: 'FINORA recurring payments screen',
      },
      {
        label: 'Mobile dashboard',
        src: '/images/finora/mobile-01.png',
        alt: 'FINORA mobile dashboard concept',
        mobile: true,
      },
    ],
    theme: 'finora',
  },
]

const otherProjects = [
  {
    name: 'AI Legacy Modernizer',
    image: '/images/legacy-modernizer/images.jpg',
    category: 'AI-assisted developer tool',
    description:
      'A web-based application designed to analyze legacy JavaScript code, visualize its structure and provide AI-assisted suggestions for modernization.',
    technologies: [
      'React',
      'React Router',
      'Axios',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'JavaScript AST analysis',
    ],
  },
  {
    name: 'Gamified Recycling System / EcoScan',
    image: '/images/ecoscan/access-portal.png',
    category: 'Team project · Gamified recycling system',
    description:
      'A team project combining browser-based waste classification, an interactive web application, Arduino-controlled smart dustbin hardware and gamification to encourage proper waste segregation.',
    technologies: [
      'TensorFlow.js',
      'MobileNet',
      'JavaScript',
      'Arduino',
      'Web technologies',
    ],
    features: [
      'Image and voice-based waste input',
      'Recyclable and non-recyclable categories',
      'Arduino smart dustbin with LED and buzzer feedback',
      'User points, dashboard and admin leaderboard',
      'Accessibility modes',
    ],
  },
  {
    name: 'Hand Gesture Recognition System',
    image: '/images/gesture-recognition/hand-gesture-recognition.jpg',
    category: 'Team project · Human-computer interaction',
    description:
      'A team project exploring webcam-based human-computer interaction through hand landmark detection and gesture recognition.',
    technologies: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
      'MQTT',
      'REST APIs',
    ],
  },
]

const internships = [
  { company: 'Zidio', domain: 'UI/UX Design' },
  { company: 'Interpe', domain: 'UI/UX Design' },
  { company: 'Multitech', domain: 'IoT / IIoT / Robotics' },
  { company: 'Sritech', domain: 'IoT / M2M' },
]

const skillGroups = [
  {
    name: 'Product & UX Design',
    skills: [
      'Product Thinking',
      'User Research Concepts',
      'User Flows',
      'Wireframing',
      'UI Design',
      'Prototyping',
      'Responsive Design',
      'Design Systems',
    ],
    featured: true,
  },
  { name: 'Design Tools', skills: ['Figma'] },
  {
    name: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    name: 'Backend & Programming',
    skills: ['Java', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    name: 'Emerging Technologies',
    skills: ['AI/ML', 'Deep Learning', 'Computer Vision', 'IoT', 'Cloud Computing'],
  },
]

const certifications = [
  {
    name: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services (AWS)',
    issued: 'December 5, 2026',
    expires: 'December 5, 2029',
    featured: true,
  },
  { name: 'Oracle Java SE 11', issuer: 'Oracle' },
  { name: 'Internet of Things (IoT)', issuer: 'NPTEL', prefix: 'NPTEL – ' },
  {
    name: 'Industrial Internet of Things (IIoT)',
    issuer: 'NPTEL',
    prefix: 'NPTEL – ',
  },
  { name: 'Blockchain', issuer: 'NPTEL', prefix: 'NPTEL – ' },
  { name: 'Entrepreneurship', issuer: 'NPTEL', prefix: 'NPTEL – ' },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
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

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Kesava Kumar, home">
        <span className="wordmark-mark">K</span>
        <span>Kesava Kumar S</span>
      </a>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        className={`main-nav${menuOpen ? ' is-open' : ''}`}
        id="main-navigation"
        aria-label="Main navigation"
      >
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="#other-projects" onClick={() => setMenuOpen(false)}>Other Projects</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Contact <ArrowIcon diagonal />
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section page-width" id="home">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">
          Aspiring Product Designer <span aria-hidden="true">|</span> UI/UX Designer
        </p>
        <h1>
          Kesava Kumar S. <span>Designing with purpose.</span>
        </h1>
        <p className="hero-description">
          I&apos;m pursuing B.E. Computer Science and Design. I enjoy
          understanding user problems and creating intuitive, meaningful
          digital experiences by combining usability, functionality and visual clarity.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore My Work <ArrowIcon />
          </a>
          <a className="text-link" href="#contact">
            Get In Touch <ArrowIcon diagonal />
          </a>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-art-grid" aria-hidden="true" />
        <PortfolioImage
          src="/images/profile-headshot.png"
          alt="Professional headshot of Kesava Kumar S. in a black suit"
          placeholder="Profile photo unavailable"
          className="hero-profile-image"
          loading="eager"
        />
      </div>
      <a className="scroll-cue" href="#work">
        <span className="scroll-line" />
        Scroll to explore
      </a>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-showcase project-${project.theme}`}>
      <div className={`project-art project-art-${project.theme}`}>
        <div className="project-story">
          <div className="project-problem-panel">
            <p className="project-story-label">
              <span>01</span> The challenge
            </p>
            <p className="project-problem-copy">{project.visualProblem}</p>
            <p className="project-transition-copy">{project.visualTransition}</p>
            <div className="project-fragment-grid">
              {project.supportingScreens.map((screen) => (
                <figure
                  className={`project-fragment${screen.mobile ? ' project-fragment-mobile' : ''}`}
                  key={screen.label}
                >
                  <PortfolioImage
                    src={screen.src}
                    alt={screen.alt}
                    placeholder={`${project.name} ${screen.label} screen`}
                    className="project-fragment-image"
                    loading="eager"
                  />
                  <figcaption>{screen.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
          <div className="project-story-connector" aria-hidden="true">
            <ArrowIcon />
          </div>
          <div className="project-solution-panel">
            <p className="project-story-label">
              <span>02</span> Designed response
            </p>
            <PortfolioImage
              src={project.image}
              alt={`${project.name} ${project.solutionLabel} interface screenshot`}
              placeholder={`${project.name} ${project.solutionLabel} screenshot`}
              className="project-solution-image"
              loading="eager"
            />
            <p className="project-solution-label">{project.solutionLabel}</p>
          </div>
        </div>
      </div>
      <div className="project-info">
        <p className="project-index">
          <span>{project.theme === 'nexora' ? '01' : '02'}</span>
          Featured case study
        </p>
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <dl className="project-details">
          <div>
            <dt>Project type</dt>
            <dd>{project.projectType}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>{project.tool}</dd>
          </div>
        </dl>
        <div className="project-links" aria-label={`${project.name} project links`}>
          {project.caseStudyUrl && (
            <a
              className="project-case-study-link"
              href={project.caseStudyUrl}
              aria-label={`Read the ${project.name} case study`}
            >
              View Full Case Study <ArrowIcon />
            </a>
          )}
          <a
            href={project.figmaUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.name} in Figma (opens in a new tab)`}
          >
            Figma <ArrowIcon diagonal />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
          >
            GitHub <ArrowIcon diagonal />
          </a>
        </div>
      </div>
    </article>
  )
}

function FeaturedProjects() {
  return (
    <section className="work-section" id="work">
      <div className="page-width">
        <div className="section-heading project-section-heading">
          <div className="project-section-title">
            <p className="eyebrow section-eyebrow">Selected product design work</p>
            <h2>Featured projects<span>.</span></h2>
          </div>
          <p className="section-intro">
            Independent concepts exploring considered digital experiences.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function OtherProjectCard({ project }) {
  return (
    <article className="other-project-card">
      <PortfolioImage
        src={project.image}
        alt={`${project.name} project preview`}
        placeholder={`${project.name} project image`}
        className="other-project-preview"
      />
      <div className="other-project-content">
        <p className="other-project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="other-project-description">{project.description}</p>
        {project.features && (
          <ul className="other-project-features">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
        <div className="technology-list" aria-label="Technologies used">
          {project.technologies.map((technology) => (
            <span className="technology-tag" key={technology}>
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function OtherProjects() {
  return (
    <section className="other-projects-section" id="other-projects">
      <div className="page-width">
        <div className="other-projects-heading">
          <div>
            <p className="eyebrow section-eyebrow">Beyond product design</p>
            <h2>Other Projects<span>.</span></h2>
          </div>
          <p>
            Exploring technology, solving problems and building practical
            digital solutions.
          </p>
        </div>
        <div className="other-projects-grid">
          {otherProjects.map((project) => (
            <OtherProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function InternshipCard({ internship }) {
  return (
    <article className="internship-card">
      <div className="internship-card-top">
        <span className="internship-category">Internship</span>
        <span className="internship-status">
          <span className="internship-status-dot" aria-hidden="true" />
          Completed
        </span>
      </div>
      <h3>{internship.company}</h3>
      <p className="internship-domain">{internship.domain}</p>
    </article>
  )
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="page-width">
        <div className="experience-heading">
          <div>
            <p className="eyebrow section-eyebrow">Practical exposure</p>
            <h2>Experience<span>.</span></h2>
          </div>
          <p>
            Learning, exploring and gaining practical exposure through
            internship experiences.
          </p>
        </div>
        <div className="internship-grid">
          {internships.map((internship) => (
            <InternshipCard
              key={internship.company}
              internship={internship}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillGroup({ group }) {
  return (
    <article
      className={`skill-group${group.featured ? ' skill-group-featured' : ''}`}
    >
      <h3>{group.name}</h3>
      <ul className="skill-list">
        {group.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  )
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="page-width">
        <div className="skills-heading">
          <div>
            <p className="eyebrow section-eyebrow">Tools and capabilities</p>
            <h2>Skills<span>.</span></h2>
          </div>
          <p>
            A growing set of design and technology skills I bring to learning
            and building digital products.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <SkillGroup key={group.name} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CertificationCard({ certification }) {
  const certificationName = certification.prefix
    ? `${certification.prefix}${certification.name}`
    : certification.name

  return (
    <article
      className={`certification-card${certification.featured ? ' certification-card-featured' : ''}`}
    >
      <p className="certification-issuer">{certification.issuer}</p>
      <h3>{certificationName}</h3>
      {certification.featured && (
        <dl className="certification-dates">
          <div>
            <dt>Issued</dt>
            <dd>{certification.issued}</dd>
          </div>
          <div>
            <dt>Expires</dt>
            <dd>{certification.expires}</dd>
          </div>
        </dl>
      )}
    </article>
  )
}

function Certifications() {
  const featuredCertification = certifications.find(
    (certification) => certification.featured,
  )
  const otherCertifications = certifications.filter(
    (certification) => !certification.featured,
  )

  return (
    <section className="certifications-section" id="certifications">
      <div className="page-width">
        <div className="certifications-heading">
          <div>
            <p className="eyebrow section-eyebrow">Learning and credentials</p>
            <h2>Certifications<span>.</span></h2>
          </div>
        </div>
        <div className="certifications-layout">
          {featuredCertification && (
            <CertificationCard certification={featuredCertification} />
          )}
          <div className="certifications-grid">
            {otherCertifications.map((certification) => (
              <CertificationCard
                key={certification.name}
                certification={certification}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const designPrinciples = [
  {
    number: '01',
    title: 'User-Centered Thinking',
    description:
      'Understand user needs and design experiences around real problems.',
  },
  {
    number: '02',
    title: 'Simplicity and Clarity',
    description:
      'Create interfaces that are intuitive, organized and easy to use.',
  },
  {
    number: '03',
    title: 'Design Meets Technology',
    description:
      'Combine design thinking with technical understanding to create practical digital experiences.',
  },
]

function PhilosophyCard({ principle }) {
  return (
    <article className="philosophy-card">
      <span className="philosophy-number">{principle.number}</span>
      <h3>{principle.title}</h3>
      <p>{principle.description}</p>
    </article>
  )
}

function EducationCard() {
  return (
    <article className="education-card">
      <span className="education-label">Education</span>
      <h3>Bachelor of Engineering (B.E.)</h3>
      <p className="education-department">Computer Science and Design</p>
      <p className="education-institution">SRM Easwari Engineering College</p>
      <div className="education-timeline">
        <span className="education-dot" aria-hidden="true" />
        <span>Undergraduate degree</span>
      </div>
    </article>
  )
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="page-width">
        <div className="about-intro">
          <div className="about-heading">
            <p className="eyebrow section-eyebrow">A little about me</p>
            <h2>About Me<span>.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m Kesava Kumar S, an aspiring Product Designer pursuing a
              B.E. in Computer Science and Design. I enjoy designing digital
              products, understanding user problems and creating intuitive
              experiences.
            </p>
            <p>
              My background in technology helps me understand how digital
              products work, while my interest in design motivates me to make
              them more useful, accessible and visually clear.
            </p>
            <p>
              I&apos;m continuously developing my skills in product thinking,
              UX research fundamentals, wireframing, UI design, prototyping and
              design systems.
            </p>
          </div>
        </div>

        <div className="about-lower">
          <EducationCard />
          <div className="philosophy">
            <div className="philosophy-heading">
              <p className="eyebrow">How I approach design</p>
              <h3>Design philosophy</h3>
            </div>
            <div className="philosophy-grid">
              {designPrinciples.map((principle) => (
                <PhilosophyCard
                  key={principle.number}
                  principle={principle}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactIcon({ type }) {
  const paths = {
    email: (
      <>
        <rect x="3.5" y="5" width="17" height="14" rx="2" />
        <path d="m4.5 7 7.5 5.5L19.5 7" />
      </>
    ),
    linkedin: (
      <>
        <path d="M5 8.5v10M5 5.5v.1M9.5 18.5v-6a3 3 0 0 1 6 0v6M9.5 12.5v6" />
        <rect x="3" y="3" width="18" height="18" rx="3" />
      </>
    ),
    github: (
      <>
        <path d="M8 19c-4.2 1.3-4.2-2.1-5.8-2.6M13.8 21v-3.1a2.7 2.7 0 0 0-.8-2.1c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 17.2 6.5 4.3 4.3 0 0 0 17.1 3s-1 .0-3.3 1.6a11.5 11.5 0 0 0-6 0C5.5 3 4.5 3 4.5 3a4.3 4.3 0 0 0-.1 3.5A4.7 4.7 0 0 0 3.1 10c0 4.7 2.8 5.7 5.5 6a2.7 2.7 0 0 0-.8 2.1V21" />
        <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
      </>
    ),
  }

  return (
    <svg
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  )
}

function ContactLink({ type, label, href, external = false }) {
  return (
    <a
      className="contact-link"
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      aria-label={external ? `${label} (opens in a new tab)` : label}
    >
      <span className="contact-link-icon">
        <ContactIcon type={type} />
      </span>
      <span className="contact-link-copy">
        <span className="contact-link-label">{label}</span>
        <span className="contact-link-value">
          {type === 'email'
            ? 'kesavakumarkee2424@gmail.com'
            : type === 'linkedin'
              ? 'linkedin.com/in/kesava-kumar-sk2472006'
              : 'github.com/kesavakumar2006'}
        </span>
      </span>
      <ArrowIcon diagonal />
    </a>
  )
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="page-width contact-layout">
        <div className="contact-copy">
          <p className="eyebrow section-eyebrow">Get in touch</p>
          <h2>Let&apos;s Connect<span>.</span></h2>
          <p>
            I&apos;m open to Product Design, UI/UX Design, internship, and
            entry-level opportunities. Feel free to connect with me.
          </p>
          <p className="contact-name">Kesava Kumar S.</p>
        </div>
        <div className="contact-links" aria-label="Contact links">
          <ContactLink
            type="email"
            label="Email"
            href="mailto:kesavakumarkee2424@gmail.com"
          />
          <ContactLink
            type="linkedin"
            label="LinkedIn"
            href="https://www.linkedin.com/in/kesava-kumar-sk2472006/"
            external
          />
          <ContactLink
            type="github"
            label="GitHub"
            href="https://github.com/kesavakumar2006"
            external
          />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer page-width">
      <div className="footer-main">
        <div>
          <p className="eyebrow">Have a good one in mind?</p>
          <h2>Let’s make it<br />meaningful.</h2>
        </div>
        <a className="button button-light" href="#home">
          Back to top <ArrowIcon diagonal />
        </a>
      </div>
      <div className="footer-bottom">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">K</span>
          <span>Kesava Kumar S</span>
        </a>
        <p>Product Designer · UI/UX Designer</p>
        <p>© Kesava Kumar</p>
      </div>
    </footer>
  )
}

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

  if (currentPath === '/projects/nexora') {
    return <NexoraCaseStudy />
  }

  if (currentPath === '/projects/finora') {
    return <FinoraCaseStudy />
  }

  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <FeaturedProjects />
        <About />
        <OtherProjects />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
