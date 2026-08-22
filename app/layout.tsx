import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cairo, Tajawal } from "next/font/google"
import "./globals.css"

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
})

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-tajawal",
  display: "swap",
})

export const metadata: Metadata = {
  title: "الأسعد — استوديو الأثاث الفاخر | Al-Assaad Furniture Studio",
  description:
    "منصة تصنيع الأثاث الفاخر: مُكوّن المنتجات ومحرك التسعير، مخطط الغرف التفاعلي، أوامر التشغيل الصناعية، ولوحة إدارة خط الإنتاج.",
  generator: "v0.app",
}

export const viewport: Viewport = {
  themeColor: "#0b1120",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${tajawal.variable} bg-background`}>
      <body className="bg-studio min-h-screen antialiased">{children}</body>
    </html>
  )
}
