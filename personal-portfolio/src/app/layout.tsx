import type { Metadata } from "next";
import { Poppins, Syne } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/portfolio";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: `${SITE_CONFIG.fullName} — Senior DevOps Engineer, System Architect & Full-Stack Growth Developer`,
  description:
    "With 4+ years of production experience, I architect resilient cloud infrastructure, scalable Next.js applications, and 100% server-side analytics.",
  keywords: [
    "Senior DevOps Engineer",
    "System Architect",
    "Full-Stack Growth Developer",
    "Next.js",
    "PayloadCMS",
    "Server-Side GTM",
    "Meta CAPI",
    "AI-SEO",
    "Docker",
    "Linux VPS",
    "Dhaka Bangladesh",
  ],
  openGraph: {
    title: `${SITE_CONFIG.fullName} — Systems Engineering & Revenue Growth`,
    description:
      "Resilient cloud infrastructure, scalable Next.js & PayloadCMS ecosystems, and 100% server-side analytics.",
    type: "website",
    url: SITE_CONFIG.siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${syne.variable} dark`}>
      <body className="min-h-screen bg-obsidian text-muted antialiased">
        {children}
      </body>
    </html>
  );
}
