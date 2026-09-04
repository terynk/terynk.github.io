const caseStudies = [
  {
    number: "01",
    title: "Making complex workflows feel simple",
    summary:
      "A product design case study exploring how research, prototyping, and close engineering partnership made a critical workflow easier to navigate.",
    disciplines: ["Product strategy", "Interaction design", "Prototyping"],
  },
  {
    number: "02",
    title: "Building a more inclusive design system",
    summary:
      "An accessibility-led systems project that brought designers and developers together around reusable, resilient patterns.",
    disciplines: ["Design systems", "Accessibility", "Front-end"],
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container nav-layout">
          <a className="wordmark" href="#top" aria-label="Teryn Kum, home">
            Teryn Kum
          </a>
          <nav aria-label="On this page">
            <ul className="nav-list">
              <li>
                <a href="#work">Work</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="hero container" aria-labelledby="hero-title">
          <p className="eyebrow">UX Engineer · Designer · Systems thinker</p>
          <h1 id="hero-title">
            I design in the space where people and technology meet.
          </h1>
          <p className="hero-copy">
            I turn complex problems into useful, inclusive experiences—then
            help bring them to life in the browser.
          </p>
          <a className="text-link" href="#work">
            Explore selected work <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section id="work" className="section container" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title">Case studies</h2>
          </div>
          <div className="case-grid">
            {caseStudies.map((study) => (
              <article className="case-card" key={study.number}>
                <p className="case-number" aria-hidden="true">
                  {study.number}
                </p>
                <h3>{study.title}</h3>
                <p>{study.summary}</p>
                <ul className="tag-list" aria-label="Disciplines">
                  {study.disciplines.map((discipline) => (
                    <li key={discipline}>{discipline}</li>
                  ))}
                </ul>
                <span className="case-link">
                  Case study coming soon <span aria-hidden="true">↗</span>
                </span>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="section-heading">
              <p className="eyebrow">About me</p>
              <h2 id="about-title">Curious by default. Thoughtful by design.</h2>
            </div>
            <div className="about-copy">
              <p>
                I&apos;m a UX Engineer who likes untangling difficult problems
                with a mix of research, design, and front-end craft.
              </p>
              <p>
                My best work happens in the messy middle: asking better
                questions, making ideas tangible, and partnering across
                disciplines to create experiences that work for more people.
              </p>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="section container contact"
          aria-labelledby="contact-title"
        >
          <div className="section-heading">
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-title">Let&apos;s make something meaningful.</h2>
            <p>
              Have a project, opportunity, or idea in mind? Send a note and
              I&apos;ll get back to you.
            </p>
          </div>
          <form className="contact-form" name="contact">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">What&apos;s on your mind?</label>
              <textarea id="message" name="message" rows={5} required />
            </div>
            <button type="submit">Send message</button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-layout">
          <p>Designed and built with care.</p>
          <a href="#top">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}
