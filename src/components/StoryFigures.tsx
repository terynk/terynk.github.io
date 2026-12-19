import Image from "next/image";
import type { StoryFigure } from "@/data/caseStudies";

export default function StoryFigures({ figures, bleed = true }: { figures?: StoryFigure[]; bleed?: boolean }) {
  return figures?.map((figure) => {
    const isMulti = figure.images.length > 1;
    return (
      <figure key={figure.images[0].src} className={isMulti && bleed ? "mt-6 lg:-mx-24" : "mt-6"}>
        <div className={isMulti ? `grid gap-4 ${figure.columns === 4 ? "grid-cols-2 sm:grid-cols-4" : figure.columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "sm:grid-cols-2"}` : undefined}>
          {figure.images.map((image) => (
            <div key={image.src}>
              {image.label && <p className="mb-2 text-center font-mono text-xs font-bold tracking-widest text-walnut-700 uppercase dark:text-plaster/70">{image.label}</p>}
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} unoptimized={/\.(gif|svg)$/.test(image.src)} sizes={isMulti ? "(max-width: 640px) 90vw, 480px" : "(max-width: 768px) 90vw, 768px"} style={image.displayWidth ? { maxWidth: image.displayWidth } : undefined} className="mx-auto block h-auto w-full rounded-2xl shadow-[0_2px_8px_rgb(0_0_0/0.15)]" />
            </div>
          ))}
        </div>
        {figure.caption && <figcaption className="mt-3 text-center font-mono text-xs leading-relaxed text-walnut-700 dark:text-plaster/70">{figure.caption}</figcaption>}
      </figure>
    );
  });
}
