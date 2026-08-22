"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { TrendingUp, Package, Layers, DollarSign, ChevronLeft, ChevronRight } from "lucide-react"
import { useStudio, STAGES, type Stage, type PipelineOrder } from "@/context/studio-context"
import { estimateCost, fmtUSD, fabricLabel } from "@/lib/admin-helpers"

export function AdminDashboard() {
  const { orders, moveOrder } = useStudio()
  const [selectedId, setSelectedId] = useState<string | null>(orders[0]?.id ?? null)
  const selected = orders.find((o) => o.id === selectedId) ?? orders[0] ?? null

  const totals = useMemo(() => {
    const revenue = orders.reduce((s, o) => s + o.breakdown.totalPrice, 0)
    const profit = orders.reduce((s, o) => {
      const c = estimateCost(o.breakdown.totalPrice, o.breakdown.fabricMeters)
      return s + c.netProfit
    }, 0)
    const ready = orders.filter((o) => o.stage === "ready").length
    return { revenue, profit, ready, count: orders.length }
  }, [orders])

  return (
    <div className="space-y-6">
      <div className="glass glass-gold rounded-3xl p-6">
        <div className="flex items-center gap-2 text-gold">
          <TrendingUp className="h-4 w-4" />
          <span className="text-xs font-semibold tracking-wide">لوحة الإدارة · خط الإنتاج</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-black">إدارة المشاريع والتكاليف</h2>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">
          تابع الطلبات عبر مراحل التصنيع، وحلّل هوامش الربح الصافية لكل قطعة.
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={<Package className="h-4 w-4" />} label="إجمالي الطلبات" value={String(totals.count)} tone="gold" />
        <Kpi icon={<Layers className="h-4 w-4" />} label="جاهز للتسليم" value={String(totals.ready)} tone="sky" />
        <Kpi icon={<DollarSign className="h-4 w-4" />} label="إجمالي المبيعات" value={fmtUSD(totals.revenue)} tone="emerald" />
        <Kpi icon={<TrendingUp className="h-4 w-4" />} label="صافي الربح المقدّر" value={fmtUSD(totals.profit)} tone="emerald" />
      </div>

      {/* Kanban */}
      <div className="grid gap-3 lg:grid-cols-5">
        {STAGES.map((stage) => {
          const stageOrders = orders.filter((o) => o.stage === stage.id)
          return (
            <div key={stage.id} className="flex flex-col rounded-2xl border border-border bg-white/[0.015] p-3">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
                  <h3 className="font-display text-xs font-bold">{stage.label}</h3>
                </div>
                <span className="rounded-full bg-white/5 px-2 text-[11px] text-muted-foreground">
                  {stageOrders.length}
                </span>
              </div>
              <div className="flex-1 space-y-2">
                {stageOrders.map((o) => (
                  <KanbanCard
                    key={o.id}
                    order={o}
                    active={o.id === selected?.id}
                    onSelect={() => setSelectedId(o.id)}
                    onMove={(dir) => {
                      const idx = STAGES.findIndex((s) => s.id === o.stage)
                      const next = STAGES[idx + dir]
                      if (next) moveOrder(o.id, next.id as Stage)
                    }}
                  />
                ))}
                {stageOrders.length === 0 && (
                  <div className="rounded-xl border border-dashed border-border/60 py-6 text-center text-[11px] text-muted-foreground">
                    فارغ
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Cost breakdown */}
      {selected && <CostEngine order={selected} />}
    </div>
  )
}

function Kpi({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode
  label: string
  value: string
  tone: "gold" | "emerald" | "sky"
}) {
  const toneClass =
    tone === "emerald" ? "text-emerald-soft" : tone === "sky" ? "text-sky" : "text-gold"
  return (
    <div className="glass rounded-2xl p-4">
      <div className={`flex items-center gap-2 ${toneClass}`}>
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <div className={`mt-2 font-display text-2xl font-black tabular-nums ${toneClass}`}>{value}</div>
    </div>
  )
}

function KanbanCard({
  order,
  active,
  onSelect,
  onMove,
}: {
  order: PipelineOrder
  active: boolean
  onSelect: () => void
  onMove: (dir: number) => void
}) {
  const idx = STAGES.findIndex((s) => s.id === order.stage)
  return (
    <motion.div
      layout
      onClick={onSelect}
      className={`cursor-pointer rounded-xl border p-3 transition-all ${
        active ? "border-gold/60 bg-gold/10" : "border-border bg-elevated hover:border-gold/30"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-gold">{order.orderId}</span>
        <span className="text-[10px] text-muted-foreground">{order.customer}</span>
      </div>
      <div className="mt-1 text-xs font-bold leading-tight">{order.title}</div>
      <div className="mt-1 text-[11px] text-emerald-soft">{fmtUSD(order.breakdown.totalPrice)}</div>
      <div className="mt-2 flex items-center justify-between">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onMove(-1)
          }}
          disabled={idx === 0}
          className="flex h-6 w-6 items-center justify-center rounded-md border border-border disabled:opacity-30 hover:border-gold/40"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <span className="text-[10px] text-muted-foreground">نقل المرحلة</span>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onMove(1)
          }}
          disabled={idx === STAGES.length - 1}
          className="flex h-6 w-6 items-center justify-center rounded-md border border-border disabled:opacity-30 hover:border-gold/40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  )
}

function CostEngine({ order }: { order: PipelineOrder }) {
  const cost = estimateCost(order.breakdown.totalPrice, order.breakdown.fabricMeters)
  const bars = [
    { label: "المواد الخام", value: cost.rawMaterials, color: "#f59e0b" },
    { label: "العمالة", value: cost.labor, color: "#a78bfa" },
    { label: "تكلفة القماش", value: cost.fabricCost, color: "#38bdf8" },
    { label: "صافي الربح", value: Math.max(0, cost.netProfit), color: "#10b981" },
  ]
  const max = Math.max(...bars.map((b) => b.value), 1)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass glass-gold rounded-3xl p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-sm font-bold">محرك تحليل التكلفة</h3>
          <p className="text-xs text-muted-foreground">
            {order.orderId} · {order.title} · القماش {fabricLabel(order.fabricId)}
          </p>
        </div>
        <div className="rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold text-emerald-soft">
          هامش الربح {cost.marginPct.toFixed(1)}%
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Bars */}
        <div className="space-y-4">
          {bars.map((b) => (
            <div key={b.label}>
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">{b.label}</span>
                <span className="font-display font-bold tabular-nums">{fmtUSD(b.value)}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(b.value / max) * 100}%` }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: b.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="rounded-2xl border border-border bg-white/[0.02] p-4">
          <SummaryRow k="سعر البيع" v={fmtUSD(cost.sellingPrice)} />
          <SummaryRow k="إجمالي التكلفة" v={fmtUSD(cost.rawMaterials + cost.labor + cost.fabricCost)} />
          <div className="my-3 h-px bg-gradient-to-l from-transparent via-emerald/40 to-transparent" />
          <div className="flex items-center justify-between">
            <span className="text-sm text-emerald-soft">صافي الربح</span>
            <span className="font-display text-2xl font-black text-emerald-soft tabular-nums">
              {fmtUSD(cost.netProfit)}
            </span>
          </div>
          <div className="mt-3 text-[11px] text-muted-foreground">
            القماش المطلوب: {order.breakdown.fabricMeters.toFixed(2)} م.ط · المورّد {order.supplier}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function SummaryRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 text-sm">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-display font-bold tabular-nums">{v}</span>
    </div>
  )
}
