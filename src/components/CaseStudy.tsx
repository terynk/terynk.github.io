import Image from "next/image";

type CaseStudyProps = {
	title: string;
	image?: string;
	imageAlt?: string;
};

export default function CaseStudy({
	title,
	image,
	imageAlt,
}: CaseStudyProps) {
	return (
		<article
			className="group relative aspect-[17/22] overflow-hidden rounded-sm shadow-[0_0.5rem_1.5rem_rgb(31_39_34_/_8%)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_1.5rem_3.5rem_rgb(31_39_34_/_16%)]"
			aria-label={title}
		>
			<div className="relative size-full overflow-hidden">
				{image ? (
					<Image
						className="object-cover"
						src={image}
						alt={imageAlt ?? ""}
						fill
						sizes="(max-width: 46rem) 100vw, (max-width: 64rem) 50vw, 33vw"
					/>
				) : (
					<div className="flex size-full flex-col justify-between bg-[#ebe9e3] p-7">
					<span className="text-[0.65rem] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
						Case Study
					</span>
					<h3 className="max-w-[10ch] text-[clamp(2rem,3vw,3rem)] leading-[0.95] tracking-[-0.04em]">
						{title}
					</h3>
					</div>
				)}
			</div>

			<div
				className="pointer-events-none absolute top-0 right-0 z-10 size-16 origin-top-right scale-0 rotate-[-6deg] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:rotate-0"
				aria-hidden="true"
			>
				<span
					className="absolute inset-0 bg-white"
					style={{
						clipPath: 'path("M -4 -4 H 64 V 64 C 48 59 20 54 -4 -4 Z")',
					}}
				/>
				<span
					className="absolute inset-0 bg-[linear-gradient(135deg,#fff_0%,#fff_42%,#e1e3e6_78%,#f8f9fa_100%)] [filter:drop-shadow(-0.18rem_0.25rem_0.3rem_rgb(31_39_34_/_18%))]"
					style={{
						clipPath:
							'path("M 0 0 C 16 2 18 36 64 64 C 46 51 28 58 14 50 C 5 39 3 16 0 0 Z")',
					}}
				/>
			</div>
		</article>
	);
}
