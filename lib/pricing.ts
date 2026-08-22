// ===== Al-Assaad Furniture Studio — Pricing Engine =====
// All monetary values in USD. Sizes in centimeters. Fabric in linear meters.

export const CM_RATE = 1.7 // $ per cm differential
export const UNIT_PRICE = 225 // $ per modular unit

export type ModelId = "corner" | "modular"

export type FabricId = "linen" | "velvet" | "boucle" | "performance"

export interface Fabric {
  id: FabricId
  name: string
  code: string
  extraPerM: number // extra $ per linear meter
  swatch: string // css color
}

export const FABRICS: Fabric[] = [
  { id: "linen", name: "كتان قياسي", code: "LIN-STD", extraPerM: 0, swatch: "#c8b6a0" },
  { id: "velvet", name: "مخمل ناعم", code: "VEL-SFT", extraPerM: 0, swatch: "#3f6d63" },
  { id: "boucle", name: "بوكليه ممتاز", code: "BCL-PRM", extraPerM: 4, swatch: "#e6ddcf" },
  {
    id: "performance",
    name: "أداء مقاوم للماء",
    code: "PRF-WTR",
    extraPerM: 6,
    swatch: "#2f4256",
  },
]

export const SUPPLIERS = ["شركة النجار", "شركة النساج"] as const
export type Supplier = (typeof SUPPLIERS)[number]

// ===== Corner L-Shape Sofa =====
export const CORNER = {
  baselineCm: 730,
  baselinePrice: 1237.5,
  baselineFabricM: 30,
  fabricPerCm: 0.04, // +0.4m per 10cm = 0.04m per cm
  minCm: 500,
  maxCm: 1000,
}

// ===== Modular units =====
export type ModularKind = "triple" | "double" | "single"

export const MODULAR_UNITS: Record<
  ModularKind,
  { name: string; units: number; price: number; fabricM: number; widthCm: number; depthCm: number }
> = {
  triple: { name: "كنبة ثلاثية", units: 2.0, price: 450, fabricM: 15, widthCm: 210, depthCm: 95 },
  double: { name: "كنبة ثنائية", units: 1.5, price: 337.5, fabricM: 11, widthCm: 150, depthCm: 95 },
  single: { name: "كرسي مفرد", units: 1.0, price: 225, fabricM: 5, widthCm: 90, depthCm: 90 },
}

export interface ModularSelection {
  triple: number
  double: number
  single: number
}

export interface PriceBreakdown {
  basePrice: number
  sizeDifferential: number
  fabricSurcharge: number
  totalPrice: number
  fabricMeters: number
  units?: number
}

export function fmtUSD(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function fmtM(n: number): string {
  return n.toLocaleString("ar-EG", { minimumFractionDigits: 1, maximumFractionDigits: 2 }) + " م"
}

export function calcCorner(sizeCm: number, fabric: Fabric): PriceBreakdown {
  const basePrice = CORNER.baselinePrice
  const diffCm = sizeCm - CORNER.baselineCm
  const sizeDifferential = diffCm * CM_RATE
  const fabricMeters = Math.max(0, CORNER.baselineFabricM + diffCm * CORNER.fabricPerCm)
  const fabricSurcharge = fabricMeters * fabric.extraPerM
  const totalPrice = basePrice + sizeDifferential + fabricSurcharge
  return { basePrice, sizeDifferential, fabricSurcharge, totalPrice, fabricMeters }
}

export function calcModular(
  sel: ModularSelection,
  fabric: Fabric,
  extraCm: number,
): PriceBreakdown {
  const basePrice =
    sel.triple * MODULAR_UNITS.triple.price +
    sel.double * MODULAR_UNITS.double.price +
    sel.single * MODULAR_UNITS.single.price
  const units =
    sel.triple * MODULAR_UNITS.triple.units +
    sel.double * MODULAR_UNITS.double.units +
    sel.single * MODULAR_UNITS.single.units
  const fabricMeters =
    sel.triple * MODULAR_UNITS.triple.fabricM +
    sel.double * MODULAR_UNITS.double.fabricM +
    sel.single * MODULAR_UNITS.single.fabricM
  const sizeDifferential = extraCm * CM_RATE
  const fabricSurcharge = fabricMeters * fabric.extraPerM
  const totalPrice = basePrice + sizeDifferential + fabricSurcharge
  return { basePrice, sizeDifferential, fabricSurcharge, totalPrice, fabricMeters, units }
}

// ===== Cost breakdown for Admin (internal, never on job sheet) =====
export interface CostBreakdown {
  rawMaterials: number
  labor: number
  fabricCost: number
  sellingPrice: number
  netProfit: number
  marginPct: number
}

export function estimateCost(sellingPrice: number, fabricMeters: number): CostBreakdown {
  // Simplified internal cost model
  const fabricCost = fabricMeters * 9.5 // avg wholesale fabric $/m
  const rawMaterials = sellingPrice * 0.28 + 45 // wood, foam, fiber, accessories
  const labor = sellingPrice * 0.14 + 60
  const totalCost = rawMaterials + labor + fabricCost
  const netProfit = sellingPrice - totalCost
  const marginPct = sellingPrice > 0 ? (netProfit / sellingPrice) * 100 : 0
  return { rawMaterials, labor, fabricCost, sellingPrice, netProfit, marginPct }
}
