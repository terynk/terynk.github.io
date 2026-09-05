"use client";

import { useRef } from "react";
import DeskLamp from "./DeskLamp";
import LightBeam from "./LightBeam";
import { useLightInteraction } from "@/hooks/useLightInteraction";

export default function InteractiveHero() {
  const heroRef = useRef<HTMLElement>(null);

  const {
    lampAngle,
    shadowX,
    shadowY,
    beamAngle,
  } = useLightInteraction(heroRef);

  return (
    <section
      ref={heroRef}
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-white
        text-black
      "
    >
      {/* =====================================================
          LIGHT BEAM
      ====================================================== */}

      <LightBeam
        angle={beamAngle}
        x={0.84}
        y={0.43}
      />

      {/* =====================================================
          CONTENT
      ====================================================== */}

      <div
        className="
          relative
          z-10
          px-8
          pb-20
          pt-12
          md:px-12
          lg:px-16
          lg:pt-14
        "
      >
        {/* Eyebrow */}

        <p
          className="
            mb-10
            text-[13px]
            font-bold
            uppercase
            tracking-[0.16em]
            text-[#B71818]
            md:mb-12
          "
        >
          UX Engineer · Designer · Systems Thinker
        </p>

        {/* =================================================
            HEADLINE + CAST SHADOW
        ================================================== */}

        <div className="relative">
          {/* Cast shadow */}

          <h1
            aria-hidden="true"
            className="
              pointer-events-none
              font-bricolage
              absolute
              left-0
              top-0
              max-w-[1050px]
              select-none
              text-[clamp(4rem,8vw,9rem)]
              font-medium
              leading-[0.91]
              tracking-[-0.055em]
              text-[#271F1F]
            "
            style={{
              transform: `
                translate(
                  ${shadowX}px,
                  ${shadowY}px
                )
              `,
              filter: "blur(5px)",
              opacity: 0.16,
            }}
          >
            I design and build
            <br />
            for the person
            <br />
            on the other side of the screen.
          </h1>

          {/* Actual headline */}

          <h1
            className="
              relative
              font-bricolage
              max-w-[1050px]
              text-[clamp(4rem,8vw,9rem)]
              font-medium
              leading-[0.91]
              tracking-[-0.055em]
              text-black
            "
          >
            I design and build
            <br />
            for the person
            <br />
            on the other side of the the screen.
          </h1>
        </div>

        {/* =================================================
            DESCRIPTION
        ================================================== */}

        <p
          className="
            mt-10
            max-w-[720px]
            text-[18px]
            font-medium
            leading-[1.45]
            text-[#5B615D]
            md:mt-12
            md:text-[20px]
          "
        >
          I turn complex problems into useful, inclusive
          experiences—
          <br className="hidden md:block" />
          then help bring them to life in the browser.
        </p>

        {/* =================================================
            CTA
        ================================================== */}

        <a
          href="#work"
          className="
            group
            mt-12
            inline-flex
            items-center
            gap-1
            text-[17px]
            font-bold
            text-[#B71818]
          "
        >
          <span>Explore selected work</span>

          <span
            className="
              inline-block
              transition-transform
              duration-200
              group-hover:translate-y-1
            "
          >
            ↓
          </span>
        </a>
      </div>

      {/* =====================================================
          LAMP
      ====================================================== */}

      <DeskLamp rotation={lampAngle} />

      {/* =====================================================
          MOBILE LAMP
      ====================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-[-10px]
          right-[-60px]
          z-20
          scale-[0.65]
          lg:hidden
        "
        aria-hidden="true"
      >
        <DeskLamp rotation={0} mobile />
      </div>
    </section>
  );
}