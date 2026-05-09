import type { Metadata } from "next"
import type { Viewport } from "next"
import { GeistSans } from "geist/font/sans"

import "./globals.css"
import { Navbar } from "@/app/_components/Navbar"
import { ThemeProvider } from "@/app/_components/ThemeProvider"
import { TRPCProvider } from "@/app/_lib/trpc"
import { cn } from "@/app/_lib/utils"

export const metadata: Metadata = {
  title: {
    default: "Frozeria Stok",
    template: "%s | Frozeria Stok",
  },
  description: "Sistem stok opname untuk toko frozen food Frozeria.",
  openGraph: {
    title: "Frozeria Stok",
    description: "Sistem stok opname untuk toko frozen food Frozeria.",
    type: "website",
    locale: "id_ID",
  },
}

export const viewport: Viewport = {
  themeColor: "#fafafa",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={cn("font-sans antialiased", GeistSans.variable)}
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>
          <TRPCProvider>
            <div className="min-h-screen">
              <Navbar />
              {children}
            </div>
          </TRPCProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
