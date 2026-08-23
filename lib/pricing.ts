// ---------------------------------------------------------------------------
// Al-Assaad Furniture Studio — Pricing & Fabric Engine
// All monetary values are in USD.
// ---------------------------------------------------------------------------

export type SupplierId = "najjar" | "nassaj"

export const SUPPLIERS: { id: SupplierId; name: string }[] = [
  { id: "najjar", name: "شركة النجار" },
  { id: "nassaj", name: "شركة النساج" },
]

export type FabricId = "linen" | "velvet" | "boucle" | "waterproof"

export type Fabric = {
  id: FabricId
  name: string
  surchargePerMeter: number
  desc: string
  swatch: string // hex tone for the UI swatch
}

export const FABRICS: Fabric[] = [
  { id: "linen", name: "كتان قياسي", surchargePerMeter: 0, desc: "Standard Linen", swatch: "#c8b89a" },
  { id: "velvet", name: "مخمل ناعم", surchargePerMeter: 0, desc: "Soft Velvet", swatch: "#6d3b52" },
  { id: "boucle", name: "بوكليه فاخر", surchargePerMeter: 4, desc: "Premium Bouclé", swatch: "#d8d2c4" },
  {
    id: "waterproof",
    name: "مقاوم للماء",
    surchargePerMeter: 6,
    desc: "Waterproof Performance",
    swatch: "#3f5468",
  },
]

export type ModelId = "corner" | "modular"

export const CM_RATE = 1.7 // $ per cm differential

// --- Corner L-Shape configuration ---
export const CORNER = {
  baselineCm: 730,
  baselinePrice: 1237.5,
  baselineFabric: 30, // linear meters
  fabricPer10cm: 0.4, // +0.4m per 10cm added
}

// --- Modular unit configuration ---
export const UNIT_PRICE = 225

export type ModularPieceId = "triple" | "double" | "single"

export type ModularPiece = {
  id: ModularPieceId
  name: string
  units: number
  price: number
  fabric: number // linear meters
}

export const MODULAR_PIECES: ModularPiece[] = [
  { id: "triple", name: "كنبة ثلاثية", units: 2.0, price: 450, fabric: 15 },
  { id: "double", name: "كنبة ثنائية", units: 1.5, price: 337.5, fabric: 11 },
  { id: "single", name: "كرسي مفرد", units: 1.0, price: 225, fabric: 5 },
]

export type ModularSelection = Record<ModularPieceId, number>

export type PriceBreakdown = {
  basePrice: number
  sizeDifferential: number
  fabricSurcharge: number
  total: number
  fabricMeters: number
}

export function getFabric(id: FabricId): Fabric {
  return FABRICS.find((f) => f.id === id) ?? FABRICS[0]
}

// Corner sofa pricing
export function priceCorner(sizeCm: number, fabricId: FabricId): PriceBreakdown {
  const diffCm = sizeCm - CORNER.baselineCm
  const sizeDifferential = round2(diffCm * CM_RATE)
  const fabricMeters = round2(
    Math.max(0, CORNER.baselineFabric + (diffCm / 10) * CORNER.fabricPer10cm)
  )
  const fabric = getFabric(fabricId)
  const fabricSurcharge = round2(fabricMeters * fabric.surchargePerMeter)
  const basePrice = CORNER.baselinePrice
  const total = round2(basePrice + sizeDifferential + fabricSurcharge)
  return { basePrice, sizeDifferential, fabricSurcharge, total, fabricMeters }
}

// Modular living room pricing
export function priceModular(
  selection: ModularSelection,
  extraCm: number,
  fabricId: FabricId
): PriceBreakdown {
  let basePrice = 0
  let fabricMeters = 0
  for (const piece of MODULAR_PIECES) {
    const qty = selection[piece.id] ?? 0
    basePrice += piece.price * qty
    fabricMeters += piece.fabric * qty
  }
  basePrice = round2(basePrice)
  const sizeDifferential = round2(extraCm * CM_RATE)
  // extra cm slightly increases fabric usage (mirror corner logic)
  fabricMeters = round2(fabricMeters + (extraCm / 10) * CORNER.fabricPer10cm)
  const fabric = getFabric(fabricId)
  const fabricSurcharge = round2(fabricMeters * fabric.surchargePerMeter)
  const total = round2(basePrice + sizeDifferential + fabricSurcharge)
  return { basePrice, sizeDifferential, fabricSurcharge, total, fabricMeters }
}

export function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100
}

export function usd(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export function meters(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 1 }) + " م"
}
