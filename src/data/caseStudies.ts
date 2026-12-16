export type StoryImage = { src: string; alt: string; width: number; height: number; displayWidth?: number; label?: string };

export type StoryFigure = { images: StoryImage[]; caption?: string; columns?: 2 | 3 | 4 };

export type StoryChapter = { heading: string; paragraphs: string[]; figures?: StoryFigure[] };

export type CaseStudyRecord = {
  slug: string;
  title: string;
  masthead?: string;
  category: string;
  date?: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  highlights: string[];
  subtitle: string;
  body: string;
  details: string[];
  role?: { title?: string; summary: string };
  story?: StoryChapter[];
  impact?: { stats?: { value: string; label: string }[]; points: string[] };
  link?: { href: string; label: string };
  barcode?: string;
  accent: "pink" | "teak" | "red";
  placeholder?: boolean;
  layout?: "grid";
};

export const caseStudies: CaseStudyRecord[] = [
  {
    slug: "microsoft-365-copilot-redesign",
    title: "Microsoft 365 Copilot Redesign",
    masthead: "M365 COPILOT",
    category: "Product Redesign",
    date: "May – June 2026",
    image: "/Images/Case Studies/Copilot Redesign/copilot-magazine-cover.svg",
    imageAlt: "Microsoft 365 Copilot Redesign magazine cover.",
    summary: "UX craft, motion, and accessibility for the redesigned Microsoft 365 Copilot, including the navigation bar's move to a new design system.",
    highlights: [
      "UX Craft",
      "Motion Design",
      "Accessibility",
      "Responsive Layout",
      "Component Architecture",
      "Design Systems",
      "Cross-Team Collaboration",
    ],
    subtitle: "Process: polishing a product redesign at scale",
    body: "Microsoft redesigned Copilot to be simpler, faster, and more intuitive. Getting there meant moving the product onto a new design system, but many components still carried UX craft issues: missing motion, inconsistent styles, and layouts that broke down on smaller screens. The navigation bar, one of the most-used parts of the product, needed to be rebuilt to the new standards without losing accessibility or responsiveness.",
    details: [
      "Fixed UX craft issues across components with new styling, motion, and accessible behavior.",
      "Partnered with the IA Hub team to add motion and refine styling in the navigation bar.",
      "Helped restructure the navigation bar's component architecture and supported Skinny Nav.",
      "Contributed to the team's 377 closed bugs ahead of launch.",
    ],
    role: {
      title: "UX Engineer",
      summary: "I fixed UX craft issues across Copilot components and partnered with the IA Hub team to bring the navigation bar onto the new design system, from motion and styling to its component architecture.",
    },
    story: [
      {
        heading: "Raising the bar on UX craft",
        paragraphs: [
          "The redesign set a high bar for visual precision, so I worked through UX craft issues across many components. While implementing the new styling, I added motion, refactored styles, and refined layouts, making sure every change kept accessible behavior intact.",
          "Beyond the immediate polish, this work cleaned up the codebase so the product could make a smooth, scalable transition to the core design system and stay aligned across experiences.",
        ],
        figures: [{
          images: [
            {
              label: "Before",
              src: "/Images/Case Studies/Copilot Redesign/Old Design Expanded.svg",
              alt: "The previous Microsoft 365 Copilot design in a browser. A gray left navigation lists Home, Search, and Chat with nested Sales, Agents, Chats, and Pages sections, followed by Notebooks, Create, Actions, and Apps. The main area says Hi, how can I help? above a message box and three suggestion cards.",
              width: 1920,
              height: 1080,
            },
            {
              label: "After",
              src: "/Images/Case Studies/Copilot Redesign/New Design Expanded.svg",
              alt: "The redesigned Microsoft 365 Copilot. A white left navigation has Chat and Cowork tabs, then New chat, Search, Library, Agents, Notebooks, Tasks, and More, followed by Pinned items and a list of recent chats. The main area says Hi, how can I help? above an Ask Copilot box with suggestion chips.",
              width: 1440,
              height: 900,
            },
          ],
          caption: "The previous Copilot layout and the redesign, with a cleaner, lighter navigation.",
        }],
      },
      {
        heading: "Bringing motion to the navigation",
        paragraphs: [
          "Navigation is something people touch constantly, so small details matter. I partnered with the IA Hub team to add motion to the navigation bar: expanding and collapsing, footer motion, and icon hover states.",
          "The goal was motion that makes the navigation feel responsive and easy to follow, without getting in the way of the work people came to do.",
        ],
      },
      {
        heading: "Making it work at every screen size",
        paragraphs: [
          "A navigation bar that looks right on a large monitor can fall apart on a laptop or a narrow window. I refined its responsiveness and padding, and tracked down and resolved UX craft bugs across different screen sizes.",
          "The biggest improvement was on smaller screens, where the navigation now feels as polished as it does on large ones.",
        ],
      },
      {
        heading: "Restructuring the navigation architecture",
        paragraphs: [
          "Polish only lasts if the structure underneath supports it. I contributed to restructuring the navigation bar's component architecture to better align with the new design system's standards.",
          "I also supported the Skinny Nav implementation by reorganizing its layout and motion behavior. This work influenced architectural decisions that made the migration smoother and kept the navigation maintainable and consistent across surfaces.",
        ],
        figures: [
          {
            images: [
              {
                label: "Before",
                src: "/Images/Case Studies/Copilot Redesign/Old Nav.svg",
                alt: "Close-up of the previous navigation: M365 Copilot at the top, then Home, Search, and Chat, with Sales, Agents, Chats, and Pages nested under Chat, followed by Notebooks, Create, Actions, and Apps, and the user's profile at the bottom.",
                width: 284,
                height: 996,
                displayWidth: 260,
              },
              {
                label: "After",
                src: "/Images/Case Studies/Copilot Redesign/New Nav.svg",
                alt: "Close-up of the redesigned navigation: Chat and Cowork tabs, then New chat, Search, Library, Agents, Notebooks, Tasks, and More, a Pinned section with Researcher and two pinned items, a Chats section listing recent conversations, and the user's profile at the bottom.",
                width: 256,
                height: 900,
                displayWidth: 260,
              },
            ],
            caption: "The navigation moved from nested sections to a flatter structure, with Chat and Cowork tabs, pinned items, and recent chats.",
          },
          {
            images: [
              {
                label: "Before",
                src: "/Images/Case Studies/Copilot Redesign/Old Nav Collapsed.svg",
                alt: "The previous Copilot design with the navigation collapsed. The navigation disappears completely, leaving only a small toggle and the word Chat in the top corner.",
                width: 1920,
                height: 1080,
              },
              {
                label: "After",
                src: "/Images/Case Studies/Copilot Redesign/New Design Collapsed.svg",
                alt: "The redesigned Copilot with the navigation collapsed into Skinny Nav: a slim rail of icons for new chat, search, agents, and pinned items, with the user's profile picture at the bottom.",
                width: 1440,
                height: 900,
              },
            ],
            caption: "Collapsed, the old navigation disappeared entirely. Skinny Nav keeps key actions one click away in a slim icon rail.",
          },
        ],
      },
      {
        heading: "Shipping the redesign",
        paragraphs: [
          "Together, our team closed 377 bugs, raising overall product quality, accessibility, and responsiveness. The redesigned Copilot launched and was announced by Microsoft CEO Satya Nadella as simpler, faster, and more intuitive, built to help people stay in the flow of their work.",
          "For me, it showed how system-level work connects directly to a product experience used by many customers, and why that work has to be both scalable and high quality.",
        ],
      },
    ],
    impact: {
      stats: [
        { value: "377", label: "bugs closed together as a team" },
        { value: "Launched", label: "and announced by Microsoft CEO Satya Nadella" },
      ],
      points: [
        "Elevated overall product quality and improved accessibility and responsiveness across Copilot components.",
        "Improved visual polish across navigation experiences, especially on smaller screens.",
        "Influenced navigation architecture decisions, enabling a smoother migration and long-term maintainability across surfaces.",
      ],
    },
    link: {
      href: "https://www.linkedin.com/posts/satyanadella_weve-redesigned-copilot-to-be-simpler-faster-activity-7465812017749204992-zLTF",
      label: "Read Satya Nadella's announcement on LinkedIn",
    },
    barcode: "978-0-365-01",
    accent: "teak",
  },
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
        figures: [{
          images: [{
            src: "/Images/Case Studies/Fluent Theme Designer/Fluent Designer.gif",
            alt: "Animated walkthrough of the Fluent Theme Designer plugin. It opens on a welcome screen with three steps: open the Fluent 2 web UI kit, customize brand and neutral colors, and apply your theme. The designer then uses a color picker to change the brand seed color from Fluent blue, #0f6cbd, to pink, #bd0f6c, and the brand ramp regenerates. Next, the neutral seed color changes from #737782 to #89a3ec and the neutral ramp updates, ready for Apply Theme.",
            width: 832,
            height: 1304,
            displayWidth: 360,
          }],
          caption: "Picking a new brand seed color regenerates the full brand ramp, and the neutral ramp updates the same way.",
        }],
      },
      {
        heading: "Applying brand colors to components",
        paragraphs: [
          "Generating a ramp is only half the job. Designers need to see their brand on real components. Selecting Apply Theme maps the generated ramps onto the Fluent 2 web UI kit, so components like Button pick up the brand color across every style, size, and state at once while keeping accessible contrast.",
          "If a designer wants to start over, Restore default returns the kit to the standard Fluent theme.",
        ],
        figures: [{
          images: [{
            src: "/Images/Case Studies/Fluent Theme Designer/Theme Designer application.png",
            alt: "The Fluent Theme Designer plugin panel beside the Fluent 2 Button component set. The panel shows a brand color ramp generated from seed color #3318b9 and a neutral ramp generated from #737782, with Restore default and Apply Theme buttons. Every Button variant, size, and state on the canvas is themed in the generated purple brand color.",
            width: 2230,
            height: 1352,
          }],
          caption: "A brand seed color of #3318b9 applied to every Button style, size, and state in the Fluent 2 web UI kit.",
        }],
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
    date: "June – September 2023",
    image: "/Images/Case Studies/Fluent Emoji Website/fluent-emoji-magazine-cover2.svg",
    imageAlt: "Fluent Emoji Website magazine cover.",
    summary: "An MVP landing page, built during my internship, that makes Microsoft's Fluent Emoji easy to search, filter, and preview as part of the Fluent 2 ecosystem.",
    highlights: [
      "React",
      "TypeScript",
      "JavaScript",
      "CSS",
      "APIs",
      "Azure Static Hosting",
      "GitHub Pages",
      "Application Insights",
      "Design Iteration",
      "GitHub Collaboration",
    ],
    subtitle: "Process: from internship goal to a shippable MVP",
    body: "Fluent Emoji is a large set of emoji from Microsoft, but there was no dedicated place to explore it. People had to navigate documentation to find the emoji they wanted, with no easy way to search by keyword, narrow the set by category, or see how an emoji looks on light and dark backgrounds. The Fluent 2 ecosystem needed a landing page that made the collection easy to browse, and one the team could keep shipping after my internship ended.",
    details: [
      "Mapped the critical elements of the site and designed an architecture to support them.",
      "Built search, category filtering, and night mode so people can find and preview emoji.",
      "Hosted the site statically on Azure and GitHub Pages and added an Application Insights dashboard.",
      "Ran a bug bash, refined the site with the team, and set it up for handoff.",
    ],
    role: {
      title: "UX Engineer Intern",
      summary: "I owned the Fluent Emoji Website from scoping through handoff. Working with my mentor and the design team, I designed and built the landing page, set up its hosting and metrics, and prepared it to ship as part of the Fluent 2 ecosystem after my internship.",
    },
    story: [
      {
        heading: "Learning the stack and the space",
        paragraphs: [
          "Before writing code, I needed to understand both the project and the tools behind it. I worked through internal and external courses on React, TypeScript, JavaScript, and APIs, and studied the ongoing projects in the Design Horizontals GitHub to see how the team builds and reviews work.",
          "That groundwork let me form my own point of view on how the site should be architected, instead of copying a pattern that didn't fit.",
        ],
      },
      {
        heading: "Mapping what the site needed",
        paragraphs: [
          "With my mentor and the design team, I mapped the critical elements the landing page had to include for people to find an emoji and use it. Rather than cataloging every emoji by hand, I leveraged existing scripts to compile the emoji metadata, so the site could be driven by data that already existed.",
          "From there, I designed the website architecture around those critical elements, so each feature had a clear place to live and the project could grow after I left.",
        ],
        figures: [{
          images: [
            {
              src: "/Images/Case Studies/Fluent Emoji Website/light mode side panel.png",
              alt: "Fluent Emoji Website in light mode with the Grinning face emoji selected. A side panel shows a large preview of the emoji, an SVG format selector, download and copy buttons, and its metadata: Unicode 1f600, group Smileys & Emotion, version 1.0, its glyph, and the keywords face, grin, and grinning face.",
              width: 1947,
              height: 1142,
            },
            {
              src: "/Images/Case Studies/Fluent Emoji Website/dark mode side panel.png",
              alt: "Fluent Emoji Website in dark mode with the Orangutan emoji selected. The side panel shows a large preview, an SVG format selector, download and copy buttons, and its metadata: Unicode 1f9a7, group Animals & Nature, version 12.0, its glyph, and the keywords ape and orangutan.",
              width: 1945,
              height: 1140,
            },
          ],
          caption: "Selecting an emoji opens a details panel built from the compiled metadata: Unicode, group, version, glyph, and keywords.",
        }],
      },
      {
        heading: "Designing ways to find the right emoji",
        paragraphs: [
          "The core of the experience is finding the right emoji quickly. I designed and built a search bar that filters emoji by predefined keywords, and a category selector that lets people choose one or several categories to narrow the collection.",
          "Because emoji show up on all kinds of backgrounds, I also added a night mode toggle, so people can preview how each emoji looks in light and dark mode before they use it.",
        ],
        figures: [
          {
            images: [{
              src: "/Images/Case Studies/Fluent Emoji Website/hover state.png",
              alt: "Fluent Emoji Website in light mode with the Food & Drink category chip highlighted below the search bar. The grid below is filtered to food emoji, including grapes, melon, watermelon, tangerine, lemon, banana, pineapple, mango, red apple, green apple, pear, peach, cherries, and strawberry.",
              width: 1947,
              height: 1145,
            }],
            caption: "Choosing a category, like Food & Drink, narrows the grid to just that group.",
          },
          {
            images: [
              {
                src: "/Images/Case Studies/Fluent Emoji Website/light mode.png",
                alt: "Fluent Emoji Website landing page in light mode: a colorful emoji banner, a search bar, a row of category chips with All selected, and a grid of Smileys & Emotion emoji on white cards.",
                width: 1948,
                height: 1148,
              },
              {
                src: "/Images/Case Studies/Fluent Emoji Website/dark mode hover state.png",
                alt: "Fluent Emoji Website in dark mode with the Animals & Nature category highlighted. Animal emoji such as monkey, gorilla, orangutan, dog, wolf, fox, raccoon, and cat sit on dark cards.",
                width: 1944,
                height: 1140,
              },
            ],
            caption: "Night mode lets people preview emoji on light and dark backgrounds before they use them.",
          },
        ],
      },
      {
        heading: "Building, hosting, and measuring",
        paragraphs: [
          "I built the site as a React application in TypeScript, JavaScript, and CSS that makes API calls for its data. I architected static hosting on Azure and on GitHub Pages through Microsoft EMU, so the site was easy to deploy and maintain.",
          "To understand how the site would be used, I researched and configured Application Insights and built a dashboard that summarizes key metrics, including downloads and searches.",
        ],
      },
      {
        heading: "Testing and refining with the team",
        paragraphs: [
          "Once most of the functionality was in place, I ran a bug bash with members of the Innovation & Technology team. Their feedback, plus ongoing pull requests and code reviews, drove an iterative loop where I polished key functionality, performance, and styling.",
          "I then brought the individual pieces together into one cohesive site and delegated outstanding tasks so the project could finish on time.",
        ],
      },
      {
        heading: "Handing it off",
        paragraphs: [
          "The landing page was built for a smooth transition after my internship, ready for future deployment as part of the broader Fluent 2 ecosystem.",
          "I closed the project with a twenty-minute presentation and live demo. It walked through the technical process, from mapping critical elements and compiling emoji metadata to designing the architecture, and showed how the site expands the Fluent 2 ecosystem.",
        ],
      },
    ],
    impact: {
      stats: [
        { value: "MVP", label: "landing page delivered during my internship" },
        { value: "3", label: "core features: search, category filters, and night mode" },
      ],
      points: [
        "Made Fluent Emoji easy to search, filter by category, and preview in light and dark mode.",
        "Set up the site to ship as part of the broader Fluent 2 ecosystem after my internship.",
        "Gave the team an Application Insights dashboard with metrics on downloads and searches.",
      ],
    },
    barcode: "978-0-120-03",
    accent: "red",
  },
  {
    slug: "icon-scaling-tool",
    title: "Icon Scaling Tool",
    masthead: "ICON SCALING TOOL",
    category: "Figma Plugin",
    date: "July – October 2024",
    image: "/Images/Case Studies/Icon Scaling Tool/icon-scaling-magazine-cover.svg",
    imageAlt: "Icon Scaling Tool magazine cover.",
    summary: "An internal Figma plugin that turns one app icon template into 187 export-ready Marketing, Windows, Android, and Apple assets.",
    highlights: [
      "Figma Plugin API",
      "Icon Production",
      "Asset Export Automation",
      "UI Redesign",
      "ESLint & Prettier",
      "Designer Collaboration",
    ],
    subtitle: "Process: from manual exports to one-click icon generation",
    body: "Every Microsoft app needs its icon delivered in many sizes and formats: marketing assets plus platform-specific sets for Windows, Android, and Apple. Producing them meant updating templates and icons by hand and setting export options one icon at a time. The process was slow, easy to get wrong, and had no consistent timeline, so stakeholder teams couldn't count on when their assets would arrive or whether they'd match the brand.",
    details: [
      "Implemented and published Version 20 of the Icon Scaling Tool to Microsoft Design Tools in Figma.",
      "Designed and built a new tab that generates 187 Marketing, Windows, Android, and Apple assets, each with pre-assigned export settings, from an App production icon template.",
      "Established a consistent icon production procedure with a defined timeframe for delivering assets to stakeholder teams.",
      "Configured ESLint and Prettier for the figma-icon-generator repository, then redesigned the plugin UI and published Version 22.",
    ],
    role: {
      summary: "I designed and built the plugin's new asset generation tab, shaped the icon production process around it, and later redesigned the tool's interface, working with designers throughout to make sure it produced what they expected.",
    },
    story: [
      {
        heading: "The cost of doing it by hand",
        paragraphs: [
          "A single app icon doesn't ship as a single file. It has to be produced at every size and format that marketing pages, Windows, Android, and Apple need. Before this work, designers built those assets by hand, kept templates up to date manually, and configured export settings for each icon individually.",
          "That made every icon update a slow, repetitive task, and small inconsistencies could slip in from one platform to the next. There was also no clear answer to a simple question from stakeholder teams: when will our icons be ready?",
        ],
      },
      {
        heading: "Shipping Version 20",
        paragraphs: [
          "The Icon Scaling Tool is a Figma plugin published to Microsoft Design Tools in Figma, the space designated for app and product icon generation. I implemented and published Version 20, building on the existing tool so designers could keep working in the place they already knew.",
        ],
      },
      {
        heading: "One template, 187 assets",
        paragraphs: [
          "The heart of Version 20 is a new tab I designed and developed. A designer selects icons from an App production icon template, and the plugin generates the full set of Marketing, Windows, Android, and Apple assets from it.",
          "Each generation creates 187 assets, and every one comes with its export settings already assigned. Designers no longer adjust export options icon by icon; the output is ready to export the moment it's created.",
        ],
        figures: [
          {
            images: [
              { src: "/Images/Case Studies/Icon Scaling Tool/Icon Scaling.gif", alt: "Screen recording of the Icon Scaling Tool's App Icon tab next to an App icon production template in Figma. The designer selects the template's 34 icon variants, the tab shows Ready to Generate with an icon preview, and clicking Generate shows a Generating Template loading state.", width: 2164, height: 1544 },
            ],
            caption: "The App Icon tab generates every platform asset from a single App icon production template.",
          },
          {
            images: [
              { src: "/Images/Case Studies/Icon Scaling Tool/Icon Scaling end.png", alt: "The generated output in Figma, grouped into Assets, Windows, Apple, and Android boards. Windows includes app icon, store, badge, splash screen, and tile sizes; Apple includes App Store, iOS, iPadOS, and macOS icons; Android includes app store and adaptive icons.", width: 1914, height: 1564 },
            ],
            caption: "The end result: Marketing, Windows, Apple, and Android assets, each with export settings already assigned.",
          },
        ],
      },
      {
        heading: "Turning a tool into a process",
        paragraphs: [
          "Automation only helps if people can rely on it, so I used the tool to establish a consistent procedure for producing icons. With generation and export settings handled by the plugin, I could also quantify how long asset delivery takes and give stakeholder teams a clear timeframe.",
          "The manual work of generating and updating templates and icons by hand went away. Icon updates now move faster, and because every asset comes from the same template and settings, the results stay consistent with the brand.",
        ],
      },
      {
        heading: "Designing with designers",
        paragraphs: [
          "The people using this tool are designers, so they shaped it from the start. I met with designers every two weeks for iterative feedback on the plugin's UI and UX, checking that its outputs matched what they expected and that its interactions felt natural.",
        ],
      },
      {
        heading: "Cleaning up the code",
        paragraphs: [
          "As the plugin grew, so did its codebase. I configured ESLint and Prettier in the figma-icon-generator repository so new and existing code followed one consistent format, style, and set of lint rules, making the project easier to review and maintain.",
        ],
      },
      {
        heading: "A fresh interface in Version 22",
        paragraphs: [
          "With a solid foundation in place, I turned to the interface itself. For Version 22, I completely redesigned the old UI and applied new styles across the whole tool, then published the update.",
          "The overhaul made the plugin easier to use and streamlined its workflow, so designers spend less time navigating the tool and more time on the icons themselves.",
          "I designed the new flows around one simple pattern. Each starts by asking the designer to select icons on the canvas, shows a live count of what's selected, and keeps the main action disabled until there's something to act on. In the Scaling flow, the designer then chooses all sizes or picks specific ones from 12 to 48 before generating.",
          "The Export flow follows the same steps, so once someone learns one tab they already know the other. After selecting icons, the designer can open additional actions to export metadata or upload the icons to GitHub along with the export.",
        ],
        figures: [
          {
            columns: 4,
            images: [
              { src: "/Images/Case Studies/Icon Scaling Tool/Home.svg", alt: "Icon Scaling Tool plugin home screen with tabs for Scaling, App Icon, Export, Help, and About, and an empty state reading Select one or multiple icons to add.", width: 312, height: 576, label: "1. Start" },
              { src: "/Images/Case Studies/Icon Scaling Tool/Home 2.svg", alt: "Scaling tab with 0 selected, a prompt to select icons for generation, and the Generate button disabled.", width: 312, height: 576, label: "2. Select" },
              { src: "/Images/Case Studies/Icon Scaling Tool/Home 3.svg", alt: "Scaling tab with 9 selected OneNote icons in a grid, an All sizes chip, and the Generate button enabled.", width: 312, height: 576, label: "3. Review" },
              { src: "/Images/Case Studies/Icon Scaling Tool/Home 4.svg", alt: "Scaling tab with the Size panel expanded, showing size chips for All sizes, 12, 16, 20, 24, 28, 32, and 48.", width: 312, height: 576, label: "4. Choose sizes" },
            ],
            caption: "The Scaling flow: select icons on the canvas, review the selection, choose sizes, and generate.",
          },
          {
            columns: 3,
            images: [
              { src: "/Images/Case Studies/Icon Scaling Tool/Export.svg", alt: "Export tab with 0 selected, a prompt to select icons for export, and the Export button disabled.", width: 312, height: 576, label: "1. Select" },
              { src: "/Images/Case Studies/Icon Scaling Tool/Export 2.svg", alt: "Export tab with 9 selected OneNote icons in a grid, a collapsed Export Settings panel, and the Export button enabled.", width: 312, height: 576, label: "2. Review" },
              { src: "/Images/Case Studies/Icon Scaling Tool/Export 3.svg", alt: "Export tab with the Additional actions panel expanded, showing Export Metadata selected and an Upload to GitHub option.", width: 312, height: 576, label: "3. Add actions" },
            ],
            caption: "The Export flow uses the same steps, with optional actions to export metadata or upload to GitHub.",
          },
        ],
      },
    ],
    impact: {
      stats: [
        { value: "187", label: "export-ready assets created in each generation" },
        { value: "4", label: "asset sets: Marketing, Windows, Android, and Apple" },
      ],
      points: [
        "Removed the need to set export options icon by icon, and to generate and update templates and icons by hand.",
        "Gave stakeholder teams a consistent icon production process with a defined delivery timeframe.",
        "Kept icons consistent with the brand across every platform, and made the tool easier to use with a redesigned interface in Version 22.",
      ],
    },
    barcode: "978-0-187-04",
    accent: "pink",
  },
  {
    slug: "responsive-grid-layouts",
    title: "Responsive Grid Layouts",
    masthead: "RESPONSIVE GRIDS",
    category: "Sandbox Prototype",
    date: "April – May 2025",
    image: "/Images/Case Studies/Responsive Layout/responsive-layout-magazine-cover.svg",
    imageAlt: "Responsive Grid Layouts magazine cover.",
    layout: "grid",
    summary: "Responsive layout explorations for Copilot product screens, from landing pages to Copilot Search, with side chat and navigation that adapt to every screen size.",
    highlights: [
      "Responsive Grid Systems",
      "Breakpoint Strategy",
      "Layout Prototyping",
      "Side Chat & Navigation",
      "Copilot Search",
    ],
    subtitle: "Process: designing layouts that adapt across Copilot screens",
    body: "Copilot product screens hold many kinds of content, from landing pages to search results, and each one has to work across a wide range of device sizes. A layout that works for one screen can break down on the next, especially once side chat and navigation start competing for space with the content. Copilot needed layouts that could flex with their content and context instead of fitting just one case.",
    details: [
      "Designed layouts for Copilot product screens where specific grid columns dynamically span content based on context.",
      "Experimented with breakpoint percentages to optimize how side chat and navigation behave as the screen size changes.",
      "Mocked landing pages and current Copilot Search specs to test the layouts against current and future use cases.",
      "Built prototypes that convey responsive layout ideas and serve as future reference material for the product.",
    ],
    role: {
      summary: "I designed and prototyped different layouts for Copilot product screens, exploring how columns, breakpoints, side chat, and navigation could adapt, and tested those ideas against landing pages and Copilot Search specs.",
    },
    story: [
      {
        heading: "One product, many screens",
        paragraphs: [
          "Copilot screens don't all look the same. A landing page, a search experience, and a screen with side chat open each ask something different of the layout, and every one of them has to work from a small screen to a large one.",
          "A rigid grid forces those screens into the same shape. I wanted to design layouts where the grid itself could respond, making room for the content rather than the other way around.",
        ],
      },
      {
        heading: "Columns that span with context",
        paragraphs: [
          "I started with the grid's columns. Instead of treating every column the same, I designed layouts where specific columns dynamically span content based on context, so a piece of content could take up more or less of the screen depending on what surrounded it and how much space was available.",
        ],
      },
      {
        heading: "Tuning the breakpoints",
        paragraphs: [
          "Side chat and navigation are the parts of a Copilot screen most likely to crowd the content. I experimented with breakpoint percentages to find where each should change its behavior, aiming for transitions that feel responsive and intuitive rather than abrupt.",
        ],
      },
      {
        heading: "Designing for real Copilot screens",
        paragraphs: [
          "Layout ideas are easiest to trust when they hold up against real screens. I mocked landing pages and the current Copilot Search specs in each layout, checking that the designs adapted to what Copilot needs today and could stretch to fit future use cases.",
        ],
      },
      {
        heading: "A reference for what comes next",
        paragraphs: [
          "These prototypes were built to communicate. Each layout conveys a different responsive idea, giving the team something concrete to react to, and together they serve as reference material for future Copilot screens.",
        ],
      },
    ],
    impact: {
      points: [
        "Laid the groundwork for more flexible and scalable layouts across Copilot product screens.",
        "Helped Copilot screens support diverse content types and device sizes.",
        "Created prototypes that convey responsive layout ideas and serve as future reference material for the product.",
      ],
    },
    barcode: "978-0-100-05",
    accent: "red",
  },
];
