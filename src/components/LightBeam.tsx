"use client";

type LightBeamProps = {
  angle: number;
  x: number;
  y: number;
};

export default function LightBeam({
  angle,
  x,
  y,
}: LightBeamProps) {
  return (
    <div
      className="
        pointer-events-none
        absolute
        z-[5]
        hidden
        lg:block
      "
      aria-hidden="true"
      style={{
        left: `${x * 100}%`,
        top: `${y * 100}%`,
      }}
    >
      <div
        className="
          absolute
          left-0
          top-0
          h-[700px]
          w-[600px]
          origin-top
          -translate-x-1/2
          will-change-transform
        "
        style={{
          transform: `translateX(-50%) rotate(${angle}deg)`,
          clipPath: "polygon(45% 0%, 55% 0%, 100% 100%, 0% 100%)",
          background:
            "linear-gradient(180deg, rgba(255,244,214,0.22) 0%, rgba(255,244,214,0.07) 35%, rgba(255,255,255,0) 100%)",
          filter: "blur(2px)",
        }}
      />
    </div>
  );
}