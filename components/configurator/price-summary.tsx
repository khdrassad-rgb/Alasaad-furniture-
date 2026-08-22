"use client"

import { motion } from "framer-motion"
import { Check, Plus, Scissors } from "lucide-react"
import { fmtUSD, type Fabric, type PriceBreakdown, type Supplier } from "@/lib/pricing"

export function PriceSummary({
  breakdown,
  fabric,
  supplier,
  title,
  onAdd,
  added,
}: {
  breakdown: PriceBreakdown
  fabric: Fabric
  supplier: Supplier
  title: string
  onAdd: () => void
  added: boolean
}) {
  const rows = [
    { label: "السعر الأساسي", value: fmtUSD(breakdown.basePrice), tone: "default" as const },
    {
      label: "فرق المقاس",
      value: (breakdown.sizeDifferential >= 0 ? "+" : "-") + fmtUSD(Math.abs(breakdown.sizeDifferential)),
      tone: breakdown.sizeDifferential === 0 ? ("muted" as const) : ("default" as const),
    },
    {
      label: `رسوم القماش (${fabric.name})`,
      value: "+" + fmtUSD(breakdown.fabricSurcharge),
      tone: breakdown.fabricSurcharge === 0 ? ("muted" as const) : ("default" as const),
    },
  ]

  return (
    <div className="glass glass-gold rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm font-bold">ملخص السعر الحي</h3>
        <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[11px] font-bold text-emerald-soft">
          تحديث فوري
        </span>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{title}</p>

      <div className="mt-5 space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between text-sm">
            <span className={r.tone === "muted" ? "text-muted-foreground" : "text-foreground/90"}>
              {r.label}
            </span>
            <span className="font-display font-bold tabular-nums">{r.value}</span>
          </div>
        ))}
      </div>

      <div className="my-4 h-px bg-gradient-to-l from-transparent via-gold/40 to-transparent" />

      <motion.div
        key={breakdown.totalPrice}
        initial={{ scale: 0.96, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="rounded-2xl border border-emerald/30 bg-emerald/[0.08] p-4"
      >
        <div className="text-xs text-emerald-soft">السعر الإجمالي</div>
        <div className="mt-1 font-display text-3xl font-black text-emerald-soft tabular-nums">
          {fmtUSD(breakdown.totalPrice)}
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-white/[0.02] p-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Scissors className="h-4 w-4 text-gold" />
          القماش المطلوب
        </div>
        <div className="text-left">
          <div className="font-display text-lg font-bold gold-text tabular-nums">
            {breakdown.fabricMeters.toFixed(2)} م
          </div>
          <div className="font-mono text-[10px] text-muted-foreground">
            {fabric.code} · {supplier}
          </div>
        </div>
      </div>

      {breakdown.units != null && (
        <div className="mt-2 flex items-center justify-between rounded-xl border border-border bg-white/[0.02] px-3 py-2 text-xs">
          <span className="text-muted-foreground">إجمالي الوحدات</span>
          <span className="font-display font-bold">{breakdown.units.toFixed(1)} وحدة</span>
        </div>
      )}

      <button
        onClick={onAdd}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 font-display text-sm font-bold transition-all ${
          added
            ? "bg-emerald text-[#0b1120]"
            : "bg-gold text-[#0b1120] hover:bg-gold-soft active:scale-[0.98]"
        }`}
      >
        {added ? (
          <>
            <Check className="h-4 w-4" strokeWidth={3} />
            أُضيف إلى أوامر التشغيل
          </>
        ) : (
          <>
            <Plus className="h-4 w-4" strokeWidth={3} />
            إنشاء أمر تشغيل
          </>
        )}
      </button>
    </div>
  )
}
