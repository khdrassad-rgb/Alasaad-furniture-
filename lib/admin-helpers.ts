import { FABRICS, estimateCost, fmtUSD, type FabricId } from "@/lib/pricing"

export { estimateCost, fmtUSD }

export function fabricLabel(id: FabricId): string {
  const f = FABRICS.find((x) => x.id === id)
  return f ? `${f.name} (${f.code})` : id
}
