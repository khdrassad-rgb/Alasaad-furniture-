import type { Metadata, Viewport } from "next"
import { Cairo } from "next/font/google"
import { AppShell } from "@/components/app-shell"
import "./globals.css"

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "مفروشات الأسعد | Al-Assaad Furniture Studio",
  description:
    "استوديو تصنيع الأثاث الفاخر — مُكوّن المنتجات، مُخطط الغرف ثنائي الأبعاد، أوامر التشغيل الصناعية، ولوحة إدارة خط الإنتاج.",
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
    <html lang="ar" dir="rtl" className={`${cairo.variable} bg-background`}>
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
