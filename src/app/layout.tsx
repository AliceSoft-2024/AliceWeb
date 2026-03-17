import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/HeaderFixed";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookieBanner";
import AnalyticsLoader from "../components/AnalyticsLoader";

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

export const metadata: Metadata = {
  title: "Alice Soft - AI-First Software Development",
  description:
    "AI-first software development company building scalable web, mobile, and AI-powered applications for modern businesses. We help companies adopt AI meaningfully as production-ready systems.",
  keywords:
    "AI software development, web applications, mobile apps, AI chatbots, AI automations, UX design",
  authors: [{ name: "Alice Soft" }],
  openGraph: {
    title: "Alice Soft - AI-First Software Development",
    description:
      "Building scalable web, mobile, and AI-powered applications with clarity and purpose.",
    url: "https://alicesoft.com",
    siteName: "Alice Soft",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alice Soft - AI-First Software Development",
    description: "AI-first software development for modern businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" hrefLang="en-IN" href="https://alicesoft.com/" />
        <link rel="alternate" hrefLang="en-US" href="https://alicesoft.com/" />
        <link rel="alternate" hrefLang="en-GB" href="https://alicesoft.com/" />
        <link
          rel="alternate"
          hrefLang="hi-IN"
          href="https://alicesoft.com/hi/"
        />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link
          rel="preload"
          href="/fonts/Geist-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/Geist-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900 dark:bg-black dark:text-white`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white dark:bg-black text-sm rounded px-3 py-2 z-50"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="min-h-screen">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <AnalyticsLoader />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Alice Soft",
              url: "https://alicesoft.com",
              logo: "https://alicesoft.com/logo.png",
              sameAs: [
                "https://www.linkedin.com/company/alicesoft",
                "https://twitter.com/alicesoft",
              ],
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
