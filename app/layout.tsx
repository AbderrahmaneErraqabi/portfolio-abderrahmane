import type React from "react"
import type { Metadata } from "next"
import { Bricolage_Grotesque } from "next/font/google"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ProjectShellHeader } from "@/components/project-shell-header"
import { WaterBackground } from "@/components/water-background"
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" })

export const metadata: Metadata = {
  title: "Abderrahmane Er-Raqabi",
  description:
    "Portfolio of Abderrahmane Er-Raqabi, Electrical Engineering student at Polytechnique Montréal specializing in embedded systems, AI, and circuit design.",
  icons: {
    icon: [
      { url: "/favicon-96.png?v=2", type: "image/png", sizes: "96x96" },
      { url: "/icon.svg?v=2", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.ico?v=2", type: "image/x-icon" }],
    apple: [{ url: "/apple-touch-icon.png?v=2", type: "image/png", sizes: "180x180" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${bricolage.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <WaterBackground />
        <ProjectShellHeader />
        {children}
        <footer className="site-footer"><span>© {new Date().getFullYear()} Abderrahmane Er-Raqabi</span><a href="#top">Back to top ↑</a></footer>
        <Analytics />
      </body>
    </html>
  )
}
