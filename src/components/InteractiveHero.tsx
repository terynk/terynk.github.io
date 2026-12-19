import LivingRoomScene from "./LivingRoomScene";

export default function InteractiveHero() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="living-room-hero">
      <LivingRoomScene />
      <div className="living-room-copy">
        <h1 id="intro-title" className="living-room-title font-serif font-bold tracking-tight text-walnut-800 dark:text-plaster">
          I build and design for the person on the <span className="hero-wave-word font-normal text-vermilion italic">other</span> side of the screen.
        </h1>
        <p className="living-room-description mx-auto max-w-2xl text-lg leading-relaxed font-normal text-walnut-700/80 sm:text-xl dark:text-plaster/80">
          Design systems engineer at Microsoft Fluent. I bridge design and code, building accessible, polished experiences from Figma plugins to production UI.
        </p>
        <div className="living-room-actions flex justify-center pt-2">
          <a href="#work" className="flex items-center gap-2 rounded-2xl bg-vermilion px-7 py-3.5 font-serif font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-vermilion-hover">
            <span>Explore Work</span>
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
          </a>
        </div>
        <div className="living-room-metrics mx-auto grid w-full max-w-lg grid-cols-3 gap-4 border-t border-walnut-800/20 pt-6 dark:border-plaster/20">
          {[
            { value: "Fluent", label: "Microsoft UX Engineer", color: "text-vermilion" },
            { value: "\u201924", label: "UC Irvine Graduate", color: "text-warmblue dark:text-warmblue-light" },
            { value: "3,000+", label: "Figma Community Users", color: "text-oak dark:text-oak-soft" },
          ].map((metric) => (
            <div key={metric.label}>
              <p className={`font-serif text-3xl font-bold ${metric.color}`}>{metric.value}</p>
              <p className="text-xs font-medium text-stone-600 dark:text-stone-400">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
