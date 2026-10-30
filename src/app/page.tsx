"use client";

import Image from "next/image";
import { useState } from "react";
import InteractiveHero from "@/components/InteractiveHero";
import CaseStudy from "@/components/CaseStudy";

const caseStudies = [
  {
    title: "Fluent Theme Designer",
    masthead: "FLUENT THEME DESIGNER",
    category: "Figma Plugin",
    image: "/Images/Case Studies/fluent-magazine-cover.svg",
    imageAlt: "Fluent Theme Designer magazine cover.",
    summary: "Color science algorithms generating accessible contrast ramps for dynamic UI themes.",
    highlights: ["WCAG AAA Color Ramp Math Engine", "React & Dynamic Tokens Architecture"],
    subtitle: "Bridging the gap between color math algorithms and production UI themes",
    body: "The Fluent Theme Designer was created to solve a persistent challenge in enterprise design systems: maintaining AAA WCAG contrast ratio compliance while allowing teams to dynamically customize brand color palettes across hundreds of web components.",
    details: [
      "Engineered real-time APCA and WCAG 2.1 color contrast evaluation algorithms in TypeScript.",
      "Automated token generation feeding directly into Figma libraries and React component props.",
      "Tested across 45+ Fluent UI components for dark/light mode parity.",
    ],
    barcode: "978-0-300-08",
    accent: "pink" as const,
  },
  {
    title: "Editorial Output Prototype",
    masthead: "EDITORIAL OUTPUT",
    category: "Sandbox Prototype",
    image: "/Images/Case Studies/editorial-magazine-cover.svg",
    imageAlt: "Editorial Output Prototype magazine cover.",
    summary: "Generative AI output spaces with contextual color palettes and dynamic typography components.",
    highlights: ["Contextual Expression Tokens", "Fluid Mid-Century Prototyping"],
    subtitle: "AI-assisted layout engine with contextual typography & palette tokens",
    body: "Inspired by print magazine layouts and mid-century modern editorial graphic design, this output prototype explores how generative AI models can output structured layout components that adapt flexibly across device viewports while preserving expressive editorial pacing.",
    details: [
      "Developed a dynamic column-grid algorithm that adjusts font hierarchy dynamically.",
      "Created contextual expression tokens for warm, retro-inspired aesthetic themes.",
      "Integrated fluid SVG graphics and micro-interactions for web readers.",
    ],
    barcode: "978-0-500-02",
    accent: "teak" as const,
  },
  {
    title: "Fluent Emoji Website",
    masthead: "FLUENT EMOJI",
    category: "Website",
    image: "/Images/Case Studies/fluent-emoji-magazine-cover2.svg",
    imageAlt: "Fluent Emoji Website magazine cover.",
    summary: "Interactive platform showcasing Microsoft 3D emoji assets with instant search & export.",
    highlights: ["High-Performance 3D Vector Catalog", "Global Millions Viewport Optimization"],
    subtitle: "A high-performance interactive catalog for over 1,500 Microsoft 3D emoji assets",
    body: "An open showcase platform giving creators, developers, and designers instantaneous access to thousands of high-definition 3D Fluent emoji assets in SVG, PNG, and GLTF formats.",
    details: [
      "Optimized a virtualized rendering grid capable of rendering 1,500+ animated items at 60 FPS.",
      "Implemented instant category filtering and vector format export pipelines.",
      "Reached over 2 million global impressions upon launch.",
    ],
    barcode: "978-0-120-03",
    accent: "red" as const,
  },
];

const sections = ["Work", "About", "Contact"];
const focusAreas = ["Design Tokens", "A11y Compliant Systems", "React Components", "Figma Automation", "Prototyping"];

