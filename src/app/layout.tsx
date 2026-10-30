import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teryn Kum | UX Engineer",
  description:
    "UX engineering case studies focused on thoughtful, accessible digital experiences.",
};

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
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
    <html lang="en">
      <body className={`${playfair.variable} ${jakarta.variable} ${syne.variable}`}>{children}</body>
    </html>
  );
}
