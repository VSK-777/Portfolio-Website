import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B1120",
  width: "device-width",
  initialScale: 1,
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined);

export const metadata: Metadata = {
  title: "Vajjha Sai Krishna | AI Powered Java Full Stack Portfolio",
  description: "B.Tech CSE undergraduate specializing in AI Powered Java Full Stack engineering with Spring Boot, React, TypeScript, PostgreSQL, and Generative AI integrations.",
  keywords: ["Vajjha Sai Krishna", "AI Powered Java Full Stack", "Spring Boot", "Spring AI", "React", "TypeScript", "Portfolio"],
  authors: [{ name: "Vajjha Sai Krishna" }],
  openGraph: {
    title: "Vajjha Sai Krishna | AI Powered Java Full Stack Portfolio",
    description: "AI Powered Java Full Stack engineering projects, backend architectures, and competitive programming profile.",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "Vajjha Sai Krishna Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vajjha Sai Krishna | AI Powered Java Full Stack Portfolio",
    description: "AI Powered Java Full Stack engineering projects, backend architectures, and certifications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Vajjha Sai Krishna",
    "jobTitle": "B.Tech CSE Student | AI Powered Java Full Stack",
    ...(siteUrl ? { "url": siteUrl } : {}),
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script id="json-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
