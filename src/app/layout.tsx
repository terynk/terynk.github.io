import type { Metadata } from "next";
import { Caveat, Fraunces, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teryn Kum | UX Engineer",
  description:
    "UX engineering case studies focused on thoughtful, accessible digital experiences.",
};

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            document.documentElement.dataset.theme =
              localStorage.getItem("portfolio-theme") === "evening" ? "evening" : "daylight";
          } catch (error) {
            console.error("Could not restore the saved theme.", error);
          }
        ` }} />
      </head>
      <body className={`${fraunces.variable} ${jakarta.variable} ${syne.variable} ${caveat.variable}`}>{children}</body>
    </html>
  );
}
