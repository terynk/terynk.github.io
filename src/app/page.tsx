"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import InteractiveHero from "@/components/InteractiveHero";
import CaseStudy from "@/components/CaseStudy";
import PersonalShelf from "@/components/PersonalShelf";
import WorkCarousel from "@/components/WorkCarousel";
import ContactEnvelope from "@/components/ContactEnvelope";
import useScrollReveal from "@/hooks/useScrollReveal";
import useIsSmallScreen from "@/hooks/useIsSmallScreen";
import { caseStudies } from "@/data/caseStudies";

const sections = ["Work", "About", "Contact"];
const contactEmail = "teryn.k.7@gmail.com";
const filters = [
  { value: "all", label: "All Projects" },
  { value: "Product Redesign", label: "Product" },
  { value: "Sandbox Prototype", label: "Design Systems" },
  { value: "Figma Plugin", label: "Tooling" },
  { value: "Website", label: "Websites" },
];
const skills = [
  { title: "01. Design systems that scale", description: "I turn design decisions into reusable tokens, components, and dynamic themes, keeping experiences consistent from Figma to production.", color: "border-l-vermilion", text: "text-vermilion-hover dark:text-coral-light" },
  { title: "02. Tools that connect design & code", description: "I build Figma plugins and automate component workflows to reduce repetitive work and make design intent easier to carry into code.", color: "border-l-warmblue", text: "text-warmblue dark:text-warmblue-soft" },
  { title: "03. Prototypes that make ideas tangible", description: "I use React and TypeScript to turn concepts into working interactions, so the details can be explored in the browser, not just on a canvas.", color: "border-l-oak", text: "text-walnut-800 dark:text-oak-soft" },
  { title: "04. Accessibility from the start", description: "I build color contrast, keyboard interactions, and light and dark theme support into the experience, rather than treating them as finishing touches.", color: "border-l-coral", text: "text-vermilion-hover dark:text-coral-light" },
];

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("portfolio-theme-change", onChange);
  return () => window.removeEventListener("portfolio-theme-change", onChange);
}

function ThemeToggle({ isDark, onToggle, showTooltip = true }: { isDark: boolean; onToggle: () => void; showTooltip?: boolean }) {
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button type="button" onClick={onToggle} aria-label={label} className="group/theme relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-walnut-800 text-plaster transition-colors hover:bg-vermilion">
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </>
        ) : (
          <path d="M20.9 13.1A9 9 0 0 1 10.9 3.1a9 9 0 1 0 10 10Z" />
        )}
      </svg>
      {showTooltip && <span aria-hidden="true" className="pointer-events-none absolute top-full left-1/2 z-10 mt-2 -translate-x-1/2 rounded-lg bg-walnut-900 px-3 py-2 text-xs whitespace-nowrap text-plaster opacity-0 group-hover/theme:opacity-100 group-focus-visible/theme:opacity-100">{label}</span>}
    </button>
  );
}

