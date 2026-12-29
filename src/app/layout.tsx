import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Anton, Caveat } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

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

const anton = Anton({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-script",
  weight: ["600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0D1933",
  width: "device-width",
  initialScale: 1,
};

const SEO_TITLE = "Sai Krishna | Java Full Stack & AI Application Developer";
const SEO_DESCRIPTION =
  "Explore the portfolio of Sai Krishna, a Computer Science Engineering student specializing in Java Full Stack Development, Spring Boot, React, and AI-powered applications.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  keywords: [
    "Vajjha Sai Krishna",
    "Sai Krishna",
    "Java Full Stack Developer",
    "AI Application Developer",
    "Spring Boot",
    "Spring AI",
    "LangChain4j",
    "React",
    "PostgreSQL",
    "Software Engineering Portfolio",
  ],
  authors: [{ name: "Vajjha Sai Krishna", url: SITE_URL }],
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
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: "Vajjha Sai Krishna Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/portfolio-assets/Profile/profile.jpeg",
        width: 1024,
        height: 1024,
        alt: "Vajjha Sai Krishna — Java Full Stack & AI Application Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/portfolio-assets/Profile/profile.jpeg",
        width: 1024,
        height: 1024,
        alt: "Vajjha Sai Krishna — Java Full Stack & AI Application Developer",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Vajjha Sai Krishna",
        alternateName: "Sai Krishna",
        jobTitle: "Java Full Stack & AI Application Developer",
        description: SEO_DESCRIPTION,
        url: SITE_URL,
        email: "mailto:vajjhasaikrishna@gmail.com",
        image: `${SITE_URL}/portfolio-assets/Profile/profile.jpeg`,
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
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: "en-US",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${caveat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
