import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react'
import { PORTFOLIO_DATA } from './data/portfolio'

const CATEGORIES = ['All', 'Web Apps', 'Tools']

export default function App() {
  const [theme, setTheme] = useState('dark')
  const [activeCategory, setActiveCategory] = useState('All')
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', text: '' })

  const apiBase = import.meta.env.VITE_API_URL || ''

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const filteredProjects =
    activeCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.email}`
    }
  }

  const handleContactSubmit = async (event) => {
    event.preventDefault()
    setStatus({ state: 'submitting', text: '' })
    try {
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await response.json()
      if (!response.ok) {
        setStatus({ state: 'error', text: data.error || 'Failed to send message.' })
        return
      }
      setForm({ name: '', email: '', message: '' })
      setStatus({ state: 'success', text: data.message || 'Thanks! Message received.' })
    } catch {
      setStatus({
        state: 'error',
        text: 'Could not reach the server. Please try again or email directly.',
      })
    }
  }

  return (
    <div className="page-shell">
      <div className="ambient-glow" aria-hidden="true" />

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">{PORTFOLIO_DATA.monogram}</span>
            <span>{PORTFOLIO_DATA.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#experience" className="nav-hide-sm">
              Experience
            </a>
            <a href="#contact">Contact</a>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </nav>
        </div>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.availability}</span>
          </div>

          <h1 className="hero-title">{PORTFOLIO_DATA.headline}</h1>
          <p className="hero-bio">{PORTFOLIO_DATA.bio}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              View Selected Work
              <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get in Touch
            </a>

            <div className="social-row">
              <a
                href={PORTFOLIO_DATA.socials.github}
                target="_blank"
                rel="noreferrer"
                className="icon-link"
                aria-label="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={PORTFOLIO_DATA.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-link"
                aria-label="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href={`mailto:${PORTFOLIO_DATA.email}`}
                className="icon-link"
                aria-label="Email"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>
        </section>

        <section id="work" className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">Selected Work</span>
              <h2 className="section-title">Projects &amp; Experiments</h2>
            </div>

            <div className="filter-group" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="project-card">
                <div>
                  <div className="project-top">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-year">{project.year}</span>
                  </div>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-footer">
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      Code
                    </a>
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-header">
            <div>
              <span className="section-kicker">Background</span>
              <h2 className="section-title">Experience &amp; Toolkit</h2>
            </div>
          </div>

          <div className="two-col">
            <div className="timeline">
              {PORTFOLIO_DATA.experience.map((item) => (
                <div key={`${item.company}-${item.period}`} className="timeline-item">
                  <div className="timeline-head">
                    <div>
                      <span className="timeline-role">{item.role}</span>{' '}
                      <span className="timeline-company">@ {item.company}</span>
                    </div>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <p className="timeline-summary">{item.summary}</p>
                </div>
              ))}
            </div>

            <div className="skills-stack">
              {PORTFOLIO_DATA.skills.map((group) => (
                <div key={group.group}>
                  <h3 className="skill-group-title">{group.group}</h3>
                  <div className="skill-pills">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact-card contact-grid">
            <div className="contact-copy">
              <span className="section-kicker">Contact</span>
              <h3>Let&apos;s build something together</h3>
              <p>
                Open to full-time roles, advisory work, and select freelance collaborations.
                Based in {PORTFOLIO_DATA.location}.
              </p>

              <div className="contact-actions" style={{ marginTop: 20 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied' : PORTFOLIO_DATA.email}
                </button>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                  minLength={2}
                  maxLength={100}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell me about your project or idea..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                required
                minLength={10}
                maxLength={2000}
              />
              <div className="form-footer">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.state === 'submitting'}
                >
                  <Mail size={16} />
                  {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
                {status.text && (
                  <span
                    className={`form-status ${
                      status.state === 'error' ? 'is-error' : 'is-success'
                    }`}
                  >
                    {status.text}
                  </span>
                )}
              </div>
            </form>
          </div>
        </section>

        <footer className="footer">
          <span>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name}
          </span>
          <span>Built with React &amp; Vite</span>
        </footer>
      </main>
    </div>
  )
}

