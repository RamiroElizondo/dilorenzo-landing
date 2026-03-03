import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Libre_Baskerville } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
  weight: ["400", "700"],
})

export const metadata: Metadata = {
  title: "Dilorenzo Peinados | Más de 100 años en San Juan",
  description:
    "Peluquería y peinados masculinos y femeninos con más de 100 años de tradición en San Juan, Argentina. Reservá tu turno por WhatsApp.",
  keywords: [
    "peluquería",
    "peinados",
    "barbería",
    "San Juan",
    "Argentina",
    "cortes de pelo",
    "Dilorenzo",
  ],
  authors: [{ name: "Dilorenzo Peinados" }],
  openGraph: {
    title: "Dilorenzo Peinados | Más de 100 años en San Juan",
    description:
      "Peluquería y peinados masculinos y femeninos con más de 100 años de tradición en San Juan, Argentina.",
    url: "https://dilorenzopeinados.com",
    siteName: "Dilorenzo Peinados",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dilorenzo Peinados | Más de 100 años en San Juan",
    description:
      "Peluquería y peinados masculinos y femeninos con más de 100 años de tradición.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${libreBaskerville.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
