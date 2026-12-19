const baseline = 18;

function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

// Builds a cursive-looking stroke from arches (like "m" and "n") and loops (like "l" and "e").
function scribblePath(seed: number, words: number) {
  const next = random(seed);
  let x = 2;
  const parts: string[] = [];
  for (let word = 0; word < words; word++) {
    parts.push(`M${x.toFixed(1)} ${baseline}`);
    const letters = 3 + Math.floor(next() * 5);
    for (let letter = 0; letter < letters; letter++) {
      const width = 5 + next() * 4;
      const kind = next();
      if (kind < 0.22) {
        const height = 13 + next() * 3;
        parts.push(`c${(width * 1.1).toFixed(1)} -${height.toFixed(1)} ${(-width * 0.4).toFixed(1)} -${height.toFixed(1)} ${(width * 0.6).toFixed(1)} 0`);
        x += width * 0.6;
      } else if (kind < 0.42) {
        const height = 5 + next() * 2;
        parts.push(`c${(width * 0.9).toFixed(1)} -${height.toFixed(1)} ${(-width * 0.2).toFixed(1)} -${height.toFixed(1)} ${(width * 0.7).toFixed(1)} 0`);
        x += width * 0.7;
      } else {
        const height = 5 + next() * 3;
        parts.push(`c${(width * 0.15).toFixed(1)} -${height.toFixed(1)} ${(width * 0.85).toFixed(1)} -${height.toFixed(1)} ${width.toFixed(1)} 0`);
        x += width;
      }
    }
    parts.push(`q3 2 5 -2`);
    x += 5 + 6 + next() * 4;
  }
  return { d: parts.join(" "), width: Math.ceil(x) };
}

export default function Scribble({ seed, words = 3, className = "" }: { seed: number; words?: number; className?: string }) {
  const { d, width } = scribblePath(seed, words);
  return (
    <svg className={className} viewBox={`0 0 ${width} 24`} height="24" width={width} fill="none" aria-hidden="true" focusable="false">
      <path d={d} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
