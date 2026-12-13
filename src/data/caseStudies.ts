export type StoryImage = { src: string; alt: string; width: number; height: number; caption?: string };

export type StoryChapter = { heading: string; paragraphs: string[]; image?: StoryImage };

export type CaseStudyRecord = {
  slug: string;
  title: string;
  masthead?: string;
  category: string;
  date?: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  subtitle: string;
  body: string;
  details: string[];
  role?: { title: string; summary: string };
  story?: StoryChapter[];
  impact?: { stats?: { value: string; label: string }[]; points: string[] };
  link?: { href: string; label: string };
  barcode?: string;
  accent: "pink" | "teak" | "red";
  placeholder?: boolean;
};

export const caseStudies: CaseStudyRecord[] = [
  {
    slug: "fluent-theme-designer",
    title: "Fluent Theme Designer",
    masthead: "FLUENT THEME DESIGNER",
    category: "Figma Plugin",
    date: "October – December 2025",
    image: "/Images/Case Studies/Fluent Theme Designer/fluent-magazine-cover.svg",
    imageAlt: "Fluent Theme Designer magazine cover.",
    summary: "A public Figma plugin, published under Microsoft, that generates accessible brand and neutral color ramps for Fluent UI themes.",
    highlights: [
      "Figma Plugin API",
      "TypeScript",
      "fluent-theme-tools Integration",
      "Color Ramp Generation",
      "WCAG Accessibility",
      "Design Tokens",
      "Cross-Team Collaboration",
    ],
    subtitle: "Process: from a color engine to a published Figma plugin",
    body: "Teams building on Fluent UI needed to bring their own brand colors into the system, but creating color ramps by hand was slow and inconsistent. Hand-picked shades often missed accessibility contrast requirements, drifted from the Fluent Web UI kit, and produced themes that looked different from product to product. Designers needed a reliable way to generate accessible, predictable brand and neutral ramps directly in Figma, where they already work.",
    details: [
      "Integrated the fluent-theme-tools package, the color engine behind Fluent theming, into a Figma plugin built with TypeScript and the Figma Plugin API.",
      "Turned its ramp-generation logic into a designer-facing workflow: enter a brand color and automatically generate accessible, consistent, and predictable brand and neutral color ramps, then apply them to Fluent 2 web UI kit components with one click.",
      "Collaborated with the Fluent Web UI kit team so plugin outputs align with UI kit standards and drop into Fluent components without manual cleanup.",
      "Prepared and published the plugin publicly to the Figma Community under Microsoft.",
    ],
    role: {
      title: "UX Engineer",
      summary: "I owned the plugin end to end: I took an existing color engine, turned it into a tool designers could use inside Figma, aligned it with the Fluent Web UI kit, and published it publicly under Microsoft.",
    },
    story: [
      {
        heading: "Starting from the color engine",
        paragraphs: [
          "The logic for building good Fluent color ramps already existed in fluent-theme-tools, the package behind Fluent theming. It could take a single brand color and produce an accessible, predictable ramp, but it lived in code. Designers, the people choosing brand colors, couldn't reach it from Figma, where they actually work.",
          "So the question became: how do I put that engine in designers' hands without asking them to think about code at all?",
        ],
      },
      {
        heading: "Bringing it into Figma",
        paragraphs: [
          "I built a Figma plugin in TypeScript with the Figma Plugin API and integrated fluent-theme-tools directly into it. I kept the experience small: a designer enters one brand seed color and one neutral seed color, and the plugin generates complete brand and neutral ramps from them.",
          "Because every ramp comes from the same engine, the results are consistent and predictable. The same seed color always produces the same ramp, and the ramps are built with accessible contrast in mind, so no one has to hand-pick shades or check each step on their own.",
        ],
        image: {
          src: "/Images/Case Studies/Fluent Theme Designer/Fluent Designer.gif",
          alt: "Animated walkthrough of the Fluent Theme Designer plugin. It opens on a welcome screen with three steps: open the Fluent 2 web UI kit, customize brand and neutral colors, and apply your theme. The designer then uses a color picker to change the brand seed color from Fluent blue, #0f6cbd, to pink, #bd0f6c, and the brand ramp regenerates. Next, the neutral seed color changes from #737782 to #89a3ec and the neutral ramp updates, ready for Apply Theme.",
          width: 320,
          height: 500,
          caption: "Picking a new brand seed color regenerates the full brand ramp, and the neutral ramp updates the same way.",
        },
      },
      {
        heading: "Applying brand colors to components",
        paragraphs: [
          "Generating a ramp is only half the job. Designers need to see their brand on real components. Selecting Apply Theme maps the generated ramps onto the Fluent 2 web UI kit, so components like Button pick up the brand color across every style, size, and state at once while keeping accessible contrast.",
          "If a designer wants to start over, Restore default returns the kit to the standard Fluent theme.",
        ],
        image: {
          src: "/Images/Case Studies/Fluent Theme Designer/Theme Designer application.png",
          alt: "The Fluent Theme Designer plugin panel beside the Fluent 2 Button component set. The panel shows a brand color ramp generated from seed color #3318b9 and a neutral ramp generated from #737782, with Restore default and Apply Theme buttons. Every Button variant, size, and state on the canvas is themed in the generated purple brand color.",
          width: 2230,
          height: 1352,
          caption: "A brand seed color of #3318b9 applied to every Button style, size, and state in the Fluent 2 web UI kit.",
        },
      },
      {
        heading: "Aligning with the Fluent Web UI kit",
        paragraphs: [
          "A theme is only useful if it fits the system it's applied to. I worked with the Fluent Web UI kit team to make sure the plugin's outputs matched UI kit standards, so a themed kit still looks and behaves like Fluent, just in a team's own brand.",
        ],
      },
      {
        heading: "Shipping it to the community",
        paragraphs: [
          "Finally, I prepared the plugin for release and published it publicly to the Figma Community under Microsoft. What started as a code package is now a tool anyone building with Fluent can open in Figma, and it has reached over 3,000 people.",
        ],
      },
    ],
    impact: {
      stats: [
        { value: "3,000+", label: "people reached on the Figma Community" },
        { value: "Public", label: "plugin published under Microsoft" },
      ],
      points: [
        "Teams create consistent brand and neutral color ramps without hand-picking shades.",
        "Generated ramps meet accessibility standards and match the Fluent Web UI kit, helping teams deliver visually unified interfaces.",
        "Supports cohesive product experiences across Fluent UI, strengthening Microsoft's design language and accessibility standards.",
      ],
    },
    link: {
      href: "https://www.figma.com/community/plugin/1552432883348157011/fluent-theme-designer",
      label: "View the plugin on Figma Community",
    },
    barcode: "978-0-300-08",
    accent: "pink",
  },
  {
    slug: "editorial-output-prototype",
    title: "Editorial Output Prototype",
    masthead: "EDITORIAL OUTPUT",
    category: "Sandbox Prototype",
    image: "/Images/Case Studies/editorial-magazine-cover.svg",
    imageAlt: "Editorial Output Prototype magazine cover.",
    summary: "Generative AI output spaces with contextual color palettes and dynamic typography components.",
    highlights: ["Contextual Expression Tokens", "Fluid Mid-Century Prototyping"],
    subtitle: "AI-assisted layout engine with contextual typography & palette tokens",
    body: "Inspired by print magazine layouts and mid-century modern editorial graphic design, this output prototype explores how generative AI models can output structured layout components that adapt flexibly across device viewports while preserving expressive editorial pacing.",
    details: [
      "Developed a dynamic column-grid algorithm that adjusts font hierarchy dynamically.",
      "Created contextual expression tokens for warm, retro-inspired aesthetic themes.",
      "Integrated fluid SVG graphics and micro-interactions for web readers.",
    ],
    barcode: "978-0-500-02",
    accent: "teak",
  },
  {
    slug: "fluent-emoji-website",
    title: "Fluent Emoji Website",
    masthead: "FLUENT EMOJI",
    category: "Website",
    image: "/Images/Case Studies/fluent-emoji-magazine-cover2.svg",
    imageAlt: "Fluent Emoji Website magazine cover.",
    summary: "Interactive platform showcasing Microsoft 3D emoji assets with instant search & export.",
    highlights: ["High-Performance 3D Vector Catalog", "Global Millions Viewport Optimization"],
    subtitle: "A high-performance interactive catalog for over 1,500 Microsoft 3D emoji assets",
    body: "An open showcase platform giving creators, developers, and designers instantaneous access to thousands of high-definition 3D Fluent emoji assets in SVG, PNG, and GLTF formats.",
    details: [
      "Optimized a virtualized rendering grid capable of rendering 1,500+ animated items at 60 FPS.",
      "Implemented instant category filtering and vector format export pipelines.",
      "Reached over 2 million global impressions upon launch.",
    ],
    barcode: "978-0-120-03",
    accent: "red",
  },
  {
    slug: "design-token-atlas",
    title: "Design Token Atlas",
    category: "Figma Plugin",
    image: "/Images/Case Studies/Fluent Theme Designer/fluent-magazine-cover.svg",
    imageAlt: "Existing Fluent artwork used as a placeholder preview.",
    summary: "Placeholder for a future design systems case study.",
    highlights: ["Placeholder Content", "Design Systems"],
    subtitle: "A future look inside a design token workflow",
    body: "This is a placeholder case study to demonstrate the work carousel. The artwork is reused for this preview; replace it and this sample copy with a future project's story.",
    details: ["Add the project challenge and your role.", "Describe the design and engineering approach.", "Share outcomes when the case study is ready."],
    accent: "pink",
    placeholder: true,
  },
  {
    slug: "interaction-playground",
    title: "Interaction Playground",
    category: "Sandbox Prototype",
    image: "/Images/Case Studies/editorial-magazine-cover.svg",
    imageAlt: "Existing editorial artwork used as a placeholder preview.",
    summary: "Placeholder for a future interactive prototype.",
    highlights: ["Placeholder Content", "Prototyping"],
    subtitle: "A space for the next interactive exploration",
    body: "This placeholder reserves a sleeve for a future prototype. Its content and reused artwork are examples only, not a completed project.",
    details: ["Introduce the interaction you explored.", "Show iterations and implementation decisions.", "Add a working prototype or demo when available."],
    accent: "teak",
    placeholder: true,
  },
  {
    slug: "component-workshop",
    title: "Component Workshop",
    category: "Website",
    image: "/Images/Case Studies/fluent-emoji-magazine-cover2.svg",
    imageAlt: "Existing Fluent Emoji artwork used as a placeholder preview.",
    summary: "Placeholder for a future web engineering case study.",
    highlights: ["Placeholder Content", "Web Engineering"],
    subtitle: "The next chapter in building for the web",
    body: "This is a sample case-study sleeve for testing horizontal browsing. Replace the placeholder description and reused artwork with a future website project.",
    details: ["Outline the product and its audience.", "Explain the component architecture and key decisions.", "Include results and lessons from the finished project."],
    accent: "red",
    placeholder: true,
  },
];
