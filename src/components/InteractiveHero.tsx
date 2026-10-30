"use client";

import DeskLamp from "./DeskLamp";
import LightBeam from "./LightBeam";

type InteractiveHeroProps = {
  isOn: boolean;
  onToggle: () => void;
};

export default function InteractiveHero({ isOn, onToggle }: InteractiveHeroProps) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero-blob hero-blob-pink" aria-hidden="true" />
      <div className="hero-blob hero-blob-teak" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow ruled">UX Engineering Portfolio</p>
          <h1 id="hero-title">I build and design for the person on the other side of the screen.</h1>
          <p className="hero-copy">
            Design systems engineer at Microsoft Fluent. Blending mid-century
            design principles, warm tactile interaction models, and
            production-grade accessibility.
          </p>
          <a className="btn-pill" href="#work">
            Explore my work <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="pendant">
          <LightBeam />
          <DeskLamp isOn={isOn} onToggle={onToggle} />
        </div>
      </div>
    </section>
  );
}
