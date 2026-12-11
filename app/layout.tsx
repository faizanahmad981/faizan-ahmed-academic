import type { Metadata, Viewport } from "next";
import { Figtree, Newsreader } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { profile } from "@/lib/data";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | Academic Profile`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Academic profile of Faizan Ahmed, Software Engineer and prospective Master's / PhD applicant. Research interests in reliable AI, healthcare AI, and intelligent software systems.",
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} | Academic Profile`,
    description:
      "Prospective Master's / PhD applicant. Reliable AI systems, healthcare informatics, and intelligent software.",
    type: "website",
    images: [{ url: profile.photo }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1d3557",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col"
        style={
          {
            ["--font-sans" as string]: "var(--font-figtree), system-ui, sans-serif",
            ["--font-display" as string]:
              "var(--font-newsreader), Georgia, serif",
          } as React.CSSProperties
        }
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