export default function Home() {
  const [isLampOn, setIsLampOn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const toggleLamp = () => setIsLampOn((previous) => !previous);

  return (
    <div className={`portfolio${isLampOn ? " evening-mode" : ""}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="container nav-layout">
          <a className="wordmark" href="#top" aria-label="Teryn Kum, home">
            <span className="wordmark-dot" aria-hidden="true" />Teryn Kum
          </a>
          <div className="header-controls">
            <nav className="desktop-nav" aria-label="On this page">
              <ul className="nav-list">
                {sections.map((section) => <li key={section}><a href={`#${section.toLowerCase()}`}>{section}</a></li>)}
              </ul>
            </nav>
            <button type="button" className="menu-toggle" aria-expanded={isMenuOpen} aria-controls="mobile-menu" onClick={() => setIsMenuOpen((previous) => !previous)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
                <path d={isMenuOpen ? "M6 6l12 12M6 18 18 6" : "M3 6h18M3 12h18M3 18h18"} />
              </svg>
              <span className="sr-only">Menu</span>
            </button>
          </div>
        </div>
        <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation" hidden={!isMenuOpen} onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsMenuOpen(false);
            document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
          }
        }}>
          {sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>{section}</a>)}
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <div className="hero-work">
          <div className="overhead-light-glow" aria-hidden="true" />
          <InteractiveHero isOn={isLampOn} onToggle={toggleLamp} />
          <div className="section-glow section-glow-pink" aria-hidden="true" />
          <section id="work" className="section work" aria-labelledby="work-title">
            <div className="container">
              <div className="section-heading work-heading">
                <h2 id="work-title">Featured Work</h2>
                <p>Bridging the gap between design systems and production code. Explore the case studies below to see how these interactive experiences were built.</p>
              </div>
              <div className="case-grid">
                {caseStudies.map((study) => <CaseStudy key={study.title} {...study} />)}
              </div>
            </div>
          </section>
        </div>

        <div className="section-glow section-glow-amber" aria-hidden="true" />
        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="container about-grid">
            <figure className="about-portrait">
              <Image src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80" alt="A welcoming mid-century living space with warm wood and tactile furnishings." fill unoptimized sizes="(max-width: 900px) 90vw, 440px" />
              <svg className="glasses" viewBox="0 0 300 120" fill="none" aria-hidden="true" focusable="false">
                <g stroke="#E85A71" strokeWidth="12" strokeLinejoin="round">
                  <path d="M20 20Q75 10 130 35Q115 100 45 90Q15 80 20 20Z" />
                  <path d="M280 20Q225 10 170 35Q185 100 255 90Q285 80 280 20Z" />
                  <path d="M130 35Q150 25 170 35" strokeWidth="10" />
                </g>
                <path d="M40 30H70M230 30H260" stroke="white" strokeWidth="4" strokeLinecap="round" opacity=".7" />
              </svg>
              <figcaption>UC Irvine &apos;24 · UX Engineer</figcaption>
            </figure>
            <div className="about-copy">
              <p className="eyebrow">Who am I</p>
              <h2 id="about-title">Beyond the Screen</h2>
              <p>Hi, I&apos;m Teryn Kum! I&apos;m a UX Engineer at Microsoft and a part of the Fluent Design Language Team. I studied Software Engineering at the University of California, Irvine, graduating in 2024.</p>
              <p>Outside of engineering and building accessible design tools, I draw immense inspiration from mid-century modern architecture and product designs. I believe digital space, much like architecture, should be tactile, intuitive, and welcoming.</p>
              <div className="focus-areas">
                <h3>Core Focus</h3>
                <ul>{focusAreas.map((area) => <li key={area}>{area}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <div className="section-glow section-glow-blend" aria-hidden="true" />
        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div className="section-heading">
              <p className="eyebrow ruled">Get In Touch</p>
              <h2 id="contact-title">Let&apos;s build something meaningful.</h2>
              <p>Have a design system challenge, a product launch on the horizon, or just want to talk shop about UX Engineering? Drop a line and let&apos;s make it happen.</p>
            </div>
            <form className="contact-form" name="contact" onSubmit={(event) => {
              event.preventDefault();
              setContactStatus("This form is not connected to a delivery service yet. Your message has not been sent.");
            }}>
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="e.g. James Holloway" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email address</label>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="e.g. james@levelset.io" required />
              </div>
              <div className="field">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="How can I help you?" required />
              </div>
              <div className="field">
                <label htmlFor="message">Your message</label>
                <textarea id="message" name="message" rows={3} placeholder="Tell me about your project, ideas, or timeline..." required />
              </div>
              <button type="submit" className="btn-pill">Send Message <span aria-hidden="true">→</span></button>
              <p className="contact-status" role="status">{contactStatus}</p>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-layout">
          <p>© 2026 Teryn Kum. Crafted with care, coded with intention.</p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </div>
  );
}
