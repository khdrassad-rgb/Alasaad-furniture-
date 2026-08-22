"use client"

import { useCallback, useMemo, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  RotateCw,
  Trash2,
  Plus,
  Move,
  Maximize2,
  DollarSign,
  Grid3x3,
  Sofa,
} from "lucide-react"
import { fmtUSD, FABRICS } from "@/lib/pricing"

const PX_PER_M = 100 // 1m = 100px
const SNAP = 15 // px snap threshold

interface PaletteItem {
  kind: string
  label: string
  wCm: number
  dCm: number
  price: number
  fabricCode: string
  color: string
}

const PALETTE: PaletteItem[] = [
  { kind: "corner", label: "كنبة زاوية L", wCm: 300, dCm: 200, price: 1357.5, fabricCode: "BCL-PRM", color: "#b45309" },
  { kind: "triple", label: "كنبة ثلاثية", wCm: 210, dCm: 95, price: 450, fabricCode: "VEL-SFT", color: "#3f6d63" },
  { kind: "double", label: "كنبة ثنائية", wCm: 150, dCm: 95, price: 337.5, fabricCode: "LIN-STD", color: "#8a7a63" },
  { kind: "single", label: "كرسي مفرد", wCm: 90, dCm: 90, price: 225, fabricCode: "PRF-WTR", color: "#2f4256" },
  { kind: "table", label: "طاولة وسطية", wCm: 120, dCm: 70, price: 180, fabricCode: "—", color: "#4b5563" },
]

interface RoomItem extends PaletteItem {
  id: string
  x: number // px, top-left within room
  y: number
  rotation: number // 0,90,180,270
  scale: number
}

