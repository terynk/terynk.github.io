import LivingRoomScene from "./LivingRoomScene";

export default function InteractiveHero() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="living-room-hero">
      <LivingRoomScene />
      <div className="living-room-copy">
        <h1 id="intro-title" className="living-room-title font-serif font-bold tracking-tight text-walnut-800 dark:text-plaster">
          I build and design for the person on the <span className="hero-wave-word font-normal text-vermilion italic">other</span> side of the screen.
        </h1>
        <p className="mx-auto max-w-2xl text-lg leading-relaxed font-normal text-walnut-700/80 sm:text-xl dark:text-plaster/80">
          Design systems engineer at Microsoft Fluent. Blending mid-century design principles, warm tactile interaction models, and production-grade accessibility.
        </p>
        <div className="flex justify-center pt-2">
          <a href="#work" className="flex items-center gap-2 rounded-2xl bg-vermilion px-7 py-3.5 font-serif font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-vermilion-hover">
            <span>Explore Work</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </a>
        </div>
        <div className="mx-auto grid w-full max-w-lg grid-cols-3 gap-4 border-t border-walnut-800/20 pt-6 dark:border-plaster/20">
          {[
            { value: "Fluent", label: "Microsoft UX Engineer", color: "text-vermilion" },
            { value: "\u201924", label: "UC Irvine Graduate", color: "text-warmblue dark:text-warmblue-light" },
            { value: "45+", label: "Components Tested", color: "text-oak dark:text-oak-soft" },
          ].map((metric) => (
            <div key={metric.label}>
              <p className={`font-serif text-3xl font-bold ${metric.color}`}>{metric.value}</p>
              <p className="text-xs font-medium text-stone-600 dark:text-stone-400">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
      <a href="#work" className="living-room-scroll flex flex-col items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-walnut-700/70 transition-colors hover:text-vermilion sm:text-xs dark:text-plaster/70">
        <span>SCROLL TO WORK</span>
        <svg className="h-4 w-4 text-vermilion" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
      </a>
    </section>
  );
}
