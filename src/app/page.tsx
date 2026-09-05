import InteractiveHero from "@/components/InteractiveHero";
import CaseStudy from "@/components/CaseStudy";
  
const caseStudies = [
  {
    title: "Fluent Theme Designer",
    summary:
      "Figma plugin that applies color science to generate consistent and accessible themes for UI, helping designers and developers create inclusive experiences.",
    disciplines: ["Product strategy", "Interaction design", "Prototyping"],
    image: "/Images/Case Studies/fluent-magazine-cover.svg",
    imageAlt: "Screenshot of the Fluent Theme Designer app, showing a dark-themed interface with a sidebar and a main content area.",
  },
  {
    title: "Editorial Output Prototype",
    summary:
      "An accessibility-led systems project that brought designers and developers together around reusable, resilient patterns.",
    disciplines: ["Design systems", "Accessibility", "Front-end"],
    image: "/Images/Case Studies/editorial-magazine-cover.svg",
    imageAlt: "Screenshot of the Editorial Output Prototype app, showing a light-themed interface with a sidebar and a main content area.",
  },
  {
    title: "Fluent Emoji Website",
    summary:
      "A cross-functional redesign that translated customer insights into a clearer, faster path from first visit to confident product use.",
    disciplines: ["UX research", "Service design", "UX engineering"],
    image: "/Images/Case Studies/fluent-emoji-magazine-cover.svg",
    imageAlt: "Screenshot of the Fluent Emoji Website, showing a grid of emoji.",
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
        <InteractiveHero />
        <section id="work" className="section container" aria-labelledby="work-title">
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title">Case studies</h2>
          </div>
          <div className="grid grid-cols-3 gap-5 max-[64rem]:grid-cols-2 max-[46rem]:grid-cols-1">
            {caseStudies.map((study) => (
              <CaseStudy key={study.title} {...study} />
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
