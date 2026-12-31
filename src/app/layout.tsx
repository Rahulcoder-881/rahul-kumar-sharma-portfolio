import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { getSiteUrl } from "@/lib/env";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rahul Kumar Sharma — Software Developer",
    template: "%s | Rahul Kumar Sharma",
  },
  description:
    "Personal portfolio of Rahul Kumar Sharma, a Software Developer building digital experiences through code and creativity. Explore projects, technical skills, learning journey, resume, and contact details.",
  keywords: [
    "Rahul Kumar Sharma",
    "Software Developer",
    "Portfolio",
    "Web Development",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Python",
  ],
  authors: [{ name: "Rahul Kumar Sharma" }],
  creator: "Rahul Kumar Sharma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Rahul Kumar Sharma",
    title: "Rahul Kumar Sharma — Software Developer",
    description:
      "Building Digital Experiences Through Code & Creativity. Explore software development projects, skills, resume, and contact.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Kumar Sharma — Software Developer",
    description:
      "Building Digital Experiences Through Code & Creativity.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090F" },
    { media: "(prefers-color-scheme: light)", color: "#F8FAFC" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-[#8B5CF6]/30 selection:text-[#F8FAFC]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
