"use client"

import type { ModelId } from "@/lib/pricing"

// Orthographic technical diagrams: Top View + Front Elevation.
// Pure schematic SVG line drawings (blueprint style) — no financial data.

export function TechnicalDiagram({ model, sizeCm }: { model: ModelId; sizeCm: number }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="print-box rounded-lg border border-[#cbd5e1] p-3">
        <div className="mb-2 text-center font-display text-xs font-bold text-[#0f172a]">
          المسقط العلوي (Top View)
        </div>
        {model === "corner" ? <TopViewCorner sizeCm={sizeCm} /> : <TopViewModular />}
      </div>
      <div className="print-box rounded-lg border border-[#cbd5e1] p-3">
        <div className="mb-2 text-center font-display text-xs font-bold text-[#0f172a]">
          الواجهة الأمامية (Front Elevation)
        </div>
        <FrontElevation />
      </div>
    </div>
  )
}

const STROKE = "#0f172a"
const DIM = "#b45309"

function TopViewCorner({ sizeCm }: { sizeCm: number }) {
  const sideA = Math.round(sizeCm * 0.58)
  const sideB = sizeCm - sideA
  return (
    <svg viewBox="0 0 260 180" className="h-auto w-full">
      {/* L-shape */}
      <path
        d="M20 30 H200 V90 H90 V150 H20 Z"
        fill="none"
        stroke={STROKE}
        strokeWidth={2}
      />
      {/* seat divisions */}
      <line x1="90" y1="30" x2="90" y2="90" stroke={STROKE} strokeWidth={1} strokeDasharray="3 3" />
      <line x1="145" y1="30" x2="145" y2="90" stroke={STROKE} strokeWidth={1} strokeDasharray="3 3" />
      <line x1="20" y1="90" x2="90" y2="90" stroke={STROKE} strokeWidth={1} strokeDasharray="3 3" />

      {/* Dimension Side A (top) */}
      <DimLine x1={20} y1={18} x2={200} y2={18} label={`الضلع A — ${sideA} سم`} />
      {/* Dimension Side B (left, vertical) */}
      <g>
        <line x1="8" y1="30" x2="8" y2="150" stroke={DIM} strokeWidth={1} />
        <line x1="5" y1="30" x2="11" y2="30" stroke={DIM} strokeWidth={1} />
        <line x1="5" y1="150" x2="11" y2="150" stroke={DIM} strokeWidth={1} />
        <text x="0" y="95" fill={DIM} fontSize="8" transform="rotate(-90 8 95)" textAnchor="middle">
          {`الضلع B — ${sideB} سم`}
        </text>
      </g>
      {/* Depth */}
      <DimLine x1={90} y1={100} x2={200} y2={100} label="العمق 95 سم" small />
    </svg>
  )
}

function TopViewModular() {
  return (
    <svg viewBox="0 0 260 180" className="h-auto w-full">
      <rect x="20" y="40" width="120" height="70" fill="none" stroke={STROKE} strokeWidth={2} />
      <line x1="60" y1="40" x2="60" y2="110" stroke={STROKE} strokeWidth={1} strokeDasharray="3 3" />
      <line x1="100" y1="40" x2="100" y2="110" stroke={STROKE} strokeWidth={1} strokeDasharray="3 3" />
      <rect x="160" y="40" width="80" height="70" fill="none" stroke={STROKE} strokeWidth={2} />
      <line x1="200" y1="40" x2="200" y2="110" stroke={STROKE} strokeWidth={1} strokeDasharray="3 3" />
      <DimLine x1={20} y1={28} x2={140} y2={28} label="ثلاثية 210 سم" small />
      <DimLine x1={160} y1={28} x2={240} y2={28} label="ثنائية 150 سم" small />
      <text x="130" y="135" fill={STROKE} fontSize="8" textAnchor="middle">
        العمق 95 سم لكل وحدة
      </text>
    </svg>
  )
}

function FrontElevation() {
  return (
    <svg viewBox="0 0 260 180" className="h-auto w-full">
      {/* back rest */}
      <rect x="40" y="30" width="180" height="70" fill="none" stroke={STROKE} strokeWidth={2} />
      {/* seat */}
      <rect x="40" y="100" width="180" height="30" fill="none" stroke={STROKE} strokeWidth={2} />
      {/* legs */}
      <line x1="55" y1="130" x2="55" y2="150" stroke={STROKE} strokeWidth={2} />
      <line x1="205" y1="130" x2="205" y2="150" stroke={STROKE} strokeWidth={2} />

      {/* Total height dim */}
      <g>
        <line x1="232" y1="30" x2="232" y2="150" stroke={DIM} strokeWidth={1} />
        <line x1="229" y1="30" x2="235" y2="30" stroke={DIM} strokeWidth={1} />
        <line x1="229" y1="150" x2="235" y2="150" stroke={DIM} strokeWidth={1} />
        <text x="245" y="92" fill={DIM} fontSize="8" transform="rotate(-90 245 92)" textAnchor="middle">
          الارتفاع الكلي 850 مم
        </text>
      </g>
      {/* Seat height dim */}
      <g>
        <line x1="22" y1="130" x2="22" y2="150" stroke={DIM} strokeWidth={1} />
        <line x1="19" y1="130" x2="25" y2="130" stroke={DIM} strokeWidth={1} />
        <line x1="19" y1="150" x2="25" y2="150" stroke={DIM} strokeWidth={1} />
        <text x="12" y="142" fill={DIM} fontSize="7" transform="rotate(-90 12 142)" textAnchor="middle">
          450 مم
        </text>
      </g>
      <text x="130" y="118" fill={STROKE} fontSize="8" textAnchor="middle">
        ارتفاع المقعد 450 مم
      </text>
    </svg>
  )
}

function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  small,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  label: string
  small?: boolean
}) {
  const midX = (x1 + x2) / 2
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={DIM} strokeWidth={1} />
      <line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} stroke={DIM} strokeWidth={1} />
      <line x1={x2} y1={y1 - 4} x2={x2} y2={y1 + 4} stroke={DIM} strokeWidth={1} />
      <text x={midX} y={y1 - 4} fill={DIM} fontSize={small ? 7 : 8} textAnchor="middle">
        {label}
      </text>
    </g>
  )
}
