import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kirankotapuri.vercel.app"),
  title: "Kiran Kotapuri | Full-Stack AI Engineer",
  description:
    "Full-Stack AI Engineer specializing in LLM orchestration, PyTorch, Next.js, and Supabase. Builder of Osmida Real Estate AI, DeepfakeForensic AI, and Osmida Home Services.",
  keywords: [
    "Full-Stack AI Engineer",
    "AI Engineer",
    "Next.js",
    "PyTorch",
    "Supabase",
    "LLM Orchestration",
    "Bangalore",
  ],
  openGraph: {
    title: "Kiran Kotapuri | Full-Stack AI Engineer",
    description:
      "Live AI systems, multi-tenant SaaS platforms, and 2D FFT deepfake forensics.",
    url: "https://kirankotapuri.vercel.app",
    siteName: "Kiran Kotapuri — Portfolio",
    images: [
      {
        url: "/kiran-profile.jpg",
        width: 1024,
        height: 1024,
        alt: "Kiran Kumar Kotapuri",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kiran Kotapuri | Full-Stack AI Engineer",
    description:
      "Live AI systems, multi-tenant SaaS platforms, and 2D FFT deepfake forensics.",
    images: ["/kiran-profile.jpg"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Kiran Kumar Kotapuri",
  url: "https://kirankotapuri.vercel.app",
  image: "https://kirankotapuri.vercel.app/kiran-profile.jpg",
  jobTitle: "Full-Stack AI Engineer",
  email: "mailto:kirankumarkotapuri100@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SRM University-AP",
  },
  sameAs: [
    "https://github.com/kirankotapuri",
    "https://linkedin.com/in/kiran-kumar-kotapuri-431967322",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-blue/25 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-btn focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
