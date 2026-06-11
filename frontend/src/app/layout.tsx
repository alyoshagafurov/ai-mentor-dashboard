import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/store/auth-provider";
import "@/styles/globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ai-mentor.app"),
  title: {
    default: "AI Mentor — Your personal AI growth companion",
    template: "%s · AI Mentor",
  },
  description:
    "AI Mentor is a premium AI coaching platform. Beautiful analytics, an intelligent chat mentor, and a dashboard that makes progress feel inevitable.",
  keywords: [
    "AI mentor",
    "AI SaaS",
    "dashboard",
    "AI coaching",
    "productivity",
  ],
  authors: [{ name: "AI Mentor" }],
  openGraph: {
    title: "AI Mentor — Your personal AI growth companion",
    description:
      "A premium AI coaching platform with beautiful analytics and an intelligent chat mentor.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
            <Toaster position="top-center" />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
