"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "motion/react"
import { Sofa, LayoutGrid, FileText, KanbanSquare, ArrowLeft, Truck, Ruler, Layers } from "lucide-react"
import { SiteFooter } from "@/components/site-footer"
import { BRAND } from "@/lib/brand"

const MODULES = [
  {
    href: "/configurator",
    icon: Sofa,
    title: "مُكوّن المنتج ومحرك التسعير",
    desc: "اختر الموديل والقياس والقماش واحصل على تسعير فوري دقيق مع حساب الأمتار الطولية المطلوبة.",
    tag: "التسعير",
  },
  {
    href: "/planner",
    icon: LayoutGrid,
    title: "مُخطط الغرفة ثنائي الأبعاد",
    desc: "خطط الغرفة بمقياس واقعي، اسحب وأفلت القطع مع محاذاة ذكية للجدران وحساب التكلفة الحية.",
    tag: "التصميم",
  },
  {
    href: "/job-sheet",
    icon: FileText,
    title: "أمر التشغيل الصناعي",
    desc: "ورقة تقنية قابلة للطباعة A4 مع مخططات هندسية وجدول المواد الخام وتفاصيل التصنيع.",
    tag: "المصنع",
  },
  {
    href: "/admin",
    icon: KanbanSquare,
    title: "لوحة الإدارة وخط الإنتاج",
    desc: "لوحة كانبان لمتابعة الطلبات عبر مراحل التصنيع مع محرك تحليل التكلفة وهامش الربح.",
    tag: "الإدارة",
  },
]

const STATS = [
  { icon: Ruler, value: "1م = 100px", label: "مقياس واقعي دقيق" },
  { icon: Layers, value: "4 أقمشة", label: "من موردين معتمدين" },
  { icon: Truck, value: BRAND.valueBadge, label: "لكل الطلبات" },
]

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs font-bold text-gold-soft">
              <Truck className="h-3.5 w-3.5" /> {BRAND.valueBadge} على جميع الطلبات
            </div>
            <h1 className="text-balance text-4xl font-black leading-[1.15] sm:text-5xl lg:text-6xl">
              <span className="text-gradient-gold">{BRAND.nameAr}</span>
              <br />
              <span className="text-foreground">تصنيع الأثاث الفاخر بدقة صناعية</span>
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              منصة متكاملة من التصميم إلى التصنيع: كوّن منتجك، خطط غرفتك بمقياس واقعي،
              أصدر أوامر تشغيل هندسية دقيقة، وأدر خط الإنتاج بالكامل من مكان واحد.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/configurator"
                className="group inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-extrabold text-background transition-transform hover:scale-[1.02]"
              >
                ابدأ التكوين
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <Link
                href="/planner"
                className="inline-flex items-center gap-2 rounded-xl border border-border-strong bg-surface-2 px-6 py-3 text-sm font-bold text-foreground transition-colors hover:border-gold/40"
              >
                جرّب مُخطط الغرفة
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {STATS.map((s) => {
                const Icon = s.icon
                return (
                  <div key={s.label} className="glass rounded-2xl p-4">
                    <Icon className="mb-2 h-5 w-5 text-gold" />
                    <div className="text-sm font-extrabold text-foreground">{s.value}</div>
                    <div className="text-[11px] text-muted-foreground">{s.label}</div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl gold-border">
              <Image
                src="/hero-sofa.png"
                alt="كنبة زاوية فاخرة من مفروشات الأسعد"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 left-4 flex items-center justify-between rounded-2xl glass px-4 py-3">
                <div>
                  <div className="text-xs text-muted-foreground">زاوية L فاخرة</div>
                  <div className="text-sm font-bold text-foreground">القياس الأساسي 730 سم</div>
                </div>
                <div className="text-lg font-black text-emerald-soft">$1,237.50</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">الوحدات الأربع المترابطة</h2>
          <p className="mt-2 text-muted-foreground">نظام واحد يربط التصميم بالتسعير بالتصنيع.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {MODULES.map((m, i) => {
            const Icon = m.icon
            return (
              <motion.div
                key={m.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  href={m.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 transition-all hover:border-gold/40 hover:bg-surface-2"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/25">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-border-strong px-3 py-1 text-[11px] font-bold text-muted-foreground">
                      {m.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-foreground">{m.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-gold-soft">
                    فتح الوحدة
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </section>

      <SiteFooter />
    </>
  )
}
