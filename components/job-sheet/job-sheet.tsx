"use client"

import { Fragment, useMemo, useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Printer, FileText, ChevronDown } from "lucide-react"
import { useStudio, fabricOf } from "@/context/studio-context"
import { FABRICS } from "@/lib/pricing"
import { TechnicalDiagram } from "./technical-diagram"

export function JobSheet() {
  const { products, activeProductId, setActiveProduct } = useStudio()
  const [openSelect, setOpenSelect] = useState(false)
  const product = products.find((p) => p.id === activeProductId) ?? products[0]

  const fabric = product ? fabricOf(product.fabricId) : FABRICS[0]

  const bom = useMemo(() => buildBOM(product?.breakdown.fabricMeters ?? 30, fabric.name, fabric.code, product?.supplier ?? "شركة النجار"), [product, fabric])

  if (!product) {
    return (
      <div className="glass rounded-3xl p-10 text-center text-muted-foreground">
        لا توجد أوامر تشغيل بعد. أنشئ منتجاً من المُكوّن أولاً.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="glass glass-gold flex items-center gap-2 rounded-2xl p-2">
          <FileText className="ml-1 h-4 w-4 text-gold" />
          <div className="relative">
            <button
              onClick={() => setOpenSelect((v) => !v)}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold hover:bg-white/5"
            >
              {product.orderId} · {product.title}
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
            {openSelect && (
              <div className="absolute right-0 top-full z-30 mt-1 w-72 rounded-xl border border-border bg-elevated p-1 shadow-xl">
                {products.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActiveProduct(p.id)
                      setOpenSelect(false)
                    }}
                    className={`block w-full rounded-lg px-3 py-2 text-right text-sm hover:bg-white/5 ${
                      p.id === product.id ? "text-gold" : ""
                    }`}
                  >
                    <span className="font-mono text-xs text-muted-foreground">{p.orderId}</span> · {p.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 rounded-2xl bg-gold px-5 py-3 font-display text-sm font-bold text-[#0b1120] transition-all hover:bg-gold-soft active:scale-[0.98]"
        >
          <Printer className="h-4 w-4" strokeWidth={2.5} />
          طباعة أمر التشغيل (A4)
        </button>
      </div>

      {/* Sheet */}
      <div className="print-area mx-auto w-full max-w-[820px]">
        <div className="print-sheet rounded-3xl border border-border bg-white p-8 text-[#0f172a] shadow-2xl md:p-10">
          {/* Header */}
          <header className="flex items-start justify-between border-b-2 border-[#0f172a] pb-5">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#0f172a] font-display text-2xl font-black">
                  أ
                </div>
                <div>
                  <h1 className="font-display text-xl font-black">استوديو الأسعد للأثاث</h1>
                  <p className="text-xs text-[#475569]">أمر تشغيل صناعي · قسم الإنتاج</p>
                </div>
              </div>
            </div>
            <div className="text-left">
              <div className="print-box rounded-lg border border-[#333] p-1">
                <QRCodeSVG value={`ALASSAAD::${product.orderId}::${product.revision}`} size={72} level="M" />
              </div>
              <div className="mt-1 text-center font-mono text-[10px] text-[#475569]">تتبّع المصنع</div>
            </div>
          </header>

          {/* Meta row */}
          <div className="mt-5 grid grid-cols-4 gap-3 text-center">
            <MetaBox label="رقم الأمر" value={product.orderId} />
            <MetaBox label="المراجعة" value={product.revision} />
            <MetaBox label="الطراز" value={product.model === "corner" ? "زاوية L" : "مودولار"} />
            <MetaBox label="التاريخ" value={new Date(product.createdAt).toLocaleDateString("ar-EG")} />
          </div>

          {/* Technical diagrams */}
          <SheetSection title="الرسومات الفنية · إسقاط هندسي">
            <TechnicalDiagram model={product.model} sizeCm={product.model === "corner" ? product.sizeCm : 210} />
          </SheetSection>

          {/* BOM */}
          <SheetSection title="قائمة المواد التفصيلية (BOM)">
            <table className="w-full border-collapse text-right text-[12px]">
              <thead>
                <tr className="border-b-2 border-[#0f172a] text-[#0f172a]">
                  <th className="p-2 font-bold">البند</th>
                  <th className="p-2 font-bold">المواصفة الفنية</th>
                  <th className="p-2 text-center font-bold">الكمية</th>
                </tr>
              </thead>
              <tbody>
                {bom.map((group) => (
                  <Fragment key={group.category}>
                    <tr className="bg-[#f1f5f9]">
                      <td colSpan={3} className="p-2 font-display font-bold text-[#0f172a]">
                        {group.category}
                      </td>
                    </tr>
                    {group.rows.map((r, i) => (
                      <tr key={group.category + i} className="border-b border-[#e2e8f0] align-top">
                        <td className="p-2 font-semibold">{r.item}</td>
                        <td className="p-2 text-[#334155]">{r.spec}</td>
                        <td className="p-2 text-center font-mono">{r.qty}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </SheetSection>

          {/* Quality checklist + sign-off */}
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="print-box rounded-lg border border-[#cbd5e1] p-4">
              <h4 className="mb-3 font-display text-sm font-bold">قائمة فحص الجودة</h4>
              <ul className="space-y-2 text-[12px]">
                {QUALITY.map((q) => (
                  <li key={q} className="flex items-center gap-2">
                    <span className="inline-block h-4 w-4 shrink-0 rounded border border-[#0f172a]" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
            <div className="print-box rounded-lg border border-[#cbd5e1] p-4">
              <h4 className="mb-3 font-display text-sm font-bold">توقيع الحرفيين</h4>
              <div className="space-y-4 text-[12px]">
                {["النجّار", "المنجّد", "مراقب الجودة"].map((role) => (
                  <div key={role} className="flex items-end justify-between">
                    <span className="text-[#475569]">{role}:</span>
                    <span className="ml-2 flex-1 border-b border-dashed border-[#94a3b8]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <footer className="mt-6 border-t border-[#e2e8f0] pt-3 text-center font-mono text-[10px] text-[#94a3b8]">
            وثيقة فنية داخلية — لا تحتوي على بيانات مالية · {product.orderId}/{product.revision}
          </footer>
        </div>
      </div>
    </div>
  )
}

function MetaBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="print-box rounded-lg border border-[#cbd5e1] bg-[#f8fafc] p-2">
      <div className="text-[10px] text-[#64748b]">{label}</div>
      <div className="font-display text-sm font-bold">{value}</div>
    </div>
  )
}

function SheetSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h3 className="mb-3 inline-block border-b-2 border-gold px-1 font-display text-sm font-black text-[#0f172a]">
        {title}
      </h3>
      {children}
    </section>
  )
}

const QUALITY = [
  "استقامة الهيكل وثبات الزوايا",
  "تساوي خطوط الحياكة والتنجيد",
  "كثافة الإسفنج ومطابقة الأبعاد",
  "تثبيت الأرجل والإكسسوارات",
  "نظافة القطعة النهائية والتغليف",
]

interface BOMRow {
  item: string
  spec: string
  qty: string
}
interface BOMGroup {
  category: string
  rows: BOMRow[]
}

function buildBOM(fabricMeters: number, fabricName: string, fabricCode: string, supplier: string): BOMGroup[] {
  return [
    {
      category: "النجارة والهيكل",
      rows: [
        { item: "خشب سويدي", spec: "هيكل رئيسي معزز بزوايا زان أحمر", qty: "1 هيكل" },
        { item: "زوايا زان أحمر", spec: "تقوية الأركان الحاملة", qty: "8 قطع" },
        { item: "تقسيم القاعدة", spec: "قاعدة مقسّمة لتوزيع الحمل والتهوية", qty: "حسب المخطط" },
      ],
    },
    {
      category: "الإسفنج والحشو",
      rows: [
        { item: "إسفنج المقعد D35", spec: "عالي الكثافة — سماكة 14 سم", qty: "حسب المقاعد" },
        { item: "إسفنج الظهر D28", spec: "ناعم لراحة الاتكاء", qty: "حسب الظهور" },
        { item: "طبقة ألياف حرارية", spec: "لتنعيم السطح النهائي", qty: "غطاء كامل" },
      ],
    },
    {
      category: "التنجيد والتوريد",
      rows: [
        { item: "المورّد", spec: supplier + " — توريد عند الطلب", qty: "—" },
        { item: "القماش", spec: `${fabricName} · كود ${fabricCode}`, qty: `${fabricMeters.toFixed(2)} م.ط` },
        { item: "الحياكة والبايبن", spec: "خياطة مزدوجة + بايبن على الحواف", qty: "محيط كامل" },
      ],
    },
    {
      category: "الإكسسوارات",
      rows: [
        { item: "أرجل زان", spec: "ارتفاع 12 سم · تشطيب جوزي داكن", qty: "6 قطع" },
        { item: "قواعد لباد", spec: "حماية الأرضية أسفل الأرجل", qty: "6 قطع" },
      ],
    },
  ]
}
