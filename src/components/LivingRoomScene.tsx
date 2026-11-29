const monsteraLeaves = [
  { stem: "M140 310C130 252 144 195 148 151", transform: "translate(148 151) rotate(8)", color: "var(--gnrc-color-foreground-success-primary)", delay: ".3s" },
  { stem: "M140 310C125 262 109 233 90 207", transform: "translate(90 207) rotate(-32) scale(.82)", color: "var(--gnrc-color-background-success-loud)", delay: ".55s" },
  { stem: "M140 310C151 272 171 240 195 216", transform: "translate(195 216) rotate(38) scale(.85)", color: "var(--gnrc-color-background-success-subtle)", delay: ".8s" },
  { stem: "M140 310C133 297 128 288 121 282", transform: "translate(121 282) rotate(-61) scale(.8)", color: "var(--gnrc-color-foreground-success-primary)", delay: "1.1s" },
  { stem: "M140 310Q147 299 157 291", transform: "translate(157 291) rotate(65) scale(.75)", color: "var(--gnrc-color-background-success-subtle)", delay: "1.4s" },
  { stem: "M140 310Q150 276 146 245", transform: "translate(146 245) rotate(-10) scale(.78)", color: "var(--gnrc-color-foreground-success-primary)", delay: "1.7s" },
];

