import type { Metadata } from "next";
import "./globals.css";

import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import ScrollToTop from "@/components/ScrollToTop";
import { ThemeProvider } from "@/components/theme-provider";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = "Natnael Demelash — Software & Automation Engineer";
const description =
  "I build web apps and n8n automations that remove repetitive work. Based in Addis Ababa, open to remote.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.CF_PAGES ? "https://natnael.pages.dev" : "https://nati-dev.vercel.app"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Natnael Demelash", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
