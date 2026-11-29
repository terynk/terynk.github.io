"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import InteractiveHero from "@/components/InteractiveHero";
import CaseStudy from "@/components/CaseStudy";
import ReadingNook from "@/components/ReadingNook";
import WorkCarousel from "@/components/WorkCarousel";
import useScrollReveal from "@/hooks/useScrollReveal";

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
  {
    title: "Design Token Atlas",
    category: "Figma Plugin",
    image: "/Images/Case Studies/fluent-magazine-cover.svg",
    imageAlt: "Existing Fluent artwork used as a placeholder preview.",
    summary: "Placeholder for a future design systems case study.",
    highlights: ["Placeholder Content", "Design Systems"],
    subtitle: "A future look inside a design token workflow",
    body: "This is a placeholder case study to demonstrate the work carousel. The artwork is reused for this preview; replace it and this sample copy with a future project's story.",
    details: ["Add the project challenge and your role.", "Describe the design and engineering approach.", "Share outcomes when the case study is ready."],
    accent: "pink" as const,
    placeholder: true,
  },
  {
    title: "Interaction Playground",
    category: "Sandbox Prototype",
    image: "/Images/Case Studies/editorial-magazine-cover.svg",
    imageAlt: "Existing editorial artwork used as a placeholder preview.",
    summary: "Placeholder for a future interactive prototype.",
    highlights: ["Placeholder Content", "Prototyping"],
    subtitle: "A space for the next interactive exploration",
    body: "This placeholder reserves a sleeve for a future prototype. Its content and reused artwork are examples only, not a completed project.",
    details: ["Introduce the interaction you explored.", "Show iterations and implementation decisions.", "Add a working prototype or demo when available."],
    accent: "teak" as const,
    placeholder: true,
  },
  {
    title: "Component Workshop",
    category: "Website",
    image: "/Images/Case Studies/fluent-emoji-magazine-cover2.svg",
    imageAlt: "Existing Fluent Emoji artwork used as a placeholder preview.",
    summary: "Placeholder for a future web engineering case study.",
    highlights: ["Placeholder Content", "Web Engineering"],
    subtitle: "The next chapter in building for the web",
    body: "This is a sample case-study sleeve for testing horizontal browsing. Replace the placeholder description and reused artwork with a future website project.",
    details: ["Outline the product and its audience.", "Explain the component architecture and key decisions.", "Include results and lessons from the finished project."],
    accent: "red" as const,
    placeholder: true,
  },
];

const sections = ["Work", "About", "Contact"];
const filters = [
  { value: "all", label: "All Sleeves" },
  { value: "Figma Plugin", label: "Design Systems" },
  { value: "Sandbox Prototype", label: "Prototypes" },
  { value: "Website", label: "Websites" },
];
const skills = [
  { title: "01. Design Tokens & Systems", description: "Design tokens, accessible component libraries, dynamic themes, and production UI systems.", color: "border-vermilion", text: "text-vermilion" },
  { title: "02. Figma Automation", description: "Figma plugins, component workflows, and tools that connect design intent to code.", color: "border-warmblue", text: "text-warmblue dark:text-warmblue-soft" },
  { title: "03. Frontend Prototyping", description: "React components, TypeScript, expressive layouts, and interactive prototypes.", color: "border-coral", text: "text-vermilion-hover dark:text-coral-light" },
  { title: "04. Accessible Engineering", description: "A11y compliant systems, color contrast, keyboard interactions, and inclusive experiences.", color: "border-oak", text: "text-oak dark:text-oak-soft" },
];
const emailAddress = "teryn@kum.design";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("portfolio-theme-change", onChange);
  return () => window.removeEventListener("portfolio-theme-change", onChange);
}

