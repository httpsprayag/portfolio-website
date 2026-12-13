import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { PROFILE } from "@/constants/profile";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { PageLoader } from "@/components/ui/PageLoader";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display-raw",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body-raw",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-raw",
  display: "swap",
});

const siteUrl = "https://prayagbhimani.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s — ${PROFILE.name}`,
  },
  description:
    "Portfolio of Prayag Bhimani, a Senior React Developer and MERN Stack Engineer building fast, accessible, production-grade web applications.",
  keywords: [
    "Prayag Bhimani",
    "React Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "Frontend Engineer",
    "Rajkot",
    "Gujarat",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Senior React Developer and MERN Stack Engineer building fast, accessible, production-grade web applications.",
    siteName: `${PROFILE.name} Portfolio`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: PROFILE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description:
      "Senior React Developer and MERN Stack Engineer building fast, accessible, production-grade web applications.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <SmoothScrollProvider>
            <PageLoader />
            <CursorGlow />
            {children}
            <ScrollToTop />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
