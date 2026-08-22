"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Minus, Plus, Ruler, Layers, Check, Sparkles } from "lucide-react"
import {
  CORNER,
  FABRICS,
  SUPPLIERS,
  MODULAR_UNITS,
  calcCorner,
  calcModular,
  fmtUSD,
  type FabricId,
  type ModelId,
  type ModularKind,
  type ModularSelection,
  type Supplier,
} from "@/lib/pricing"
import { useStudio } from "@/context/studio-context"
import { PriceSummary } from "./price-summary"

const MODELS: { id: ModelId; name: string; desc: string }[] = [
  { id: "corner", name: "كنبة زاوية L", desc: "تصميم زاوية بطول قابل للتخصيص بالسنتيمتر" },
  { id: "modular", name: "طقم مودولار", desc: "وحدات قابلة للتجميع بنظام تسعير الوحدة" },
]

export function Configurator() {
  const { addProduct } = useStudio()
  const [model, setModel] = useState<ModelId>("corner")
  const [sizeCm, setSizeCm] = useState(CORNER.baselineCm)
  const [sel, setSel] = useState<ModularSelection>({ triple: 1, double: 1, single: 2 })
  const [extraCm, setExtraCm] = useState(0)
  const [fabricId, setFabricId] = useState<FabricId>("boucle")
  const [supplier, setSupplier] = useState<Supplier>(SUPPLIERS[0])
  const [added, setAdded] = useState(false)

  const fabric = FABRICS.find((f) => f.id === fabricId)!

  const breakdown = useMemo(
    () => (model === "corner" ? calcCorner(sizeCm, fabric) : calcModular(sel, fabric, extraCm)),
    [model, sizeCm, sel, extraCm, fabric],
  )

  const title =
    model === "corner"
      ? `كنبة زاوية L — ${sizeCm} سم`
      : `طقم مودولار — ${sel.triple}×٣ + ${sel.double}×٢ + ${sel.single}×١`

  function handleAdd() {
    addProduct({
      model,
      title,
      sizeCm: model === "corner" ? sizeCm : extraCm,
      fabricId,
      supplier,
      breakdown,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <Header />

        {/* Model selector */}
        <Section title="اختيار الطراز" icon={<Layers className="h-4 w-4" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            {MODELS.map((m) => {
              const isActive = model === m.id
              return (
                <button
                  key={m.id}
                  onClick={() => setModel(m.id)}
                  className={`rounded-2xl border p-4 text-right transition-all ${
                    isActive
                      ? "border-gold/60 bg-gold/10 shadow-[0_0_0_1px_rgba(245,158,11,0.2)]"
                      : "border-border bg-white/[0.02] hover:border-gold/30"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-base font-bold">{m.name}</span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        isActive ? "border-gold bg-gold text-[#0b1120]" : "border-muted"
                      }`}
                    >
                      {isActive && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{m.desc}</p>
                </button>
              )
            })}
          </div>
        </Section>

        {/* Model-specific controls */}
        {model === "corner" ? (
          <Section title="أبعاد الكنبة" icon={<Ruler className="h-4 w-4" />}>
            <CornerControls sizeCm={sizeCm} setSizeCm={setSizeCm} />
          </Section>
        ) : (
          <Section title="تكوين الوحدات" icon={<Layers className="h-4 w-4" />}>
            <ModularControls sel={sel} setSel={setSel} extraCm={extraCm} setExtraCm={setExtraCm} />
          </Section>
        )}

        {/* Fabric catalog */}
        <Section title="كتالوج الأقمشة · التوريد عند الطلب" icon={<Sparkles className="h-4 w-4" />}>
          <FabricCatalog
            supplier={supplier}
            setSupplier={setSupplier}
            fabricId={fabricId}
            setFabricId={setFabricId}
          />
        </Section>
      </div>

      {/* Sticky price summary */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <PriceSummary
          breakdown={breakdown}
          fabric={fabric}
          supplier={supplier}
          title={title}
          onAdd={handleAdd}
          added={added}
        />
      </div>
    </div>
  )
}

function Header() {
  return (
    <div className="glass glass-gold rounded-3xl p-6">
      <div className="flex items-center gap-2 text-gold">
        <Sparkles className="h-4 w-4" />
        <span className="text-xs font-semibold tracking-wide">محرك التسعير الحي</span>
      </div>
      <h2 className="mt-2 font-display text-2xl font-black">مُكوّن المنتج والتسعير</h2>
      <p className="mt-1 text-sm text-muted-foreground text-pretty">
        صمّم القطعة، اختر القماش والمورّد، وشاهد السعر ومتطلبات القماش تُحسب لحظياً بدقة السنتيمتر.
      </p>
    </div>
  )
}

function CornerControls({
  sizeCm,
  setSizeCm,
}: {
  sizeCm: number
  setSizeCm: (n: number) => void
}) {
  const diff = sizeCm - CORNER.baselineCm
  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs text-muted-foreground">الطول الإجمالي</div>
          <div className="font-display text-3xl font-black gold-text">{sizeCm} سم</div>
        </div>
        <div className="text-left">
          <div className="text-xs text-muted-foreground">الفرق عن الأساس ({CORNER.baselineCm} سم)</div>
          <div className={`font-display text-lg font-bold ${diff === 0 ? "text-muted-foreground" : diff > 0 ? "text-emerald-soft" : "text-sky"}`}>
            {diff > 0 ? "+" : ""}
            {diff} سم
          </div>
        </div>
      </div>
      <input
        type="range"
        min={CORNER.minCm}
        max={CORNER.maxCm}
        step={5}
        value={sizeCm}
        onChange={(e) => setSizeCm(Number(e.target.value))}
        className="w-full"
      />
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => setSizeCm(Math.max(CORNER.minCm, sizeCm - 5))}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.03] hover:border-gold/40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <div className="flex flex-1 items-center justify-center gap-6 rounded-xl border border-border bg-white/[0.02] py-2 text-center text-xs text-muted-foreground">
          <span>الحد الأدنى {CORNER.minCm} سم</span>
          <span>الحد الأقصى {CORNER.maxCm} سم</span>
        </div>
        <button
          onClick={() => setSizeCm(Math.min(CORNER.maxCm, sizeCm + 5))}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white/[0.03] hover:border-gold/40"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

function ModularControls({
  sel,
  setSel,
  extraCm,
  setExtraCm,
}: {
  sel: ModularSelection
  setSel: (s: ModularSelection) => void
  extraCm: number
  setExtraCm: (n: number) => void
}) {
  const kinds: ModularKind[] = ["triple", "double", "single"]
  return (
    <div className="space-y-3">
      {kinds.map((k) => {
        const u = MODULAR_UNITS[k]
        return (
          <div
            key={k}
            className="flex items-center justify-between rounded-2xl border border-border bg-white/[0.02] p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 font-display text-sm font-bold text-gold">
                {u.units.toFixed(1)}
              </div>
              <div className="leading-tight">
                <div className="font-display text-sm font-bold">{u.name}</div>
                <div className="text-[11px] text-muted-foreground">
                  {fmtUSD(u.price)} · {u.fabricM} م قماش
                </div>
              </div>
            </div>
            <Counter
              value={sel[k]}
              onChange={(v) => setSel({ ...sel, [k]: v })}
            />
          </div>
        )
      })}

      <div className="rounded-2xl border border-border bg-white/[0.02] p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm">تخصيص إضافي (سم)</span>
          <span className="font-display font-bold gold-text">{extraCm} سم</span>
        </div>
        <input
          type="range"
          min={0}
          max={200}
          step={5}
          value={extraCm}
          onChange={(e) => setExtraCm(Number(e.target.value))}
          className="mt-3 w-full"
        />
      </div>
    </div>
  )
}

function Counter({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(Math.max(0, value - 1))}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:border-gold/40"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center font-display text-lg font-bold">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:border-gold/40"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}

function FabricCatalog({
  supplier,
  setSupplier,
  fabricId,
  setFabricId,
}: {
  supplier: Supplier
  setSupplier: (s: Supplier) => void
  fabricId: FabricId
  setFabricId: (f: FabricId) => void
}) {
  return (
    <div className="space-y-4">
      <div>
        <div className="mb-2 text-xs text-muted-foreground">المورّد (توريد خارجي — بدون مخزون داخلي)</div>
        <div className="flex flex-wrap gap-2">
          {SUPPLIERS.map((s) => (
            <button
              key={s}
              onClick={() => setSupplier(s)}
              className={`rounded-full border px-4 py-2 text-sm transition-all ${
                supplier === s
                  ? "border-gold/60 bg-gold/10 text-gold"
                  : "border-border bg-white/[0.02] text-muted-foreground hover:border-gold/30"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {FABRICS.map((f) => {
          const isActive = fabricId === f.id
          return (
            <button
              key={f.id}
              onClick={() => setFabricId(f.id)}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-right transition-all ${
                isActive ? "border-gold/60 bg-gold/10" : "border-border bg-white/[0.02] hover:border-gold/30"
              }`}
            >
              <span
                className="h-10 w-10 shrink-0 rounded-xl border border-white/10 shadow-inner"
                style={{ backgroundColor: f.swatch }}
              />
              <div className="min-w-0 flex-1 leading-tight">
                <div className="font-display text-sm font-bold">{f.name}</div>
                <div className="font-mono text-[11px] text-muted-foreground">{f.code}</div>
              </div>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                  f.extraPerM === 0
                    ? "bg-white/5 text-muted-foreground"
                    : "bg-emerald/15 text-emerald-soft"
                }`}
              >
                {f.extraPerM === 0 ? "قياسي" : `+$${f.extraPerM}/م`}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Section({
  title,
  icon,
  children,
}: {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="glass rounded-3xl p-5"
    >
      <div className="mb-4 flex items-center gap-2 text-gold">
        {icon}
        <h3 className="font-display text-sm font-bold text-foreground">{title}</h3>
      </div>
      {children}
    </motion.section>
  )
}
