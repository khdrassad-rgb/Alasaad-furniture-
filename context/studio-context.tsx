"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"
import {
  type FabricId,
  type ModelId,
  type Supplier,
  type PriceBreakdown,
  FABRICS,
} from "@/lib/pricing"

export type Stage = "new" | "carpentry" | "upholstery" | "quality" | "ready"

export const STAGES: { id: Stage; label: string; color: string }[] = [
  { id: "new", label: "طلب جديد", color: "#38bdf8" },
  { id: "carpentry", label: "النجارة والهيكل", color: "#f59e0b" },
  { id: "upholstery", label: "الإسفنج والتنجيد", color: "#a78bfa" },
  { id: "quality", label: "فحص الجودة", color: "#fbbf24" },
  { id: "ready", label: "جاهز للتسليم", color: "#10b981" },
]

export interface ConfiguredProduct {
  id: string
  orderId: string
  revision: string
  model: ModelId
  title: string
  sizeCm: number
  fabricId: FabricId
  supplier: Supplier
  breakdown: PriceBreakdown
  createdAt: number
}

export interface PipelineOrder extends ConfiguredProduct {
  customer: string
  stage: Stage
}

interface StudioState {
  products: ConfiguredProduct[]
  orders: PipelineOrder[]
  activeProductId: string | null
  addProduct: (p: Omit<ConfiguredProduct, "id" | "orderId" | "revision" | "createdAt">) => string
  pushToPipeline: (product: ConfiguredProduct, customer: string) => void
  moveOrder: (id: string, stage: Stage) => void
  setActiveProduct: (id: string) => void
  getProduct: (id: string) => ConfiguredProduct | undefined
}

const StudioContext = createContext<StudioState | null>(null)

let seq = 26

function nextOrderId() {
  seq += 1
  return `#10${seq}-01`
}

const fabricOf = (id: FabricId) => FABRICS.find((f) => f.id === id)!

// ---- seed demo data so the pipeline & sheet feel alive ----
function seedProducts(): ConfiguredProduct[] {
  return [
    {
      id: "seed-1",
      orderId: "#1025-01",
      revision: "R01",
      model: "corner",
      title: "كنبة زاوية L — 730 سم",
      sizeCm: 730,
      fabricId: "boucle",
      supplier: "شركة النساج",
      breakdown: {
        basePrice: 1237.5,
        sizeDifferential: 0,
        fabricSurcharge: 120,
        totalPrice: 1357.5,
        fabricMeters: 30,
      },
      createdAt: Date.now() - 86400000,
    },
  ]
}

function seedOrders(base: ConfiguredProduct[]): PipelineOrder[] {
  const mk = (
    over: Partial<PipelineOrder> & { orderId: string; stage: Stage; customer: string },
  ): PipelineOrder => ({
    ...base[0],
    ...over,
    id: over.orderId,
  })
  return [
    mk({ orderId: "#1025-01", stage: "carpentry", customer: "آل مكتوم", title: "كنبة زاوية L — 780 سم" }),
    mk({ orderId: "#1023-02", stage: "upholstery", customer: "فيلا الريان", title: "طقم مودولار — 3+2+1" }),
    mk({ orderId: "#1021-01", stage: "quality", customer: "مكتب الديوان", title: "كنبة زاوية L — 730 سم" }),
    mk({ orderId: "#1019-04", stage: "new", customer: "منتجع اللؤلؤة", title: "كنبة مفردة فاخرة" }),
    mk({ orderId: "#1015-01", stage: "ready", customer: "قصر النخيل", title: "طقم مودولار — 2+2" }),
  ]
}

export function StudioProvider({ children }: { children: ReactNode }) {
  const seeded = useMemo(seedProducts, [])
  const [products, setProducts] = useState<ConfiguredProduct[]>(seeded)
  const [orders, setOrders] = useState<PipelineOrder[]>(() => seedOrders(seeded))
  const [activeProductId, setActiveProductId] = useState<string | null>(seeded[0]?.id ?? null)

  const addProduct = useCallback<StudioState["addProduct"]>((p) => {
    const id = crypto.randomUUID()
    const orderId = nextOrderId()
    const product: ConfiguredProduct = {
      ...p,
      id,
      orderId,
      revision: "R01",
      createdAt: Date.now(),
    }
    setProducts((prev) => [product, ...prev])
    setActiveProductId(id)
    return id
  }, [])

  const pushToPipeline = useCallback<StudioState["pushToPipeline"]>((product, customer) => {
    setOrders((prev) => [{ ...product, customer, stage: "new" }, ...prev])
  }, [])

  const moveOrder = useCallback<StudioState["moveOrder"]>((id, stage) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, stage } : o)))
  }, [])

  const setActiveProduct = useCallback<StudioState["setActiveProduct"]>((id) => {
    setActiveProductId(id)
  }, [])

  const getProduct = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products],
  )

  const value = useMemo<StudioState>(
    () => ({
      products,
      orders,
      activeProductId,
      addProduct,
      pushToPipeline,
      moveOrder,
      setActiveProduct,
      getProduct,
    }),
    [products, orders, activeProductId, addProduct, pushToPipeline, moveOrder, setActiveProduct, getProduct],
  )

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio() {
  const ctx = useContext(StudioContext)
  if (!ctx) throw new Error("useStudio must be used within StudioProvider")
  return ctx
}

export { fabricOf }
