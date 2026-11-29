export type CaseStudyRecord = {
  slug: string;
  title: string;
  masthead?: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  subtitle: string;
  body: string;
  details: string[];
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
    image: "/Images/Case Studies/fluent-magazine-cover.svg",
    imageAlt: "Fluent Theme Designer magazine cover.",
    summary: "Color science algorithms generating accessible contrast ramps for dynamic UI themes.",
    highlights: ["WCAG AAA Color Ramp Math Engine", "React & Dynamic Tokens Architecture"],
    subtitle: "Bridging the gap between color math algorithms and production UI themes",
    body: "The Fluent Theme Designer was created to solve a persistent challenge in enterprise design systems: maintaining AAA WCAG contrast ratio compliance while allowing teams to dynamically customize brand color palettes across hundreds of web components.",
    details: [
      "Engineered real-time APCA and WCAG 2.1 color contrast evaluation algorithms in TypeScript.",
      "Automated token generation feeding directly into Figma libraries and React component props.",
      "Tested across 45+ Fluent UI components for dark/light mode parity.",
    ],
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
    image: "/Images/Case Studies/fluent-magazine-cover.svg",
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
