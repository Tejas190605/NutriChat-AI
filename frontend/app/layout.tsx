import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/providers/AppProviders";
import { ToastContainer } from "@/components/ui/toast";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://nutrichat-ai.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NutriChat AI — Know what's on your plate",
    template: "%s · NutriChat AI",
  },
  description:
    "Snap a meal. Understand your nutrition. Build better habits, one plate at a time. Interactive AI meal scanner, Portion Lab, nutrition analytics, and WhatsApp workflow demo.",
  keywords: [
    "NutriChat AI",
    "meal scanner",
    "nutrition intelligence",
    "Indian food nutrition",
    "portion calculator",
    "WhatsApp nutrition assistant",
  ],
  authors: [{ name: "Tejas Sawant", url: "https://github.com/Tejas190605/NutriChat-AI" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "NutriChat AI — Know what's on your plate",
    description:
      "Warm, visual food intelligence: interactive AI meal scanner, Portion Lab, 25 nutrition scenarios, and 30-day analytics.",
    siteName: "NutriChat AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "NutriChat AI — Know what's on your plate",
    description:
      "Snap a meal. Understand your nutrition. Explore the interactive demo with no sign-up.",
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
    <html
      lang="en"
      className={`light ${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground min-h-screen flex flex-col font-sans antialiased">
        <AppProviders>
          {children}
          <ToastContainer />
        </AppProviders>
      </body>
    </html>
  );
}
