import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SystemStatusBar } from "@/components/layout/SystemStatusBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Aditya Patil",
    "AI Engineer",
    "Software Engineer",
    "Full-Stack Developer",
    "Machine Learning",
    "Next.js",
    "React",
    "Node.js",
    "Python",
    "RAG",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.name,
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    creator: "@adityapatil",
  },
  icons: {
    icon: "/small-dev.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-emerald-500 selection:text-white dark:selection:bg-[#00ff66] dark:selection:text-[#050807] transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {/* Top HUD Telemetry Bar */}
          {/* <SystemStatusBar /> */}

          {/* Sticky Retro Navbar */}
          <Navbar />

          {/* Main Content Area */}
          <main className="flex-1 w-full">{children}</main>

          {/* Retro Footer */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
