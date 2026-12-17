import type { Metadata, Viewport } from "next";
import {
  Inter,
  Inter_Tight,
  Instrument_Serif,
  JetBrains_Mono,
  Sacramento,
} from "next/font/google";
import AppShell from "@/components/AppShell";
import "@/index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const sacramento = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-sacramento",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F2ECE1",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://trikam-portfolio.vercel.app"),
  title: {
    default: "Trikam Devasi | Full-Stack Developer & B.Tech CSE Student",
    template: "%s | Trikam Devasi",
  },
  description:
    "TRIKAM.DEV — Portfolio of Trikam Devasi, Full-Stack Developer & B.Tech CSE student specializing in React, Next.js, Node.js, TypeScript, Redis, and real-time WebSocket systems.",
  keywords: [
    "Trikam Devasi",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "Socket.io",
    "Software Engineering Intern",
    "Portfolio",
  ],
  authors: [{ name: "Trikam Devasi", url: "https://trikam-portfolio.vercel.app" }],
  creator: "Trikam Devasi",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://trikam-portfolio.vercel.app/",
    title: "Trikam Devasi | Full-Stack Developer & B.Tech CSE Student",
    description:
      "Building ideas into systems. Turning problems into products. Explore Project X-Ray, API Lab, Incident Room, and verified full-stack engineering work.",
    siteName: "TRIKAM.DEV",
    images: [
      {
        url: "/trikam-devasi-profile.jpg",
        width: 800,
        height: 800,
        alt: "Trikam Devasi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@TrikamDevasi16",
    creator: "@TrikamDevasi16",
    title: "Trikam Devasi | Full-Stack Developer & B.Tech CSE Student",
    description:
      "Building ideas into systems. Turning problems into products. Full-Stack Developer specializing in React, Next.js, Node.js, and real-time systems.",
    images: ["/trikam-devasi-profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://trikam-portfolio.vercel.app/#person",
  name: "Trikam Devasi",
  url: "https://trikam-portfolio.vercel.app/",
  image: "https://trikam-portfolio.vercel.app/trikam-devasi-profile.jpg",
  jobTitle: "Full-Stack Developer & B.Tech CSE Student",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Swaminarayan University",
    location: "Kalol, Gujarat, India",
  },
  sameAs: [
    "https://www.linkedin.com/in/trikam-devasi/",
    "https://github.com/TrikamDevasi",
    "https://x.com/TrikamDevasi16",
    "https://leetcode.com/u/TrikamDevasi/",
  ],
  knowsAbout: [
    "Full-Stack Web Development",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "PostgreSQL",
    "Redis",
    "WebSockets",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${sacramento.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
