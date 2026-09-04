import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Teryn Kum | UX Engineer",
  description:
    "UX engineering case studies focused on thoughtful, accessible digital experiences.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
