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

const DEFAULT_SITE_URL = "https://vajjha-sai-krishna.vercel.app";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : DEFAULT_SITE_URL);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vajjha Sai Krishna | Java Full-Stack & AI Application Developer",
  description:
    "B.Tech CSE undergraduate specializing in Java Full-Stack & AI Application Development with Spring Boot, REST APIs, React, TypeScript, PostgreSQL, and Generative AI integrations.",
  keywords: [
    "Vajjha Sai Krishna",
    "Java Full-Stack Developer",
    "AI Application Developer",
    "Spring Boot",
    "Spring AI",
    "LangChain4j",
    "React",
    "TypeScript",
    "PostgreSQL",
    "Software Engineering Portfolio",
  ],
  authors: [{ name: "Vajjha Sai Krishna", url: siteUrl }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: "Vajjha Sai Krishna | Java Full-Stack & AI Application Developer",
    description:
      "B.Tech CSE student building secure Java/Spring Boot backends, React/TypeScript interfaces, PostgreSQL systems, and practical Generative AI applications.",
    url: siteUrl,
    siteName: "Vajjha Sai Krishna Portfolio",
    type: "website",
    images: [
      {
        url: "/portfolio-assets/Profile/profile.jpeg",
        alt: "Vajjha Sai Krishna — Java Full-Stack & AI Application Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vajjha Sai Krishna | Java Full-Stack & AI Application Developer",
    description:
      "Java Full-Stack & AI Application Development projects, verifiable backend engineering evidence, and competitive programming profile.",
    images: ["/portfolio-assets/Profile/profile.jpeg"],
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
    name: "Vajjha Sai Krishna",
    jobTitle: "B.Tech CSE Student | Java Full-Stack & AI Application Developer",
    url: siteUrl,
    email: "mailto:vajjhasaikrishna@gmail.com",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Vasireddy Venkatadri Institute of Technology",
    },
    sameAs: [
      "https://github.com/VSK-777",
      "https://www.linkedin.com/in/vajjha-sai-krishna",
      "https://www.codechef.com/users/v_sai_krishna",
      "https://leetcode.com/u/VAJJHA_SAI_KRISHNA/",
    ],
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
