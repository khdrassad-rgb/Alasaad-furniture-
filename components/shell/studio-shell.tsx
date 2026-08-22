"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Sofa, LayoutGrid, FileText, KanbanSquare } from "lucide-react"
import { Configurator } from "@/components/configurator/configurator"
import { RoomBuilder } from "@/components/room-builder/room-builder"
import { JobSheet } from "@/components/job-sheet/job-sheet"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

type ModuleId = "configurator" | "room" | "sheet" | "admin"

const NAV: { id: ModuleId; label: string; sub: string; icon: typeof Sofa }[] = [
  { id: "configurator", label: "مُكوّن المنتج", sub: "التسعير الحي", icon: Sofa },
  { id: "room", label: "مخطط الغرفة", sub: "تصميم ثنائي الأبعاد", icon: LayoutGrid },
  { id: "sheet", label: "أمر التشغيل", sub: "ورقة المصنع A4", icon: FileText },
  { id: "admin", label: "لوحة الإدارة", sub: "خط الإنتاج", icon: KanbanSquare },
]

export function StudioShell() {
  const [active, setActive] = useState<ModuleId>("configurator")

  return (
    <div className="min-h-screen bg-studio">
      <TopBar />

      {/* Module navigation */}
      <nav className="no-print sticky top-0 z-40 border-b border-border/60 bg-[#0b1120]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-stretch gap-2 overflow-x-auto px-4 py-3 thin-scroll">
          {NAV.map((item) => {
            const isActive = active === item.id
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={`group relative flex min-w-[9.5rem] flex-1 items-center gap-3 rounded-2xl px-4 py-3 text-right transition-all ${
                  isActive
                    ? "glass glass-gold text-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive ? "bg-gold/15 text-gold" : "bg-white/5 text-muted-foreground group-hover:text-gold"
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-display text-sm font-bold">{item.label}</span>
                  <span className="text-[11px] text-muted-foreground">{item.sub}</span>
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-gold"
                  />
                )}
              </button>
            )
          })}
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 md:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {active === "configurator" && <Configurator />}
            {active === "room" && <RoomBuilder />}
            {active === "sheet" && <JobSheet />}
            {active === "admin" && <AdminDashboard />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="no-print border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        استوديو الأسعد للأثاث الفاخر — نظام التصنيع والتسعير المتكامل © {new Date().getFullYear()}
      </footer>
    </div>
  )
}

function TopBar() {
  return (
    <header className="no-print border-b border-border/60 bg-[#0b1120]/60">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl glass glass-gold">
            <span className="font-display text-xl font-black gold-text">أ</span>
          </div>
          <div className="flex flex-col leading-tight">
            <h1 className="font-display text-lg font-black tracking-tight md:text-xl">
              استوديو <span className="gold-text">الأسعد</span> للأثاث
            </h1>
            <p className="text-[11px] tracking-wide text-muted-foreground">
              AL-ASSAAD FURNITURE STUDIO · LUXURY MANUFACTURING
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald" />
          <span className="text-xs text-muted-foreground">النظام متصل · الوردية النشطة</span>
        </div>
      </div>
    </header>
  )
}
