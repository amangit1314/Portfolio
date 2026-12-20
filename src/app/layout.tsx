import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins", // Add this line
});

const inter = Inter({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter", // Add this line
});

import { Providers } from "@/components/layout/Providers";
import AICopilot from "@/features/ai-copilot/components/AICopilot";
import StructuredData from "@/components/layout/StructuredData";
import { HudChrome } from "@/components/layout/hud/HudChrome";
import { LenisProvider } from "@/components/layout/LenisProvider";
import { PageTransition } from "@/components/layout/PageTransition";
import { SITE_URL } from "@/config/site";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const portfolioTitle = "Aman Soni | Backend & AI Application Engineer";
const portfolioDescription =
  "Explore Aman Soni’s Python and TypeScript projects in document review, LLM evaluation and event recommendations, with code, case studies and test results.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: portfolioTitle, template: "%s | Aman Soni" },
  description: portfolioDescription,
  keywords: ["Aman Soni", "Backend engineering", "AI applications", "Python", "TypeScript", "PostgreSQL", "LLM evaluation"],
  authors: [{ name: "Aman Soni", url: SITE_URL }],
  creator: "Aman Soni",
  publisher: "Aman Soni",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Aman Soni",
    title: portfolioTitle,
    description: portfolioDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioDescription,
    creator: "@amanshipss",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${inter.variable}`}
    >
      <body className="font-inter" suppressHydrationWarning>
        <StructuredData />
        <Providers>
          <LenisProvider />
          <HudChrome />
          <PageTransition>{children}</PageTransition>
          <AICopilot />
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  );
}
