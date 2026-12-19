import Scribble from "@/components/Scribble";

// Outline of the whole envelope (open flap + body) with rounded corners; both SVG layers clip to it.
const envelopeShape = "M0 180 Q0 162 14 150.3 L180 12 Q200 -4 220 12 L386 150.3 Q400 162 400 180 V394 Q400 412 382 412 H18 Q0 412 0 394 Z";

// Back of an open envelope, drawn in a 400×412 space: open flap and inside (behind), letter (middle), folded pocket flaps (front).
export default function ContactEnvelope({ href }: { href: string }) {
  return (
    <article aria-label="Letter to Teryn" className="envelope relative isolate mx-auto aspect-[400/412] w-full max-w-xl text-walnut-800">
      <svg aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full" viewBox="0 0 400 412">
        <defs>
          <clipPath id="envelope-shape-back"><path d={envelopeShape} /></clipPath>
        </defs>
        <g clipPath="url(#envelope-shape-back)">
          <path d="M0 162 L180 12 Q200 -4 220 12 L400 162 Z" className="envelope-flap" />
          <rect x="0" y="162" width="400" height="250" className="envelope-inside" />
        </g>
      </svg>

      <div className="envelope-letter absolute top-[21.4%] right-[10.75%] bottom-[2.9%] left-[10.75%] z-10 rounded-xl px-5 pt-4 sm:px-8 sm:pt-6">
        <div className="flex flex-col gap-3 sm:gap-4">
          <p className="font-hand text-2xl leading-none text-walnut-800 sm:text-4xl">Dear Teryn,</p>
          <div aria-hidden="true" className="space-y-1 text-walnut-700 sm:space-y-2">
            <Scribble seed={11} words={6} className="h-auto max-w-full" />
            <Scribble seed={37} words={5} className="hidden h-auto max-w-full sm:block" />
          </div>
          <a href={href} className="inline-flex w-fit items-center self-center gap-2 rounded-full bg-vermilion px-5 py-2.5 font-serif text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-vermilion-hover sm:px-6 sm:py-3">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            Send a letter
          </a>
        </div>
      </div>

      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 z-20 h-full w-full" viewBox="0 0 400 412">
        <defs>
          <pattern id="envelope-airmail" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="28" height="28" className="envelope-stripe-gap" />
            <rect width="8" height="28" className="envelope-stripe-loud" />
            <rect x="14" width="8" height="28" className="envelope-stripe-subtle" />
          </pattern>
          <clipPath id="envelope-shape-front"><path d={envelopeShape} /></clipPath>
        </defs>
        <g clipPath="url(#envelope-shape-front)">
          <path d="M0 162 L192 284 Q200 290 192 296 L0 412 Z" className="envelope-paper envelope-fold" />
          <path d="M400 162 L208 284 Q200 290 208 296 L400 412 Z" className="envelope-paper envelope-fold" />
          <path d="M0 412 L140 272 Q150 262 165 262 L235 262 Q250 262 260 272 L400 412 Z" className="envelope-paper envelope-fold" />
          <path d="M5 172 V394 Q5 407 18 407 H382 Q395 407 395 394 V172" fill="none" stroke="url(#envelope-airmail)" strokeWidth="10" />
        </g>
      </svg>
    </article>
  );
}