export default function LivingRoomScene() {
  return (
    <div className="living-room-scene" aria-hidden="true">
      <div className="room-ceiling" />
      <div className="room-window">
        <svg viewBox="0 0 180 300" fill="none" focusable="false">
          <path d="M12 288V96a78 78 0 0 1 156 0v192H12Z" fill="var(--gnrc-color-surface-neutral-near)" stroke="var(--gnrc-color-stroke-neutral-soft)" strokeWidth="5" />
          <path d="M24 276V96a66 66 0 0 1 132 0v180H24Z" fill="var(--gnrc-color-background-brand-subtle)" />
          <path d="M90 26v250M24 139h132" stroke="var(--gnrc-color-surface-neutral-nearer)" strokeWidth="7" />
          <path d="M4 290h172" stroke="var(--gnrc-color-stroke-neutral-soft)" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>
      <div className="room-floor" />
      <svg className="room-floor-plant" viewBox="0 0 280 480" fill="none" focusable="false">
        <path d="m88 360-12 103m113-103 12 103M82 421h113" stroke="var(--gnrc-color-stroke-neutral-loud)" strokeWidth="7" strokeLinecap="round" />
        <path d="M70 310h140l-22 115H92L70 310Z" fill="var(--gnrc-color-surface-neutral-near)" stroke="var(--gnrc-color-stroke-neutral-loud)" strokeWidth="5" />
        <path d="M71 310h138l-9 30H78l-7-30Z" fill="var(--gnrc-color-background-brand-loud)" />
        <ellipse cx="140" cy="310" rx="69" ry="12" fill="var(--gnrc-color-background-neutral-soft)" />
        {monsteraLeaves.map((leaf) => (
          <g key={leaf.transform}>
            <path className="monstera-stem" pathLength={1} d={leaf.stem} stroke="var(--gnrc-color-foreground-success-primary)" strokeWidth="4" strokeLinecap="round" style={{ animationDelay: `calc(var(--hero-scene-delay) + ${leaf.delay})` }} />
            <g transform={leaf.transform}>
              <g className="monstera-leaf" style={{ animationDelay: `calc(var(--hero-scene-delay) + ${leaf.delay} + .9s)` }}>
                <path fill={leaf.color} fillRule="evenodd" d="M0 0C-14 16-34 11-43-7L-18-21C-13-24-15-29-20-27L-49-16C-54-27-53-37-48-46L-20-44C-14-44-14-50-20-51L-47-55C-43-67-34-78-26-84L-11-64C-7-60-3-64-6-69L-21-88C-14-97-6-104 0-115C6-104 14-97 21-88L6-69C3-64 7-60 11-64L26-84C34-78 43-67 47-55L20-51C14-50 14-44 20-44L48-46C53-37 54-27 49-16L20-27C15-29 13-24 18-21L43-7C34 11 14 16 0 0ZM-11-39C-17-40-21-32-17-28C-11-25-6-35-11-39ZM11-60C6-57 8-46 13-47C20-49 17-62 11-60Z" />
                <path d="M0 0C-3-31 3-72 0-105" stroke="var(--gnrc-color-background-success-loud)" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>
          </g>
        ))}
      </svg>
      <svg className="room-hanging-plant" viewBox="0 0 200 390" fill="none" focusable="false">
        <g className="hanging-planter">
          {/* Extend the rope above the viewport so it stays attached during the bounce. */}
          <path d="M100-260V40m0 0L42 173m58-133 58 133" stroke="var(--gnrc-color-stroke-neutral-soft)" strokeWidth="3" />
          <circle cx="100" cy="39" r="6" fill="var(--gnrc-color-stroke-neutral-soft)" />
          <path d="M39 170h122l-18 68H57l-18-68Z" fill="var(--gnrc-color-background-brand-subtle)" />
          <path d="M46 187h108m-103 18h98m-93 18h88" stroke="var(--gnrc-color-background-brand-loud)" strokeWidth="3" />
          <ellipse cx="100" cy="170" rx="61" ry="10" fill="var(--gnrc-color-background-neutral-soft)" />
          <g className="hanging-growth">
            <g stroke="var(--gnrc-color-foreground-success-primary)" strokeWidth="4" strokeLinecap="round">
              <path className="hanging-vine" pathLength={1} d="M89 172c-40 7-51 49-40 90s-2 83-25 98" />
              <path className="hanging-vine" pathLength={1} style={{ animationDelay: "calc(var(--hanging-growth-start) + .15s)" }} d="M102 173c44-4 60 41 49 75s0 65 21 80" />
              <path className="hanging-vine" pathLength={1} style={{ animationDelay: "calc(var(--hanging-growth-start) + .2s)", animationDuration: "1.6s" }} d="M104 171c-5 38 18 63 8 103" />
            </g>
            <g fill="var(--gnrc-color-foreground-success-primary)">
              <path className="hanging-leaf" style={{ transformOrigin: "87px 169px", animationDelay: "calc(var(--hanging-growth-start) + .25s)" }} d="M87 169c-31-8-45-24-40-45 26 0 40 14 40 45Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "102px 172px", animationDelay: "calc(var(--hanging-growth-start) + .4s)" }} d="M102 172c-11-25-7-43 13-54 16 21 8 43-13 54Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "53px 221px", animationDelay: "calc(var(--hanging-growth-start) + .8s)" }} d="M53 221c-27-1-39-15-34-33 24 0 36 12 34 33Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "49px 260px", animationDelay: "calc(var(--hanging-growth-start) + 1.5s)" }} d="M49 260c12-24 28-30 43-20-5 24-19 31-43 20Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "41px 324px", animationDelay: "calc(var(--hanging-growth-start) + 2.2s)" }} d="M41 324c-23-8-32-24-24-40 21 6 30 20 24 40Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "151px 228px", animationDelay: "calc(var(--hanging-growth-start) + 1.1s)" }} d="M151 228c-1-26 12-40 31-37 3 23-8 37-31 37Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "154px 286px", animationDelay: "calc(var(--hanging-growth-start) + 2s)" }} d="M154 286c-22-9-29-24-19-39 21 6 29 20 19 39Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "171px 329px", animationDelay: "calc(var(--hanging-growth-start) + 2.5s)" }} d="M171 329c1-21 13-32 28-28-1 19-11 29-28 28Z" />
            </g>
            <g fill="var(--gnrc-color-background-success-subtle)">
              <path className="hanging-leaf" style={{ transformOrigin: "74px 182px", animationDelay: "calc(var(--hanging-growth-start) + .55s)" }} d="M74 182c-8-24-2-41 17-47 12 22 6 37-17 47Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "49px 242px", animationDelay: "calc(var(--hanging-growth-start) + 1.15s)" }} d="M49 242c-22-7-31-21-23-38 23 5 31 18 23 38Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "46px 289px", animationDelay: "calc(var(--hanging-growth-start) + 1.85s)" }} d="M46 289c12-21 27-25 40-15-5 20-18 26-40 15Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "31px 347px", animationDelay: "calc(var(--hanging-growth-start) + 2.55s)" }} d="M31 347c-16-3-26-14-23-28 19 1 28 11 23 28Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "143px 204px", animationDelay: "calc(var(--hanging-growth-start) + .85s)" }} d="M143 204c-17-16-19-33-4-45 17 15 19 30 4 45Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "153px 258px", animationDelay: "calc(var(--hanging-growth-start) + 1.55s)" }} d="M153 258c15-19 30-22 42-9-9 20-23 23-42 9Z" />
              <path className="hanging-leaf" style={{ transformOrigin: "112px 274px", animationDelay: "calc(var(--hanging-growth-start) + 1.75s)" }} d="M112 274c-19-10-24-25-13-37 19 8 24 22 13 37Z" />
            </g>
          </g>
        </g>
      </svg>
      <svg className="room-bookcase" viewBox="0 0 300 290" fill="none" focusable="false">
        <path d="m48 241-10 34m212-34 10 34" stroke="var(--gnrc-color-stroke-neutral-loud)" strokeWidth="8" strokeLinecap="round" />
        <rect x="17" y="106" width="266" height="141" rx="10" fill="var(--gnrc-color-background-neutral-soft)" />
        <rect x="32" y="121" width="236" height="111" rx="3" fill="var(--gnrc-color-stroke-neutral-loud)" />
        <path d="M176 121v111" stroke="var(--gnrc-color-background-neutral-soft)" strokeWidth="10" />
        <rect className="room-book" style={{ animationDelay: "calc(var(--hero-scene-delay) + .2s)" }} x="45" y="137" width="18" height="81" rx="2" fill="var(--gnrc-color-background-brand-loud)" />
        <rect className="room-book" style={{ animationDelay: "calc(var(--hero-scene-delay) + .38s)" }} x="68" y="145" width="23" height="73" rx="2" fill="var(--gnrc-color-background-brand-subtle)" />
        <rect className="room-book" style={{ animationDelay: "calc(var(--hero-scene-delay) + .56s)" }} x="96" y="134" width="16" height="84" rx="2" fill="var(--gnrc-color-surface-neutral-near)" />
        <path className="room-book" style={{ animationDelay: "calc(var(--hero-scene-delay) + .74s)" }} d="m120 144 18-5 19 74-18 5-19-74Z" fill="var(--gnrc-color-background-success-subtle)" />
        <path d="M193 159h59v59h-59z" fill="var(--gnrc-color-surface-neutral-near)" />
        <path d="M205 176h35m-35 9h35" stroke="var(--gnrc-color-stroke-neutral-soft)" strokeWidth="3" />
        <path d="M211 50c-6 15-24 23-24 39 0 12 10 17 29 17s29-5 29-17c0-16-18-24-24-39h-10Z" fill="var(--gnrc-color-background-brand-loud)" />
        <path d="M210 50h12" stroke="var(--gnrc-color-stroke-neutral-loud)" strokeWidth="4" strokeLinecap="round" />
        <rect className="room-book" style={{ animationDelay: "calc(var(--hero-scene-delay) + 1s)" }} x="51" y="95" width="77" height="10" rx="2" fill="var(--gnrc-color-surface-neutral-near)" />
        <rect className="room-book" style={{ animationDelay: "calc(var(--hero-scene-delay) + 1.18s)" }} x="57" y="84" width="80" height="10" rx="2" fill="var(--gnrc-color-background-brand-subtle)" />
      </svg>
    </div>
  );
}
