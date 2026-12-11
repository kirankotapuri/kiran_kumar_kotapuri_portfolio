import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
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
  title: "Kiran Kumar Kotapuri | AI Systems & Full-Stack SaaS Engineer",
  description:
    "Full-Stack Engineer specializing in LLM orchestration, PyTorch, Next.js, and Supabase. Builder of Osmida Real Estate AI, DeepfakeForensic AI, and Osmida Home Services.",
  keywords: [
    "AI Engineer",
    "Full-Stack Engineer",
    "Next.js",
    "PyTorch",
    "Supabase",
    "LLM Orchestration",
    "Bangalore",
  ],
  openGraph: {
    title: "Kiran Kumar Kotapuri | AI Systems & Full-Stack SaaS Engineer",
    description:
      "Production AI systems, multi-tenant SaaS platforms, and 2D FFT deepfake forensics.",
    url: "https://kirankotapuri.vercel.app",
    siteName: "Kiran Kumar Kotapuri — Portfolio",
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
    title: "Kiran Kumar Kotapuri | AI Systems & Full-Stack SaaS Engineer",
    description:
      "Production AI systems, multi-tenant SaaS platforms, and 2D FFT deepfake forensics.",
    images: ["/kiran-profile.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0F19] text-[#F9FAFB] selection:bg-blue-500/30 selection:text-blue-200">
        {children}
      </body>
    </html>
  );
}
