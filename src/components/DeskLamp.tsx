"use client";

import { useId } from "react";

type DeskLampProps = {
  isOn: boolean;
  onToggle: () => void;
};

const pleats = [15, 30, 45, 60, 75, 90, 105, 118];
const ribs = [
  "M41 230 Q170 245 299 230",
  "M45 210 Q170 225 295 210",
  "M53 190 Q170 205 287 190",
  "M67 170 Q170 185 273 170",
  "M88 150 Q170 165 252 150",
  "M41 260 Q170 275 299 260",
  "M45 280 Q170 295 295 280",
  "M53 300 Q170 315 287 300",
  "M67 320 Q170 335 273 320",
];

export default function DeskLamp({ isOn, onToggle }: DeskLampProps) {
  const gradientId = useId();

  return (
    <button
      type="button"
      className="pendant-button"
      onClick={onToggle}
      aria-label="Paper lantern"
      aria-pressed={isOn}
      aria-describedby={`${gradientId}-hint`}
    >
      <svg viewBox="0 0 340 400" fill="none" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id={`${gradientId}-off`} cx="45%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="60%" stopColor="#F4ECE1" />
            <stop offset="100%" stopColor="#E2D4C1" />
          </radialGradient>
          <radialGradient id={`${gradientId}-on`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="25%" stopColor="#FFDAA3" />
            <stop offset="65%" stopColor="#FF8A30" />
            <stop offset="100%" stopColor="#E04C00" />
          </radialGradient>
        </defs>
        <path d="M170 0V110" stroke="#8C684D" strokeWidth="2.5" />
        <rect x="162" y="104" width="16" height="11" rx="2" fill="#2B1C13" stroke="#593D2B" strokeWidth="1.5" />
        {[false, true].map((lit) => (
          <g key={String(lit)} className={`lantern-globe ${lit ? "lantern-on" : "lantern-off"}`}>
            <circle cx="170" cy="245" r="130" fill={`url(#${gradientId}-${lit ? "on" : "off"})`} stroke={lit ? "#FF9D42" : "#CFC1AF"} strokeWidth="2" />
            <g stroke={lit ? "#FFD8B3" : "#D4C4B0"} opacity={lit ? 0.4 : 0.8}>
              {pleats.map((radius) => (
                <ellipse key={radius} cx="170" cy="245" rx="130" ry={radius} />
              ))}
            </g>
            <g stroke={lit ? "#FFE2C7" : "#E3D5C3"} opacity={lit ? 0.45 : 1}>
              {ribs.map((path) => <path key={path} d={path} />)}
            </g>
            <g stroke={lit ? "#FF9D42" : "#CBB9A3"} strokeWidth="2" opacity={lit ? 0.5 : 1}>
              <path d="M170 115C100 115 100 375 170 375" />
              <path d="M170 115C240 115 240 375 170 375" />
              <path d="M170 115V375" />
            </g>
            <g fill={lit ? "#3D1A0A" : "#3D2A1E"}>
              <ellipse cx="170" cy="115" rx="22" ry="6" />
              <ellipse cx="170" cy="375" rx="22" ry="6" />
            </g>
          </g>
        ))}
      </svg>
      <span className="lamp-hint" id={`${gradientId}-hint`}>Click to turn {isOn ? "off" : "on"}</span>
    </button>
  );
}