export default function Home() {
  const isLampOn = useSyncExternalStore(
    subscribeToTheme,
    () => document.documentElement.dataset.theme === "evening",
    () => false,
  );
  const [activeSection, setActiveSection] = useState("");
  const [filter, setFilter] = useState("all");
  const [contactStatus, setContactStatus] = useState("");
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);
  useScrollReveal();

  useEffect(() => {
    let frame: number | null = null;
    const updateActiveSection = () => {
      frame = null;
      const marker = Math.min(160, window.innerHeight / 4);
      let current = "";
      for (const section of sections) {
        const id = section.toLowerCase();
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= marker) current = id;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = "contact";
      }
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(updateActiveSection);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const toggleLamp = () => {
    const theme = isLampOn ? "daylight" : "evening";
    document.documentElement.dataset.theme = theme;
    window.dispatchEvent(new Event("portfolio-theme-change"));
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      console.error("Could not save the selected theme.", error);
      setToast("Theme changed, but your browser could not save the preference.");
      return;
    }
    setToast(isLampOn ? "Switched to Daylight Sunroom Mode." : "Switched to Warm Evening Glow Mode.");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setToast("Email address copied to clipboard!");
    } catch {
      setToast(`Could not copy the address. You can email ${emailAddress} directly.`);
    }
  };

  return (
    <div className="portfolio relative">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="ambient-glow-layer" aria-hidden="true" />
      <header className="pointer-events-none fixed top-5 right-0 left-0 z-50 flex justify-start px-4 md:justify-center">
        <button type="button" popoverTarget="mobile-navigation" aria-controls="mobile-navigation" aria-label="Toggle navigation" title="Toggle navigation" className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-walnut-800/15 bg-walnut-800/20 text-walnut-800 backdrop-blur-md md:hidden dark:border-plaster/15 dark:bg-plaster/10 dark:text-plaster">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path strokeLinecap="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <nav id="mobile-navigation" popover="auto" aria-label="Mobile navigation" onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) event.currentTarget.hidePopover();
        }} className="pointer-events-auto fixed top-[4.75rem] left-4 m-0 max-h-[calc(100svh-7rem)] w-64 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-3xl border border-walnut-800/15 bg-plaster p-4 text-walnut-800 md:hidden dark:border-plaster/15 dark:bg-walnut-900 dark:text-plaster">
          <a href="#intro" className="block rounded-xl px-4 py-3 font-serif font-bold transition-colors hover:bg-walnut-600/10 dark:hover:bg-plaster/10">Teryn Kum</a>
          {sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`} aria-current={activeSection === section.toLowerCase() ? "location" : undefined} onClick={() => setActiveSection(section.toLowerCase())} className="section-nav-link block rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-walnut-600/10 hover:text-vermilion dark:hover:bg-plaster/10 dark:hover:text-coral">{section}</a>)}
          <button type="button" onClick={toggleLamp} aria-label="Toggle evening lamp glow" aria-pressed={isLampOn} className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-walnut-800 px-4 py-3 text-sm font-semibold text-plaster transition-colors hover:bg-vermilion">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" aria-hidden="true" />
            <span>{isLampOn ? "Evening Glow" : "Sunroom"}</span>
          </button>
        </nav>
        <nav aria-label="On this page" className="floating-nav pointer-events-auto hidden w-full max-w-2xl items-center justify-between gap-3 rounded-full border border-walnut-800/15 bg-walnut-800/20 px-5 py-2.5 backdrop-blur-md transition-all duration-300 md:flex dark:border-plaster/15 dark:bg-plaster/10">
          <a href="#intro" aria-label="Teryn Kum, home" className="group flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-vermilion font-serif text-sm font-bold text-white shadow-md transition-transform group-hover:scale-105">TK</span>
            <span className="hidden font-serif text-sm font-bold tracking-tight text-walnut-800 sm:inline-block dark:text-plaster">Teryn Kum</span>
          </a>
          <div className="flex items-center gap-1 text-xs font-semibold sm:gap-4 sm:text-sm">
            {sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`} aria-current={activeSection === section.toLowerCase() ? "location" : undefined} onClick={() => setActiveSection(section.toLowerCase())} className="section-nav-link nav-link rounded-full px-3.5 py-1.5 text-walnut-800 transition hover:bg-walnut-600/10 hover:text-vermilion dark:text-plaster dark:hover:bg-plaster/10 dark:hover:text-coral">{section}</a>)}
          </div>
          <button type="button" onClick={toggleLamp} aria-label="Toggle evening lamp glow" aria-pressed={isLampOn} title="Toggle evening lamp glow" className="flex shrink-0 items-center gap-2 rounded-full bg-walnut-800 px-3.5 py-1.5 text-xs font-semibold text-plaster shadow-sm transition-colors hover:bg-vermilion">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-400" aria-hidden="true" />
            <span className="hidden sm:inline">{isLampOn ? "Evening Glow" : "Sunroom"}</span>
          </button>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <InteractiveHero />
        <section id="work" aria-labelledby="work-title" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-8">
          <div data-scroll-reveal className="mb-12 flex flex-col justify-between border-b-2 border-oak/30 pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-vermilion uppercase">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12 0c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
                The Teak &amp; Walnut Credenza
              </p>
              <h2 id="work-title" className="font-serif text-3xl font-bold text-walnut-800 sm:text-5xl dark:text-plaster">Selected Case Studies</h2>
            </div>
            <p className="mt-4 max-w-md text-sm text-walnut-700/80 md:mt-0 dark:text-plaster/80">Bridging the gap between design systems and production code. Explore the case studies below to see how these interactive experiences were built.</p>
          </div>
          <div data-scroll-reveal className="mb-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter case studies">
            {filters.map((item) => <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)} className={`rounded-xl px-4.5 py-2 text-xs font-bold transition ${filter === item.value ? "bg-vermilion text-white shadow" : "bg-plaster-dark text-walnut-800 hover:bg-vermilion hover:text-white dark:bg-walnut-700 dark:text-plaster"}`}>{item.label}</button>)}
          </div>
          <WorkCarousel key={filter}>
            {caseStudies.filter((study) => filter === "all" || study.category === filter).map((study) => <CaseStudy key={study.title} volume={caseStudies.indexOf(study) + 1} {...study} />)}
          </WorkCarousel>
          <p role="status" className="sr-only">{caseStudies.filter((study) => filter === "all" || study.category === filter).length} case studies shown.</p>
        </section>

        <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <ReadingNook onNotify={setToast} />
            <div className="space-y-8 lg:col-span-7">
              <div data-scroll-reveal>
                <p className="mb-2 font-mono text-xs font-bold tracking-widest text-vermilion uppercase">The Reading Nook &amp; Teak Bookshelf</p>
                <h2 id="about-title" className="font-serif text-3xl leading-tight font-bold text-walnut-800 sm:text-5xl dark:text-plaster">Blending tactile craftsmanship with scalable software design systems.</h2>
              </div>
              <div data-scroll-reveal className="space-y-4 text-base leading-relaxed font-normal text-walnut-800/80 dark:text-plaster/80">
                <p>Hi, I&apos;m <strong>Teryn Kum</strong>! I&apos;m a UX Engineer at Microsoft and a part of the Fluent Design Language Team. I studied Software Engineering at the University of California, Irvine, graduating in 2024.</p>
                <p>Outside of engineering and building accessible design tools, I draw immense inspiration from mid-century modern architecture and product designs. I believe digital space, much like architecture, should be tactile, intuitive, and welcoming.</p>
              </div>
              <div data-scroll-reveal className="space-y-6 rounded-3xl border-2 border-oak/30 bg-teak/10 p-6 dark:bg-walnut-800/40">
                <h3 className="flex items-center gap-2 font-serif text-xl font-bold text-walnut-800 dark:text-plaster">
                  <svg className="h-5 w-5 shrink-0 text-vermilion" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  Bookshelf of Skills &amp; Ceramic Coasters
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {skills.map((skill) => <div key={skill.title} className={`rounded-2xl border-l-8 ${skill.color} bg-plaster p-4 shadow-sm dark:bg-walnut-800`}><h4 className={`mb-1 font-serif text-sm font-bold ${skill.text}`}>{skill.title}</h4><p className="text-xs text-stone-600 dark:text-stone-300">{skill.description}</p></div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-8">
          <div className="relative overflow-hidden rounded-[44px] border-4 border-oak/50 bg-linear-to-br from-plaster via-plaster-dark to-stone-200 p-8 shadow-2xl sm:p-14 dark:from-walnut-800 dark:via-walnut-800 dark:to-walnut-900">
            <div className="absolute top-6 right-8 hidden opacity-80 sm:block" aria-hidden="true">
              <svg className="h-16 w-16 text-walnut-800 dark:text-plaster" viewBox="0 0 100 100" fill="currentColor" focusable="false">
                <ellipse cx="50" cy="80" rx="40" ry="10" fill="#D9C7B6" /><path d="M25,30 L75,30 L70,75 C70,78 65,80 50,80 C35,80 30,78 30,75 Z" fill="#E8DCCF" /><ellipse cx="50" cy="30" rx="25" ry="6" fill="#2A1A14" /><path d="M72,38 C82,38 82,62 70,62" fill="none" stroke="#E8DCCF" strokeWidth="6" /><path d="M45,18 Q40,10 45,5M55,20 Q60,12 55,6" fill="none" stroke="#E63926" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div className="max-w-2xl">
              <p data-scroll-reveal className="mb-2 font-mono text-xs font-bold tracking-widest text-vermilion uppercase">The Dining &amp; Bistro Table Corner</p>
              <h2 data-scroll-reveal id="contact-title" className="mb-4 font-serif text-3xl font-bold text-walnut-800 sm:text-5xl dark:text-plaster">Pull up a bistro chair &amp; let&apos;s start a conversation.</h2>
              <p data-scroll-reveal className="mb-8 text-sm text-walnut-700/80 sm:text-base dark:text-plaster/80">Have a design system challenge, a product launch on the horizon, or just want to talk shop about UX Engineering? Drop a line and let&apos;s make it happen.</p>
              <div data-scroll-reveal className="mb-8 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-oak/30 bg-plaster p-2 shadow-sm dark:bg-walnut-900">
                <a href={`mailto:${emailAddress}`} className="break-all px-3 font-mono text-xs font-bold text-walnut-900 sm:text-sm dark:text-plaster">{emailAddress}</a>
                <button type="button" onClick={copyEmail} className="flex items-center gap-1.5 rounded-xl bg-vermilion px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-vermilion-hover">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                  <span>{copied ? "Copied! \u2615" : "Copy Email"}</span>
                </button>
              </div>
              <form data-scroll-reveal className="space-y-4" name="contact" onSubmit={(event) => {
                event.preventDefault();
                setContactStatus("This form is not connected to a delivery service yet. Your message has not been sent. Please use the email address above to get in touch.");
              }}>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1 block font-mono text-xs font-bold text-walnut-800 uppercase dark:text-plaster">Your Name</label>
                    <input id="name" name="name" type="text" autoComplete="name" required placeholder="e.g. James Holloway" className="w-full rounded-xl border border-oak/40 bg-plaster px-4 py-3 text-sm dark:bg-walnut-900" />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1 block font-mono text-xs font-bold text-walnut-800 uppercase dark:text-plaster">Email Address</label>
                    <input id="email" name="email" type="email" autoComplete="email" required placeholder="e.g. james@levelset.io" className="w-full rounded-xl border border-oak/40 bg-plaster px-4 py-3 text-sm dark:bg-walnut-900" />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="mb-1 block font-mono text-xs font-bold text-walnut-800 uppercase dark:text-plaster">Project Details &amp; Vision</label>
                  <textarea id="message" name="message" rows={4} required placeholder="Tell me about your project, ideas, or timeline..." className="w-full resize-y rounded-xl border border-oak/40 bg-plaster px-4 py-3 text-sm dark:bg-walnut-900" />
                </div>
                <button type="submit" className="w-full rounded-2xl bg-vermilion px-8 py-3.5 font-serif text-sm font-bold text-white shadow-lg transition-all hover:bg-vermilion-hover sm:w-auto">Send Postcard Note <span aria-hidden="true">☕</span></button>
                <p role="status" className={contactStatus ? "rounded-2xl border-2 border-vermilion bg-plaster p-4 text-sm dark:bg-walnut-900" : ""}>{contactStatus}</p>
              </form>
            </div>
          </div>
          <div data-scroll-reveal className="mx-auto mt-6 flex max-w-lg justify-around px-8" aria-hidden="true"><div className="h-16 w-10 rounded-b-xl border-t-4 border-warmblue-dark bg-warmblue shadow-xl" /><div className="h-16 w-10 rounded-b-xl border-t-4 border-warmblue-dark bg-warmblue shadow-xl" /></div>
          <footer data-scroll-reveal className="mt-16 space-y-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
              {[
                { label: "GITHUB", href: "https://github.com/terynk" },
                { label: "DRIBBBLE", href: "https://dribbble.com" },
                { label: "LINKEDIN", href: "https://linkedin.com" },
                { label: "TWITTER / X", href: "https://twitter.com" },
              ].map((link) => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="rounded-lg border border-oak/30 bg-plaster px-3 py-1.5 text-walnut-800 transition hover:bg-vermilion hover:text-white dark:bg-walnut-800 dark:text-plaster">{link.label}</a>)}
            </div>
            <p className="font-mono text-[11px] text-walnut-700/60 dark:text-plaster/60">© 2026 Teryn Kum. Crafted with care, coded with intention.</p>
          </footer>
        </section>
      </main>
      <div role="status" aria-atomic="true" className={toast ? "fixed right-6 bottom-6 left-6 z-50 flex items-center gap-2 rounded-2xl border border-vermilion bg-walnut-900 px-4 py-3 font-mono text-xs text-plaster shadow-2xl sm:left-auto sm:max-w-sm" : "sr-only"}>
        {toast && <span aria-hidden="true">☕</span>}<span>{toast}</span>
      </div>
    </div>
  );
}
