"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"
import {
  type FabricId,
  type SupplierId,
  type ModelId,
  type ModularSelection,
  type PriceBreakdown,
  priceCorner,
  priceModular,
  CORNER,
} from "./pricing"

// --- Current configuration (Product Configurator) ---
export type Configuration = {
  model: ModelId
  sizeCm: number // corner size
  extraCm: number // modular extra customization
  selection: ModularSelection
  fabric: FabricId
  supplier: SupplierId
  color: string
}

export const DEFAULT_CONFIG: Configuration = {
  model: "corner",
  sizeCm: CORNER.baselineCm,
  extraCm: 0,
  selection: { triple: 1, double: 1, single: 2 },
  fabric: "linen",
  supplier: "najjar",
  color: "بيج رملي",
}

export function computeBreakdown(config: Configuration): PriceBreakdown {
  if (config.model === "corner") return priceCorner(config.sizeCm, config.fabric)
  return priceModular(config.selection, config.extraCm, config.fabric)
}

// --- Room planner items ---
export type RoomItem = {
  id: string
  type: "corner" | "triple" | "double" | "single" | "table" | "rug"
  label: string
  x: number // px
  y: number // px
  w: number // px (1m = 100px)
  h: number // px
  rotation: number
  fabricCode: string
  price: number
}

// --- Admin pipeline orders ---
export type Stage =
  | "new"
  | "carpentry"
  | "upholstery"
  | "quality"
  | "ready"

export type Order = {
  id: string
  customer: string
  branch: string
  model: string
  fabricCode: string
  sellingPrice: number
  costRaw: number
  costLabor: number
  costFabric: number
  stage: Stage
  revision: string
}

const SEED_ORDERS: Order[] = [
  {
    id: "1025-01",
    customer: "منزل آل حيدر",
    branch: "الفرع الأول",
    model: "زاوية L — 730سم",
    fabricCode: "NJ-VLV-014",
    sellingPrice: 1237.5,
    costRaw: 310,
    costLabor: 220,
    costFabric: 180,
    stage: "carpentry",
    revision: "R01",
  },
  {
    id: "1025-02",
    customer: "شقة العميد",
    branch: "الفرع الثاني",
    model: "طقم مجزأ — 5 قطع",
    fabricCode: "NS-BCL-088",
    sellingPrice: 1462.5,
    costRaw: 360,
    costLabor: 300,
    costFabric: 260,
    stage: "upholstery",
    revision: "R02",
  },
  {
    id: "1025-03",
    customer: "فيلا صافيتا",
    branch: "الفرع الأول",
    model: "زاوية L — 810سم",
    fabricCode: "NJ-WTP-045",
    sellingPrice: 1573.5,
    costRaw: 340,
    costLabor: 240,
    costFabric: 320,
    stage: "quality",
    revision: "R01",
  },
  {
    id: "1025-04",
    customer: "معرض طرطوس",
    branch: "الفرع الثاني",
    model: "كنبة ثلاثية × 2",
    fabricCode: "NS-LIN-003",
    sellingPrice: 900,
    costRaw: 210,
    costLabor: 160,
    costFabric: 90,
    stage: "new",
    revision: "R01",
  },
  {
    id: "1024-19",
    customer: "منزل الرقماني",
    branch: "الفرع الثالث",
    model: "زاوية L — 700سم",
    fabricCode: "NJ-VLV-021",
    sellingPrice: 1186.5,
    costRaw: 300,
    costLabor: 210,
    costFabric: 150,
    stage: "ready",
    revision: "R03",
  },
]

type StudioContextType = {
  config: Configuration
  setConfig: (updater: Partial<Configuration> | ((c: Configuration) => Configuration)) => void
  breakdown: PriceBreakdown
  orders: Order[]
  moveOrder: (id: string, stage: Stage) => void
}

const StudioContext = createContext<StudioContextType | null>(null)

export function StudioProvider({ children }: { children: ReactNode }) {
  const [config, setConfigState] = useState<Configuration>(DEFAULT_CONFIG)
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS)

  const setConfig = useCallback(
    (updater: Partial<Configuration> | ((c: Configuration) => Configuration)) => {
      setConfigState((prev) =>
        typeof updater === "function" ? updater(prev) : { ...prev, ...updater }
      )
    },
    []
  )

  const moveOrder = useCallback((id: string, stage: Stage) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, stage } : o)))
  }, [])

  const breakdown = computeBreakdown(config)

  return (
    <StudioContext.Provider value={{ config, setConfig, breakdown, orders, moveOrder }}>
      {children}
    </StudioContext.Provider>
  )
}

export function useStudio() {
  const ctx = useContext(StudioContext)
  if (!ctx) throw new Error("useStudio must be used within StudioProvider")
  return ctx
}
