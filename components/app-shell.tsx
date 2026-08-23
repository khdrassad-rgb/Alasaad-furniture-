"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, type ReactNode } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Sofa, LayoutGrid, FileText, KanbanSquare, Truck, Phone, Menu, X } from "lucide-react"
import { StudioProvider } from "@/lib/store"
import { BRAND } from "@/lib/brand"

const NAV = [
  { href: "/", label: "الرئيسية", icon: Sofa, exact: true },
  { href: "/configurator", label: "مُكوّن المنتج", icon: Sofa },
  { href: "/planner", label: "مُخطط الغرفة", icon: LayoutGrid },
  { href: "/job-sheet", label: "أمر التشغيل", icon: FileText },
  { href: "/admin", label: "لوحة الإدارة", icon: KanbanSquare },
]

function Brandmark() {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="grid h-11 w-11 place-items-center rounded-xl gold-border bg-surface-2 text-gold shrink-0">
        <span className="font-black text-lg leading-none">الأ</span>
      </div>
      <div className="leading-tight">
        <div className="font-extrabold text-base text-gradient-gold">{BRAND.nameAr}</div>
        <div className="text-[11px] tracking-wide text-muted-foreground">{BRAND.nameEn}</div>
      </div>
    </Link>
  )
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <>
      {NAV.map((item) => {
        const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              active
                ? "text-gold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" strokeWidth={2.2} />
            {item.label}
            {active && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 -z-10 rounded-lg bg-gold/10 ring-1 ring-gold/30"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
          </Link>
        )
      })}
    </>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <StudioProvider>
      <div className="min-h-screen">
        <header className="no-print sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
            <Brandmark />
            <nav className="hidden items-center gap-1 lg:flex">
              <NavLinks />
            </nav>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 text-xs font-bold text-emerald-soft sm:flex">
                <Truck className="h-3.5 w-3.5" />
                {BRAND.valueBadge}
              </div>
              <a
                href={`https://wa.me/963${BRAND.mainWhatsApp.replace(/^0/, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-full gold-border bg-surface-2 px-3 py-1.5 text-xs font-bold text-gold-soft md:flex"
              >
                <Phone className="h-3.5 w-3.5" />
                {BRAND.mainWhatsApp}
              </a>
              <button
                onClick={() => setOpen((v) => !v)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-surface-2 text-foreground lg:hidden"
                aria-label="القائمة"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <AnimatePresence>
            {open && (
              <motion.nav
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden border-t border-border/70 lg:hidden"
              >
                <div className="flex flex-col gap-1 p-3">
                  <NavLinks onNavigate={() => setOpen(false)} />
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>{children}</main>
      </div>
    </StudioProvider>
  )
}
