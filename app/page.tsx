const projects = [
  {
    title: 'Handshake Project Write-up Skill',
    description: 'An AI skill that turns messy project notes into a 500-character Handshake write-up, tested on fresh cases.',
    href: 'https://github.com/Akshay-professor/handshake-project-writeup',
  },
  {
    title: 'ShelfSwap Support Agent',
    description: 'A refund agent with code guardrails that went from 3/8 to 8/8.',
    href: 'https://lambent-mooncake-e4fd09.netlify.app/',
  },
  {
    title: 'Flight Data Analyst Agent',
    description: 'Caught regressions in its playbook and got evals back to 6/6.',
    href: 'https://clever-pithivier-a7e008.netlify.app/',
  },
  {
    title: 'Campus Tickets Playwright Suite',
    description: '21 browser tests that caught 5 of 5 hidden bugs.',
    href: 'https://sparkling-gecko-f32add.netlify.app/',
  },
  {
    title: 'Podcast Agent with Custom Tools',
    description: 'Summaries of Huberman Lab with a transcript search tool I built.',
    href: 'https://darling-kangaroo-4a7bb1.netlify.app/',
  },
  {
    title: 'Self-Checking Weekend Planner',
    description: 'An agent that plans a Sunday in Bengaluru and fixes its own plan.',
    href: 'https://polite-palmier-a26ad6.netlify.app/',
  },
  {
    title: 'Evaluating AI Responses',
    description: 'Compared GPT-4 and GPT-5 answers to the same prompt.',
    href: 'https://app.joinhandshake.com/ai-showcase/projects/3928980',
  },
]

export default function Page() {
  return (
    <main className="calling-card">
      <div className="page-shell">
        <header className="identity">
          <div className="monogram" aria-hidden="true">AK</div>
          <div>
            <p className="eyebrow">AI AGENTS · EVALUATION · TESTING</p>
            <h1>Akshay Kumar</h1>
          </div>
        </header>

        <section className="intro" aria-labelledby="intro-title">
          <p className="intro-kicker">What I do</p>
          <h2 id="intro-title">I build and test AI agents.</h2>
          <p className="intro-copy">Guardrails, evals, browser tests and self-checking loops.</p>
          <p className="site-source">The code for this site is <a href="https://github.com/Akshay-professor/akshay-ai-portfolio" target="_blank" rel="noreferrer">on GitHub</a>.</p>
        </section>

        <section className="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">HANDSHAKE’S AI SKILLS STUDIO</p>
              <h2 id="work-title">Selected projects</h2>
            </div>
            <span className="project-count">7 projects</span>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <a
                className="project-card"
                href={project.href}
                key={project.title}
                target="_blank"
                rel="noreferrer"
              >
                <span className="project-title">{project.title}</span>
                <span className="project-description">{project.description}</span>
                <span className="project-link" aria-hidden="true">View project <span>↗</span></span>
              </a>
            ))}
          </div>
        </section>

        <footer className="contact">
          <div>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Find me here.</h2>
          </div>
          <nav className="contact-links" aria-label="Contact links">
            <a href="https://github.com/Akshay-professor" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://app.joinhandshake.com/profiles/6amqnn" target="_blank" rel="noreferrer">Handshake <span aria-hidden="true">↗</span></a>
          </nav>
          <p className="site-credit">Built with v0, run from my own terminal.</p>
        </footer>
      </div>
    </main>
  )
}