export default function Home() {
  const isLampOn = useSyncExternalStore(
    subscribeToTheme,
    () => document.documentElement.dataset.theme === "evening",
    () => false,
  );
  const [activeSection, setActiveSection] = useState("");
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const isSmallScreen = useIsSmallScreen();
  const visibleStudies = caseStudies.filter((study) => filter === "all" || study.category === filter);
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
    setToast(isLampOn ? "Light mode enabled." : "Dark mode enabled.");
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
        }} className="pointer-events-auto fixed top-[4.75rem] left-4 m-0 max-h-[calc(100svh-7rem)] w-48 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-3xl border border-walnut-800/15 bg-plaster p-3 text-walnut-800 md:hidden dark:border-plaster/15 dark:bg-walnut-900 dark:text-plaster">
          <a href="#intro" className="block rounded-xl px-4 py-3 font-serif font-bold transition-colors hover:bg-walnut-600/10 dark:hover:bg-plaster/10">Teryn Kum</a>
          {sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`} aria-current={activeSection === section.toLowerCase() ? "location" : undefined} onClick={() => setActiveSection(section.toLowerCase())} className="section-nav-link block rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-walnut-600/10 hover:text-vermilion dark:hover:bg-plaster/10 dark:hover:text-coral">{section}</a>)}
          <div className="mt-2 flex justify-start px-2 pb-1">
            <ThemeToggle isDark={isLampOn} onToggle={toggleLamp} showTooltip={false} />
          </div>
        </nav>
        <nav aria-label="On this page" className="floating-nav pointer-events-auto hidden w-full max-w-2xl items-center justify-between gap-3 rounded-full border border-walnut-800/15 bg-walnut-800/20 px-5 py-2.5 backdrop-blur-md transition-all duration-300 md:flex dark:border-plaster/15 dark:bg-plaster/10">
          <a href="#intro" aria-label="Home" className="group flex shrink-0 items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-vermilion font-serif text-sm font-bold text-white shadow-md transition-transform group-hover:scale-105">TK</span>
            <span className="hidden font-serif text-sm font-bold tracking-tight text-walnut-800 sm:inline-block dark:text-plaster">Home</span>
          </a>
          <div className="flex items-center gap-1 text-xs font-semibold sm:gap-4 sm:text-sm">
            {sections.map((section) => <a key={section} href={`#${section.toLowerCase()}`} aria-current={activeSection === section.toLowerCase() ? "location" : undefined} onClick={() => setActiveSection(section.toLowerCase())} className="section-nav-link nav-link rounded-full px-3.5 py-1.5 text-walnut-800 transition hover:bg-walnut-600/10 hover:text-vermilion dark:text-plaster dark:hover:bg-plaster/10 dark:hover:text-coral">{section}</a>)}
          </div>
          <ThemeToggle isDark={isLampOn} onToggle={toggleLamp} />
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <InteractiveHero />
        <section id="work" aria-labelledby="work-title" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-8">
          <div data-scroll-reveal className="mb-12 flex flex-col justify-between border-b-2 border-oak/30 pb-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 flex items-center gap-2 font-mono text-xs font-bold tracking-widest text-vermilion uppercase">
                Projects and Case Studies
              </p>
              <h2 id="work-title" className="font-serif text-3xl font-bold text-walnut-800 sm:text-5xl dark:text-plaster">From concept to code.</h2>
            </div>
          </div>
          <div data-scroll-reveal className="mb-10 flex flex-wrap gap-2.5" role="group" aria-label="Filter case studies">
            {filters.map((item) => <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)} className={`rounded-xl px-4.5 py-2 text-xs font-bold transition ${filter === item.value ? "bg-vermilion text-white shadow" : "bg-plaster-dark text-walnut-800 hover:bg-vermilion hover:text-white dark:bg-walnut-700 dark:text-plaster"}`}>{item.label}</button>)}
          </div>
          <WorkCarousel key={`${filter}-${isSmallScreen ? "stacked" : "carousel"}`} stacked={isSmallScreen}>
            {visibleStudies.map((study) => <CaseStudy key={study.title} volume={caseStudies.indexOf(study) + 1} {...study} />)}
          </WorkCarousel>
          <p role="status" className="sr-only">{visibleStudies.length} case studies shown.</p>
        </section>

        <section id="about" aria-labelledby="about-title" className="mx-auto max-w-7xl px-4 py-24 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-6 lg:col-span-5">
              <div data-scroll-reveal>
                <p className="mb-2 font-mono text-xs font-bold tracking-widest text-vermilion uppercase">The person behind the work</p>
                <h2 id="about-title" className="font-serif text-3xl leading-tight font-bold text-walnut-800 sm:text-5xl dark:text-plaster">Bringing design intent to life in code.</h2>
              </div>
              <div data-scroll-reveal className="space-y-4 text-base leading-relaxed font-normal text-walnut-800/80 dark:text-plaster/80">
                <p>Hi, I&apos;m <strong>Teryn Kum</strong>, a UX Engineer at Microsoft on the Fluent Design Language Team. I work where design systems meet frontend engineering, turning visual ideas into tools and experiences people can use.</p>
                <p>I bring a design-minded approach to engineering: thinking through how something looks, how it behaves, and how it can be built to work across different contexts.</p>
                <p className="text-sm">I graduated from the University of California, Irvine in 2024 with a background in Software Engineering.</p>
              </div>
            </div>
            <div className="space-y-6 lg:col-span-7">
              <div data-scroll-reveal>
                <h3 className="font-serif text-2xl font-bold text-walnut-800 sm:text-3xl dark:text-plaster">What I bring to the table</h3>
                <p className="mt-3 text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">A mix of systems thinking, hands-on building, and care for the details that make an experience feel right.</p>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {skills.map((skill) => (
                  <div key={skill.title} data-scroll-reveal className={`rounded-2xl border border-oak/30 border-l-4 ${skill.color} bg-plaster-dark/40 p-5 dark:bg-walnut-800/50`}>
                    <h4 className={`mb-3 font-serif text-xl leading-snug font-bold ${skill.text}`}>{skill.title}</h4>
                    <p className="text-sm leading-relaxed text-walnut-700 dark:text-plaster/80">{skill.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <PersonalShelf />
        </section>

        <section id="contact" aria-labelledby="contact-title" className="relative mx-auto max-w-5xl px-4 py-24 sm:px-8">
          <div data-scroll-reveal className="mb-10 text-center">
            <p className="mb-2 font-mono text-xs font-bold tracking-widest text-vermilion-hover uppercase dark:text-coral-light">Before you go</p>
            <h2 id="contact-title" className="font-serif text-3xl font-bold text-walnut-800 sm:text-5xl dark:text-plaster">Let&apos;s connect.</h2>
          </div>
          <div data-scroll-reveal>
            <ContactEnvelope href={`mailto:${contactEmail}?subject=${encodeURIComponent("A letter from your portfolio")}`} />
          </div>
          <footer data-scroll-reveal className="mt-16 space-y-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
              {[
                { label: "GitHub", href: "https://github.com/terynk" },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/teryn-kum" },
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