export function RoomBuilder() {
  const [roomW, setRoomW] = useState(5) // meters
  const [roomH, setRoomH] = useState(4)
  const [items, setItems] = useState<RoomItem[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const roomRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: string; offX: number; offY: number } | null>(null)

  const roomPxW = roomW * PX_PER_M
  const roomPxH = roomH * PX_PER_M

  const selected = items.find((i) => i.id === selectedId) || null
  const total = useMemo(() => items.reduce((s, i) => s + i.price * i.scale, 0), [items])

  const dims = useCallback((it: RoomItem) => {
    const rotated = it.rotation === 90 || it.rotation === 270
    const w = (rotated ? it.dCm : it.wCm) * it.scale * (PX_PER_M / 100)
    const h = (rotated ? it.wCm : it.dCm) * it.scale * (PX_PER_M / 100)
    return { w, h }
  }, [])

  function addItem(p: PaletteItem) {
    const id = crypto.randomUUID()
    setItems((prev) => [
      ...prev,
      { ...p, id, x: 20 + (prev.length % 4) * 24, y: 20 + (prev.length % 4) * 24, rotation: 0, scale: 1 },
    ])
    setSelectedId(id)
  }

  function onPointerDown(e: React.PointerEvent, it: RoomItem) {
    e.stopPropagation()
    setSelectedId(it.id)
    const rect = roomRef.current!.getBoundingClientRect()
    drag.current = { id: it.id, offX: e.clientX - rect.left - it.x, offY: e.clientY - rect.top - it.y }
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current) return
    const rect = roomRef.current!.getBoundingClientRect()
    const it = items.find((i) => i.id === drag.current!.id)
    if (!it) return
    const { w, h } = dims(it)
    let nx = e.clientX - rect.left - drag.current.offX
    let ny = e.clientY - rect.top - drag.current.offY

    // clamp inside room
    nx = Math.max(0, Math.min(roomPxW - w, nx))
    ny = Math.max(0, Math.min(roomPxH - h, ny))

    // wall snapping
    if (nx < SNAP) nx = 0
    if (ny < SNAP) ny = 0
    if (roomPxW - (nx + w) < SNAP) nx = roomPxW - w
    if (roomPxH - (ny + h) < SNAP) ny = roomPxH - h

    setItems((prev) => prev.map((i) => (i.id === it.id ? { ...i, x: nx, y: ny } : i)))
  }

  function onPointerUp(e: React.PointerEvent) {
    drag.current = null
  }

  function rotate(id: string) {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, rotation: (i.rotation + 90) % 360 } : i)),
    )
  }
  function remove(id: string) {
    setItems((prev) => prev.filter((i) => i.id !== id))
    if (selectedId === id) setSelectedId(null)
  }
  function resize(id: string, scale: number) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, scale } : i)))
  }

  return (
    <div className="space-y-6">
      <div className="glass glass-gold rounded-3xl p-6">
        <div className="flex items-center gap-2 text-gold">
          <Grid3x3 className="h-4 w-4" />
          <span className="text-xs font-semibold tracking-wide">مقياس حقيقي · 1 متر = 100 بكسل</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-black">مخطط الغرفة التفاعلي</h2>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">
          اسحب القطع إلى الغرفة، تلتصق تلقائياً بالجدران، ودوّرها أو غيّر حجمها مع حساب التكلفة الحي.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr_300px]">
        {/* Palette */}
        <div className="space-y-4">
          <Card title="مكتبة القطع" icon={<Sofa className="h-4 w-4" />}>
            <div className="space-y-2">
              {PALETTE.map((p) => (
                <button
                  key={p.kind}
                  onClick={() => addItem(p)}
                  className="flex w-full items-center gap-3 rounded-xl border border-border bg-white/[0.02] p-2.5 text-right transition-all hover:border-gold/40"
                >
                  <span className="h-9 w-9 shrink-0 rounded-lg" style={{ backgroundColor: p.color }} />
                  <div className="min-w-0 flex-1 leading-tight">
                    <div className="text-sm font-bold">{p.label}</div>
                    <div className="text-[11px] text-muted-foreground">
                      {p.wCm}×{p.dCm} سم
                    </div>
                  </div>
                  <Plus className="h-4 w-4 text-gold" />
                </button>
              ))}
            </div>
          </Card>

          <Card title="أبعاد الغرفة" icon={<Maximize2 className="h-4 w-4" />}>
            <div className="space-y-4">
              <RangeRow label="العرض" value={roomW} min={3} max={8} onChange={setRoomW} unit="م" />
              <RangeRow label="العمق" value={roomH} min={3} max={7} onChange={setRoomH} unit="م" />
            </div>
          </Card>
        </div>

        {/* Canvas */}
        <div className="glass rounded-3xl p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Move className="h-3.5 w-3.5" /> اسحب القطع داخل الغرفة
            </span>
            <span className="font-mono">
              {roomW.toFixed(1)}م × {roomH.toFixed(1)}م
            </span>
          </div>
          <div className="flex justify-center overflow-auto thin-scroll">
            <div
              ref={roomRef}
              onPointerDown={() => setSelectedId(null)}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              className="planner-grid relative shrink-0 rounded-xl border-2 border-gold/30 bg-[#0d1424]"
              style={{
                width: roomPxW,
                height: roomPxH,
                backgroundSize: `${PX_PER_M}px ${PX_PER_M}px`,
              }}
            >
              {items.map((it) => {
                const { w, h } = dims(it)
                const isSel = it.id === selectedId
                return (
                  <div
                    key={it.id}
                    onPointerDown={(e) => onPointerDown(e, it)}
                    className="absolute cursor-grab touch-none rounded-md active:cursor-grabbing"
                    style={{
                      left: it.x,
                      top: it.y,
                      width: w,
                      height: h,
                      backgroundColor: it.color,
                      outline: isSel ? "2px solid #f59e0b" : "1px solid rgba(255,255,255,0.15)",
                      outlineOffset: 2,
                      boxShadow: isSel ? "0 8px 30px -6px rgba(245,158,11,0.5)" : "0 4px 12px rgba(0,0,0,0.4)",
                    }}
                  >
                    <div className="pointer-events-none flex h-full w-full items-center justify-center text-center text-[10px] font-bold text-white/90">
                      {it.label}
                    </div>
                  </div>
                )
              })}

              {items.length === 0 && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-center text-sm text-muted-foreground">
                  أضف قطعاً من المكتبة لبدء التصميم
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Inspector */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="glass glass-gold rounded-3xl p-5"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold">مفتّش القطعة</h3>
                  <span className="h-6 w-6 rounded-md" style={{ backgroundColor: selected.color }} />
                </div>
                <div className="mt-1 text-lg font-display font-bold">{selected.label}</div>

                <dl className="mt-4 space-y-2 text-sm">
                  <Row k="الأبعاد" v={`${selected.wCm}×${selected.dCm} سم`} />
                  <Row k="الدوران" v={`${selected.rotation}°`} />
                  <Row k="المقياس" v={`${(selected.scale * 100).toFixed(0)}%`} />
                  <Row k="كود القماش" v={selected.fabricCode} mono />
                  <Row
                    k="السعر"
                    v={fmtUSD(selected.price * selected.scale)}
                    accent
                  />
                </dl>

                <div className="mt-4">
                  <div className="mb-1 text-xs text-muted-foreground">تغيير الحجم</div>
                  <input
                    type="range"
                    min={0.6}
                    max={1.5}
                    step={0.05}
                    value={selected.scale}
                    onChange={(e) => resize(selected.id, Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => rotate(selected.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-white/[0.03] py-2.5 text-sm hover:border-gold/40"
                  >
                    <RotateCw className="h-4 w-4" /> تدوير
                  </button>
                  <button
                    onClick={() => remove(selected.id)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-rose/30 bg-rose/10 py-2.5 text-sm text-rose hover:bg-rose/20"
                  >
                    <Trash2 className="h-4 w-4" /> حذف
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass rounded-3xl p-5 text-center text-sm text-muted-foreground"
              >
                اختر قطعة لعرض تفاصيلها
              </motion.div>
            )}
          </AnimatePresence>

          <div className="glass glass-gold rounded-3xl p-5">
            <div className="flex items-center gap-2 text-emerald-soft">
              <DollarSign className="h-4 w-4" />
              <span className="text-xs font-semibold">التكلفة الإجمالية للغرفة</span>
            </div>
            <div className="mt-2 font-display text-3xl font-black text-emerald-soft tabular-nums">
              {fmtUSD(total)}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{items.length} قطعة في الغرفة</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function RangeRow({
  label,
  value,
  min,
  max,
  onChange,
  unit,
}: {
  label: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
  unit: string
}) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-display font-bold gold-text">
          {value.toFixed(1)} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={0.5}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  )
}

function Row({ k, v, mono, accent }: { k: string; v: string; mono?: boolean; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{k}</dt>
      <dd
        className={`font-bold ${accent ? "text-emerald-soft" : ""} ${mono ? "font-mono text-xs" : "font-display"}`}
      >
        {v}
      </dd>
    </div>
  )
}

function Card({
  title,
  icon,
  children,
}: {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="glass rounded-3xl p-5">
      <div className="mb-4 flex items-center gap-2 text-gold">
        {icon}
        <h3 className="font-display text-sm font-bold text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  )
}
